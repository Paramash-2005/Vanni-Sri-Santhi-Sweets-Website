// api/admin/hide-orders.js
// ADMIN ONLY (password-checked by middleware.js). "Removes" paid orders from the admin list by marking the
// Razorpay order with admin_hidden=1. The payment record itself stays in Razorpay (needed for accounts and
// refunds) — it simply stops appearing in api/admin/orders.js.
// Body: { orderIds: ["order_abc", ...] }  (max 50)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return res.status(503).json({ error: 'Payment gateway is not configured.' });
  const ids = (req.body && req.body.orderIds) || [];
  if (!Array.isArray(ids) || !ids.length || ids.length > 50 || !ids.every((i) => /^order_[A-Za-z0-9]{6,40}$/.test(i))) {
    return res.status(400).json({ error: 'Invalid request.' });
  }
  const auth = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');
  let hidden = 0;
  try {
    for (const id of ids) {
      const url = `https://api.razorpay.com/v1/orders/${encodeURIComponent(id)}`;
      const r = await fetch(url, { headers: { Authorization: auth } });
      if (!r.ok) continue;
      const o = await r.json();
      if (o.status !== 'paid') continue; // only finished orders can be removed from the list
      const notes = { ...(o.notes || {}), admin_hidden: '1' };
      const p = await fetch(url, { method: 'PATCH', headers: { Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ notes }) });
      if (p.ok) hidden++;
    }
    return res.status(200).json({ ok: true, hidden });
  } catch (e) {
    console.error('hide-orders error:', e);
    return res.status(500).json({ error: 'Could not remove. Please try again.' });
  }
}
