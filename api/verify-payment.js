// api/verify-payment.js
// -----------------------------------------------------------------------
// After a customer pays, Razorpay's checkout widget hands the browser a signature.
// That signature must be checked here, on the SERVER, using the secret key —
// never trust a browser-only "payment successful" callback.
//
// Uses the same RAZORPAY_KEY_SECRET environment variable as api/create-order.js.
// The WhatsApp confirmation + invoice steps live in lib/fulfil.js (also used by the webhook).
// -----------------------------------------------------------------------

import crypto from 'crypto';
import { fulfilPaidOrder } from '../lib/fulfil.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(503).json({ error: 'Payment gateway is not configured yet.' });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Missing payment details' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const a = Buffer.from(expectedSignature), b = Buffer.from(String(razorpay_signature));
  const verified = a.length === b.length && crypto.timingSafeEqual(a, b);
  if (!verified) return res.status(200).json({ verified: false });

  // Payment is genuine -> confirmation + invoice, once each (flags on the Razorpay order).
  const { whatsapp, invoice } = await fulfilPaidOrder({ host: req.headers.host, razorpayOrderId: razorpay_order_id });
  return res.status(200).json({ verified: true, whatsapp, invoice });
}
