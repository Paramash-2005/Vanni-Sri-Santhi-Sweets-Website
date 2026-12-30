// api/create-order.js
// -----------------------------------------------------------------------
// Deploy this file at /api/create-order.js in a Vercel project. It creates
// a Razorpay order on the SERVER (where the secret key is safe) and hands
// the browser only the public key + order id it needs to open Razorpay's
// checkout widget (UPI apps, "scan to pay" QR, and UPI ID are all built
// into that widget — see js/site.js).
//
// SETUP:
// 1. Sign up at https://dashboard.razorpay.com/signup (business KYC and a
//    bank account are required before you can accept real payments — this
//    is a real payment gateway, not a demo).
// 2. Settings -> API Keys -> Generate Key. You'll get a Key Id and a Key
//    Secret.
// 3. In your Vercel project: Settings -> Environment Variables, add both:
//      Name:  RAZORPAY_KEY_ID      Value: <your key id>
//      Name:  RAZORPAY_KEY_SECRET  Value: <your key secret>
//    Never paste either value into this file or any file you commit.
// 4. Redeploy. The "Pay via UPI" button in the cart will then work.
// -----------------------------------------------------------------------

import { list, put } from '@vercel/blob';
import { blobToken } from '../lib/blob-token.js';
import { normalizePhone } from '../lib/whatsapp.js';
import { cleanDelivery, chargeFor } from '../lib/states.js';

const ALLOWED_WEIGHTS = [250, 500, 1000];
const MAX_LINES = 50;
const MAX_PACKS = 100;

// Fallback prices (₹ per kg), used only when no admin-saved data exists.
// Keep in sync with the defaults in js/site.js.
const DEFAULT_PRICES = {
  halwa: 520, balcova: 480, mysorepak: 460, jangiri: 420, laddoo: 440,
  jilebi: 380, milksweet: 500, badhusha: 400,
  mixture: 320, muruku: 340, spmixture: 360, pakoda: 300, thattai: 320,
  sev: 300, andhramuruku: 340
};

const DEFAULT_NAMES = {
  halwa: 'Tirunelveli Halwa', balcova: 'Palkova', mysorepak: 'Mysore Pak', jangiri: 'Jangiri', laddoo: 'Laddoo',
  jilebi: 'Jilebi', milksweet: 'Milk Sweet', badhusha: 'Badhusha', mixture: 'Mixture', muruku: 'Muruku',
  spmixture: 'Special Mixture', pakoda: 'Pakoda', thattai: 'Thattai', sev: 'Sev', andhramuruku: 'Andhra Muruku'
};

const DEFAULT_CATEGORY = {
  sweets: ['halwa', 'balcova', 'mysorepak', 'jangiri', 'laddoo', 'jilebi', 'milksweet', 'badhusha'],
  savouries: ['mixture', 'muruku', 'spmixture', 'pakoda', 'thattai', 'sev', 'andhramuruku']
};

// Same source of truth the storefront uses: the admin-saved shop-data.json.
async function loadPrices() {
  const prices = { ...DEFAULT_PRICES };
  const soldOutIds = new Set(); // ids the admin marked "Sold out"
  const token = blobToken();
  if (!token) return { prices, soldOutIds, delivery: cleanDelivery(null) };
  try {
    const { blobs } = await list({ prefix: 'shop-data.json', limit: 1, token });
    if (!blobs.length) return { prices, soldOutIds, delivery: cleanDelivery(null) };
    const data = await (await fetch(blobs[0].url + '?t=' + Date.now())).json();
    // Mirror the client: a non-empty saved list replaces that category's
    // defaults entirely; an absent/empty one keeps the defaults.
    const result = {};
    for (const key of ['sweets', 'savouries']) {
      if (Array.isArray(data[key]) && data[key].length) {
        for (const it of data[key]) { result[it.id] = Number(it.price); if (it.en) DEFAULT_NAMES[it.id] = String(it.en); if (it.soldOut === true) soldOutIds.add(it.id); }
      } else {
        for (const id of DEFAULT_CATEGORY[key]) result[id] = DEFAULT_PRICES[id];
      }
    }
    return { prices: result, soldOutIds, delivery: cleanDelivery(data.delivery) };
  } catch (err) {
    console.error('create-order price load error:', err);
  }
  return { prices, soldOutIds, delivery: cleanDelivery(null) };
}

