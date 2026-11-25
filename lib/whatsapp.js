// lib/whatsapp.js
// Sends the order confirmation to the customer's WhatsApp through the Meta WhatsApp Cloud API.
// Secrets come ONLY from environment variables (never commit them):
//   WHATSAPP_TOKEN            permanent access token of a System User (Meta Business)
//   WHATSAPP_PHONE_NUMBER_ID  the sending number's id (not the phone number itself)
//   WHATSAPP_TEMPLATE_NAME    an APPROVED utility template with 4 body variables:
//                             {{1}} customer name, {{2}} order id, {{3}} items, {{4}} total
//   WHATSAPP_INVOICE_TEMPLATE approved DOCUMENT-header template, 3 body vars: {{1}} name, {{2}} order id, {{3}} total
//   WHATSAPP_TEMPLATE_LANG    optional, default "en"
//   WHATSAPP_OWNER_PHONE      the owner's number that receives a "new order" alert (optional; alert is off without it)
//   WHATSAPP_OWNER_TEMPLATE   approved utility template with 5 body variables:
//                             {{1}} order id, {{2}} customer name + phone, {{3}} items, {{4}} total, {{5}} delivery address
// Business-initiated messages must use an approved template; without one we try plain text,
// which WhatsApp only delivers if the customer messaged the shop in the last 24 hours.

export function whatsappConfigured() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

// Indian numbers: 10 digits -> 91 + number. Returns digits-only E.164 without "+", or null.
export function normalizePhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length === 10) d = '91' + d;
  return d.length >= 11 && d.length <= 15 ? d : null;
}

// Display format: "+91 98765 43210" (Indian numbers); other countries get "+<digits>". Never throws.
export function formatPhone(raw) {
  const d = normalizePhone(raw);
  if (!d) return String(raw || '').trim();
  if (d.length === 12 && d.startsWith('91')) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return '+' + d;
}

const clean = (s, max) => String(s || '').replace(/[\n\r\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max);

export async function sendOrderWhatsapp({ phone, name, orderId, items, total }) {
  const to = normalizePhone(phone);
  if (!to) return { sent: false, reason: 'invalid-phone' };
  const vars = [clean(name, 60) || 'Customer', clean(orderId, 30), clean(items, 600), '₹' + total];
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const body = template
    ? {
        messaging_product: 'whatsapp', to, type: 'template',
        template: {
          name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
          components: [{ type: 'body', parameters: vars.map((text) => ({ type: 'text', text })) }]
        }
      }
    : {
        messaging_product: 'whatsapp', to, type: 'text',
        text: { body: `Hi ${vars[0]}, thank you for your order at Vannai Sri Santhi Sweets & Bakery!\nOrder ${vars[1]}\n${vars[2]}\nTotal paid: ${vars[3]}\nWe will contact you for delivery details. Questions? +91 94435 55772` }
      };
  try {
    const r = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` },
      body: JSON.stringify(body)
    });
    if (!r.ok) { console.error('WhatsApp send error:', r.status, await r.text()); return { sent: false, reason: 'provider-error' }; }
    return { sent: true };
  } catch (e) { console.error('WhatsApp send exception:', e); return { sent: false, reason: 'network' }; }
}

// Sends the invoice PDF (by public HTTPS URL) using the approved document-header template.
export async function sendInvoiceWhatsapp({ phone, name, orderId, total, pdfUrl }) {
  const to = normalizePhone(phone);
  const template = process.env.WHATSAPP_INVOICE_TEMPLATE;
  if (!to) return { sent: false, reason: 'invalid-phone' };
  if (!template) return { sent: false, reason: 'no-invoice-template' };
  const body = {
    messaging_product: 'whatsapp', to, type: 'template',
    template: {
      name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
      components: [
        { type: 'header', parameters: [{ type: 'document', document: { link: pdfUrl, filename: clean(orderId, 30) + '_Invoice.pdf' } }] },
        { type: 'body', parameters: [clean(name, 60) || 'Customer', clean(orderId, 30), '₹' + total].map((text) => ({ type: 'text', text })) }
      ]
    }
  };
  try {
    const r = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` },
      body: JSON.stringify(body)
    });
    if (!r.ok) { console.error('WhatsApp invoice error:', r.status, await r.text()); return { sent: false, reason: 'provider-error' }; }
    return { sent: true };
  } catch (e) { console.error('WhatsApp invoice exception:', e); return { sent: false, reason: 'network' }; }
}

// "New order" alert to the shop owner. Off unless WHATSAPP_OWNER_PHONE is set.
export async function sendOwnerAlertWhatsapp({ orderId, name, phone, items, total, address }) {
  const to = normalizePhone(process.env.WHATSAPP_OWNER_PHONE);
  if (!to) return { sent: false, reason: 'owner-phone-not-set' };
  const vars = [clean(orderId, 30), clean(`${name || 'Customer'} (${formatPhone(phone)})`, 120), clean(items, 600), '₹' + total, clean(address, 300) || '-'];
  const template = process.env.WHATSAPP_OWNER_TEMPLATE;
  const body = template
    ? {
        messaging_product: 'whatsapp', to, type: 'template',
        template: {
          name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
          components: [{ type: 'body', parameters: vars.map((text) => ({ type: 'text', text })) }]
        }
      }
    : {
        messaging_product: 'whatsapp', to, type: 'text',
        text: { body: `New order ${vars[0]}
Customer: ${vars[1]}
${vars[2]}
Total paid: ${vars[3]}
Deliver to: ${vars[4]}` }
      };
  try {
    const r = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` },
      body: JSON.stringify(body)
    });
    if (!r.ok) { console.error('Owner alert error:', r.status, await r.text()); return { sent: false, reason: 'provider-error' }; }
    return { sent: true };
  } catch (e) { console.error('Owner alert exception:', e); return { sent: false, reason: 'network' }; }
}
