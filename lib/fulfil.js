// lib/fulfil.js
// Everything that happens once a payment is genuine: WhatsApp confirmation + PDF invoice.
// Shared by api/verify-payment.js (browser callback) and api/razorpay-webhook.js (Razorpay's own
// notification, which still arrives if the customer closes the tab or loses network after paying).
// wa_sent / inv_sent flags on the Razorpay order keep every step to once per order.
//
// PRIVACY: the delivery address is read from the Razorpay order notes (private). The public "order-drafts"
// blob holds only product lines/prices — no personal data — and is deleted once the invoice is sent.
import { list, del } from '@vercel/blob';
import { waitUntil } from '@vercel/functions';
import { blobToken } from './blob-token.js';
import { whatsappConfigured, sendOrderWhatsapp, sendInvoiceWhatsapp, sendOwnerAlertWhatsapp } from './whatsapp.js';
import { generateInvoice, storeInvoice } from './invoice.js';

async function loadDraft(orderId) {
  const token = blobToken();
  if (!token) return null;
  try {
    const { blobs } = await list({ prefix: `order-drafts/${orderId}.json`, limit: 1, token });
    return blobs.length ? { url: blobs[0].url, ...(await (await fetch(blobs[0].url)).json()) } : null;
  } catch (e) { console.error('draft load error:', e); return null; }
}

async function buildAndSendInvoice(host, o, n) {
  const draft = await loadDraft(o.id);
  let logo = null;
  try {
    const r = await fetch(`https://${host}/assets/apple-touch-icon.png`);
    if (r.ok) logo = new Uint8Array(await r.arrayBuffer());
  } catch (e) { /* the invoice falls back to the embedded logo */ }
  const total = Math.round((o.amount || 0) / 100);
  const { bytes } = await generateInvoice({
    orderId: o.receipt, total, summary: n.items,
    date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }),
    customer: { name: n.cust_name, phone: n.cust_phone, address: n.cust_addr },
    delivery: { state: n.cust_state || '', charge: Number(n.delivery || 0) },
    items: (draft && draft.items) || []
  }, logo);
  const pdfUrl = await storeInvoice(o.receipt, bytes);
  const r = await sendInvoiceWhatsapp({ phone: n.cust_phone, name: n.cust_name, orderId: o.receipt, total, pdfUrl });
  // PRIVACY: the PDF holds the customer's name/phone/address and must be public only while WhatsApp downloads it.
  // Failed send -> remove now. Sent -> remove ~20s later (inside the 30s function limit) so Meta can fetch it first.
  const removePdf = () => del(pdfUrl, { token: blobToken() }).catch((e) => console.error('invoice delete error:', e));
  if (r.sent) waitUntil(sleep(20000).then(removePdf)); else await removePdf();
  if (r.sent && draft && draft.url) { try { await del(draft.url, { token: blobToken() }); } catch (e) { /* best effort */ } }
  return r;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CLAIM_TTL_MS = 3 * 60 * 1000; // a claim older than this is treated as a crashed attempt and may be retried

// Exactly-once guard. The browser callback and Razorpay's webhook (which can fire twice: order.paid AND
// payment.captured) may all run at the same moment, and "read flag -> send -> write flag" lets two of them
// both send. So each run first CLAIMS the step with a unique token on the Razorpay order, waits for
// competing claims to land (last write wins), re-reads, and only the run whose token survived sends.
// Returns 'sent' (delivered now or already delivered / being delivered by another run) or 'failed'.
async function runOnce({ url, auth, kind, send }) {
  const headers = { Authorization: auth, 'Content-Type': 'application/json' };
  const read = async () => ((await (await fetch(url, { headers })).json()).notes) || {};
  const write = async (patch) => { // read-merge-write so we never wipe a flag another run just set; verified, retried
    for (let i = 0; i < 3; i++) {
      try {
        const notes = { ...(await read()), ...patch };
        const r = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ notes }) });
        if (r.ok) return true;
        console.error(`order note update failed (${kind}):`, r.status);
      } catch (e) { console.error(`order note update error (${kind}):`, e); }
      await sleep(400);
    }
    return false;
  };

  let n = await read();
  if (n[kind + '_sent']) return 'sent';
  const claimedAt = Number(String(n[kind + '_claim'] || '').split('-')[0]);
  if (claimedAt && Date.now() - claimedAt < CLAIM_TTL_MS) return 'sent'; // another run is delivering it right now

  const mine = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  if (!(await write({ [kind + '_claim']: mine }))) return 'failed'; // cannot guarantee once-only -> do not risk a duplicate
  await sleep(1200);
  n = await read();
  if (n[kind + '_sent'] || n[kind + '_claim'] !== mine) return 'sent'; // lost the race: the winner sends it

  const r = await send(n);
  if (r && r.sent) {
    if (!(await write({ [kind + '_sent']: '1' }))) console.error(`WARNING: ${kind} was sent but could not be recorded`);
    return 'sent';
  }
  await write({ [kind + '_claim']: '0' }); // release so a later retry (webhook re-delivery) can try again
  return 'failed';
}

// Returns { whatsapp: 'off'|'sent'|'failed', invoice: 'off'|'sent'|'failed' }.
export async function fulfilPaidOrder({ host, razorpayOrderId }) {
  let whatsapp = 'off', invoice = 'off';
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!(whatsappConfigured() && keyId && keySecret)) return { whatsapp, invoice };
  try {
    const auth = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const url = `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}`;
    const o = await (await fetch(url, { headers: { Authorization: auth } })).json();
    const n0 = o.notes || {};
    if (!n0.cust_phone) return { whatsapp: 'failed', invoice };
    const total = Math.round((o.amount || 0) / 100);

    whatsapp = await runOnce({ url, auth, kind: 'wa', send: (n) =>
      sendOrderWhatsapp({ phone: n.cust_phone, name: n.cust_name, orderId: o.receipt, items: n.items, total }) });

    if (process.env.WHATSAPP_OWNER_PHONE) { // alert the shop owner once per paid order
      try { await runOnce({ url, auth, kind: 'own', send: (n) =>
        sendOwnerAlertWhatsapp({ orderId: o.receipt, name: n.cust_name, phone: n.cust_phone, items: n.items, total, address: n.cust_addr }) }); }
      catch (e) { console.error('owner alert error:', e); }
    }

    if (process.env.WHATSAPP_INVOICE_TEMPLATE) {
      try { invoice = await runOnce({ url, auth, kind: 'inv', send: (n) => buildAndSendInvoice(host, o, n) }); }
      catch (e) { console.error('invoice error:', e); invoice = 'failed'; }
    }
  } catch (e) { console.error('order whatsapp error:', e); whatsapp = 'failed'; }
  return { whatsapp, invoice };
}
