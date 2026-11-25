// api/admin/orders.js
// ADMIN ONLY (password-checked by middleware.js). Lists paid orders and the customers behind them.
// Source of truth is Razorpay: create-order.js stores name / phone / address / state / delivery charge on
// each Razorpay order, so no second copy of customer data is kept anywhere else.
// Returns { orders, customers, stats, truncated, generatedAt } for the admin page; never cached.
//
// Razorpay cannot filter the order list by status, and every abandoned checkout is also an order. So we page
// through up to MAX_PAGES x PAGE orders and keep only the paid ones. If we hit that limit we say so
// (truncated: true) instead of silently dropping older paid orders.

const PAGE = 100, MAX_PAGES = 12; // newest 1,200 Razorpay orders (paid + abandoned)

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return res.status(503).json({ error: 'Payment gateway is not configured.' });
  const auth = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');

  try {
    const raw = [];
    let truncated = false;
    for (let p = 0; p < MAX_PAGES; p++) {
      const r = await fetch(`https://api.razorpay.com/v1/orders?count=${PAGE}&skip=${p * PAGE}`, { headers: { Authorization: auth } });
      if (!r.ok) return res.status(502).json({ error: 'Could not load orders from Razorpay.' });
      const j = await r.json();
      raw.push(...(j.items || []));
      if (!j.items || j.items.length < PAGE) break;
      if (p === MAX_PAGES - 1) truncated = true;
    }

    const abandoned = raw.filter((o) => o.status !== 'paid').length; // started checkout, never paid
    const orders = raw
      .filter((o) => o.status === 'paid' && !(o.notes && o.notes.admin_hidden)) // hidden = removed from this admin list
      .map((o) => {
        const n = o.notes || {};
        return {
          id: o.receipt || o.id, razorpayOrderId: o.id,
          date: new Date((o.created_at || 0) * 1000).toISOString(),
          name: n.cust_name || '', phone: n.cust_phone || '', email: n.cust_email || '',
          address: n.cust_addr || '', state: n.cust_state || '',
          delivery: Number(n.delivery || 0), items: n.items || '',
          total: Math.round((o.amount_paid || o.amount || 0) / 100),
          whatsapp: !!n.wa_sent, invoice: !!n.inv_sent // confirmation / PDF invoice delivered to the customer
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date)); // newest first, regardless of API order

    // One customer = one phone number (falls back to name, then order id, for orders without a phone).
    const byKey = new Map();
    for (const o of orders) {
      const key = (o.phone || '').replace(/\D/g, '').slice(-10) || (o.name || '').trim().toLowerCase() || o.id;
      const c = byKey.get(key) || {
        name: o.name, phone: o.phone, email: o.email, address: o.address, state: o.state,
        orders: 0, spent: 0, lastOrder: o.date, firstOrder: o.date, orderIds: [], razorpayOrderIds: []
      };
      c.orders += 1; c.spent += o.total; c.firstOrder = o.date; // orders are newest-first, so the last one seen is the first order
      c.orderIds.push(o.id); c.razorpayOrderIds.push(o.razorpayOrderId);
      if (!c.email && o.email) c.email = o.email;
      if (!c.name && o.name) c.name = o.name;
      byKey.set(key, c);
    }
    const customers = [...byKey.values()];

    const revenue = orders.reduce((s, o) => s + o.total, 0);
    const stats = { paidOrders: orders.length, customers: customers.length, revenue, abandoned,
      repeatCustomers: customers.filter((c) => c.orders > 1).length,
      noWhatsapp: orders.filter((o) => !o.whatsapp).length };

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ orders, customers, stats, truncated, generatedAt: new Date().toISOString() });
  } catch (e) {
    console.error('admin orders error:', e);
    return res.status(500).json({ error: 'Could not load orders.' });
  }
}
