// api/razorpay-webhook.js
// -----------------------------------------------------------------------
// Safety net: Razorpay calls this URL itself when a payment is captured, even if the customer
// closed the tab or lost network right after paying. It sends the WhatsApp confirmation + invoice
// exactly as the browser path would (lib/fulfil.js keeps every step to once per order).
//
// SETUP (Razorpay Dashboard -> Settings -> Webhooks -> Add):
//   URL:    https://<your-domain>/api/razorpay-webhook
//   Secret: a long random string you choose
//   Events: order.paid   (payment.captured also works)
// Then add that same string in Vercel as RAZORPAY_WEBHOOK_SECRET (Sensitive) and redeploy.
// -----------------------------------------------------------------------
import crypto from 'crypto';
import { waitUntil } from '@vercel/functions';
import { fulfilPaidOrder } from '../lib/fulfil.js';

export const config = { api: { bodyParser: false } }; // raw body is needed to check the signature

const readRaw = (req) => new Promise((resolve, reject) => {
  const chunks = []; let size = 0;
  req.on('data', (c) => { size += c.length; if (size > 200000) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
  req.on('end', () => resolve(Buffer.concat(chunks)));
  req.on('error', reject);
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return res.status(503).json({ error: 'Webhook not configured.' });

  let raw;
  try { raw = await readRaw(req); } catch (e) { return res.status(413).json({ error: 'Payload too large.' }); }
  const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
  const given = String(req.headers['x-razorpay-signature'] || '');
  const a = Buffer.from(expected), b = Buffer.from(given);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(400).json({ error: 'Bad signature.' });

  let event;
  try { event = JSON.parse(raw.toString('utf8')); } catch (e) { return res.status(400).json({ error: 'Bad payload.' }); }
  const type = event.event;
  if (type !== 'order.paid' && type !== 'payment.captured') return res.status(200).json({ ok: true, ignored: type });
  const orderId = (event.payload && event.payload.order && event.payload.order.entity && event.payload.order.entity.id)
    || (event.payload && event.payload.payment && event.payload.payment.entity && event.payload.payment.entity.order_id);
  if (!orderId || !/^order_[A-Za-z0-9]{6,40}$/.test(orderId)) return res.status(200).json({ ok: true, ignored: 'no-order' });

  // Answer Razorpay at once (it treats a reply slower than ~5 seconds as a failure and re-sends the event).
  // The real work continues in the background: first give the customer's own browser a head start so the
  // two paths do not both send at the same moment, then send whatever is still missing.
  const host = req.headers.host;
  waitUntil((async () => {
    await sleep(12000);
    await fulfilPaidOrder({ host, razorpayOrderId: orderId });
  })().catch((e) => console.error('webhook fulfil error:', e)));
  return res.status(200).json({ ok: true, queued: true });
}