async function priceCart(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) {
    throw Object.assign(new Error('Your basket is empty or invalid.'), { status: 400 });
  }
  const { prices, soldOutIds, delivery } = await loadPrices();
  let total = 0;
  const lines = [], detail = [];
  for (const line of items) {
    const perKg = prices[line && line.id];
    const weightG = Number(line && line.weightG);
    const packs = Number(line && line.packs);
    if (!Number.isFinite(perKg) || perKg <= 0) {
      throw Object.assign(new Error('An item in your basket is no longer available.'), { status: 400 });
    }
    if (soldOutIds.has(line.id)) {
      throw Object.assign(new Error((DEFAULT_NAMES[line.id] || 'An item') + ' is sold out right now. Please remove it from your basket.'), { status: 400 });
    }
    if (!ALLOWED_WEIGHTS.includes(weightG)) {
      throw Object.assign(new Error('Invalid pack size. Choose 250g, 500g or 1kg.'), { status: 400 });
    }
    if (!Number.isInteger(packs) || packs < 1 || packs > MAX_PACKS) {
      throw Object.assign(new Error('Invalid quantity.'), { status: 400 });
    }
    // Same rounding as packPrice() in js/site.js
    total += Math.round(perKg * weightG / 1000) * packs;
    const size = weightG >= 1000 ? '1kg' : weightG + 'g';
    detail.push({ name: DEFAULT_NAMES[line.id] || line.id, size, packs, unit: Math.round(perKg * weightG / 1000) });
    lines.push(`${packs} x ${DEFAULT_NAMES[line.id] || line.id} ${weightG >= 1000 ? '1kg' : weightG + 'g'}`);
  }
  return { total, summary: lines.join(', '), detail, delivery };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return res.status(503).json({ error: 'Payment gateway is not configured yet. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel.' });
  }

  const { items, receipt, customer } = req.body || {};

  // The total is computed HERE from server-side prices. The browser's own
  // total is never trusted, so a tampered request can't underpay.
  let amountInRupees, summary, detail, deliveryConfig;
  try {
    ({ total: amountInRupees, summary, detail, delivery: deliveryConfig } = await priceCart(items));
  } catch (e) {
    return res.status(e.status || 400).json({ error: e.message || 'Invalid order' });
  }
  // Delivery / courier charge by state, from the admin-saved rates (never from the browser).
  const custState = String((customer && customer.state) || '');
  const deliveryCharge = chargeFor(custState, deliveryConfig);
  if (deliveryCharge === null) return res.status(400).json({ error: 'Please choose your state for delivery.' });
  amountInRupees += deliveryCharge;
  const amountInPaise = Math.round(amountInRupees * 100);

  try {
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt: String(receipt || `VSS${Date.now()}`).slice(0, 40),
        // Kept on the Razorpay order so verify-payment can message the customer from SERVER-held data,
        // never from values the browser sends after payment.
        notes: {
          cust_name: String((customer && customer.name) || '').slice(0, 60),
          cust_phone: normalizePhone(customer && customer.phone) || '',
          cust_email: String((customer && customer.email) || '').replace(/[\r\n]+/g, ' ').slice(0, 100),
          cust_state: custState,
          delivery: String(deliveryCharge),
          cust_addr: String((customer && customer.address) || '').replace(/[\r\n]+/g, ', ').slice(0, 250),
          items: summary.length > 250 ? summary.slice(0, 247) + '...' : summary
        }
      })
    });

    if (!rzpRes.ok) {
      const errText = await rzpRes.text();
      console.error('Razorpay order creation error:', errText);
      return res.status(502).json({ error: 'Could not start payment. Please try again.' });
    }

    const order = await rzpRes.json();
    // Server-priced line items + address for the invoice PDF (best effort; invoice falls back to the summary).
    const token = blobToken();
    if (token) {
      await put(`order-drafts/${order.id}.json`, JSON.stringify({ items: detail }), // product lines only — NO personal data in this public file (address lives in the private Razorpay notes)
        { access: 'public', contentType: 'application/json', addRandomSuffix: false, token }).catch((e) => console.error('draft save error:', e));
    }
    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      delivery: deliveryCharge,
      keyId
    });
  } catch (err) {
    console.error('create-order handler error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
