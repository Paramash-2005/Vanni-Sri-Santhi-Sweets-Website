// lib/invoice.js
// Builds the customer's PDF invoice (pdf-lib, pure JS, works on Vercel) and stores it as a public
// Vercel Blob so WhatsApp can fetch it by HTTPS URL. The URL carries an unguessable random suffix.
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { put } from '@vercel/blob';
import { blobToken } from './blob-token.js';
import { LOGO_PNG_BASE64 } from './invoice-logo.js';
import { formatPhone } from './whatsapp.js';

export const SHOP = {
  name: 'Vannai Sri Santhi Sweets & Bakery',
  phone: '+91 94435 55772',
  address: '10/2B, Madurai Bypass Road, Near Chellapandian Statue, Vannarpettai, Tirunelveli-3, Tamil Nadu'
};

const C = {
  band: rgb(0.29, 0.055, 0.12), gold: rgb(0.95, 0.84, 0.49), maroon: rgb(0.54, 0.11, 0.17),
  ink: rgb(0.12, 0.1, 0.09), grey: rgb(0.42, 0.4, 0.38), line: rgb(0.86, 0.82, 0.74),
  card: rgb(0.995, 0.972, 0.91), zebra: rgb(0.985, 0.972, 0.94), green: rgb(0.1, 0.5, 0.2), white: rgb(1, 1, 1)
};
// Standard PDF fonts only cover Latin-1; swap anything else (e.g. Tamil, the rupee sign) for safe text.
const safe = (s) => String(s == null ? '' : s).replace(/₹/g, 'Rs.').replace(/[\n\r\t]+/g, ' ').replace(/[^\x20-\x7E -ÿ]/g, '?');
const rs = (n) => 'Rs. ' + Number(n || 0).toLocaleString('en-IN');

const PW = 595, PH = 842, MX = 40, RX = PW - MX; // page size, left margin, right edge
const BOTTOM = 96; // keep content above the footer

// order: { orderId, customer:{name,phone,address}, items:[{name,size,packs,unit}], total, date, delivery:{state,charge} }
export async function generateInvoice(order, logoBytes) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page;
  const pages = [];
  const newPage = () => { page = pdf.addPage([PW, PH]); pages.push(page); return page; };

  const width = (t, size, b) => (b ? bold : font).widthOfTextAtSize(safe(t), size);
  const text = (t, x, y, o = {}) => page.drawText(safe(t), { x, y, size: o.size || 10, font: o.bold ? bold : font, color: o.color || C.ink });
  const right = (t, xr, y, o = {}) => text(t, xr - width(t, o.size || 10, o.bold), y, o);
  const fit = (t, maxW, size, b) => { // shorten with "..." so text never runs into the next column
    let s = safe(t); if (width(s, size, b) <= maxW) return s;
    while (s.length > 1 && width(s + '...', size, b) > maxW) s = s.slice(0, -1);
    return s.trimEnd() + '...';
  };
  const wrap = (t, maxW, size, b) => { // wrap by measured width, not character count
    const out = []; let cur = '';
    for (const w of safe(t).split(/\s+/).filter(Boolean)) {
      const next = cur ? cur + ' ' + w : w;
      if (width(next, size, b) <= maxW) cur = next; else { if (cur) out.push(cur); cur = width(w, size, b) > maxW ? fit(w, maxW, size, b) : w; }
    }
    if (cur) out.push(cur);
    return out;
  };

  // ---------- Header band ----------
  newPage();
  page.drawRectangle({ x: 0, y: PH - 104, width: PW, height: 104, color: C.band });
  page.drawRectangle({ x: 0, y: PH - 107, width: PW, height: 3, color: C.gold });
  let textX = MX;
  for (const bytes of [logoBytes, Buffer.from(LOGO_PNG_BASE64, 'base64')]) {
    if (!bytes) continue;
    try { const img = await pdf.embedPng(bytes); page.drawImage(img, { x: MX, y: PH - 90, width: 68, height: 68 }); textX = MX + 84; break; } catch (e) { /* try next */ }
  }
  text(SHOP.name, textX, PH - 36, { size: 17, bold: true, color: C.gold });
  let hy = PH - 52;
  for (const l of wrap(SHOP.address, 290, 8.5)) { text(l, textX, hy, { size: 8.5, color: C.white }); hy -= 11; }
  text('Phone / WhatsApp: ' + SHOP.phone, textX, hy - 1, { size: 8.5, color: C.white });
  right('INVOICE', RX, PH - 44, { size: 26, bold: true, color: C.white });
  right('Payment receipt', RX, PH - 60, { size: 8.5, color: C.gold });

  // ---------- Billed-to + invoice details cards ----------
  const cardTop = PH - 130, cardW = 250, gap = 15, leftX = MX, rightX = MX + cardW + gap;
  const cust = order.customer || {};
  const leftLines = [];
  leftLines.push({ t: cust.name || 'Customer', bold: true, size: 11 });
  if (cust.phone) leftLines.push({ t: formatPhone(cust.phone), size: 9.5 });
  const st = order.delivery && order.delivery.state;
  if (st) leftLines.push({ t: st === 'Store Pickup' ? 'Delivery: Store Pickup' : 'State: ' + st, size: 9.5 });
  if (cust.address) for (const l of wrap(cust.address, cardW - 28, 9)) leftLines.push({ t: l, size: 9, color: C.grey });
  const leftH = 30 + leftLines.reduce((h, l) => h + (l.size > 10 ? 16 : 13), 0);
  const detail = [['Invoice No', 'INV-' + order.orderId], ['Order ID', order.orderId], ['Order Date', order.date], ['Payment', 'PAID']];
  const cardH = Math.max(leftH, 30 + detail.length * 20);
  for (const x of [leftX, rightX]) page.drawRectangle({ x, y: cardTop - cardH, width: cardW, height: cardH, color: C.card, borderColor: C.line, borderWidth: 0.8 });
  text('BILLED TO', leftX + 14, cardTop - 18, { size: 8.5, bold: true, color: C.maroon });
  let ly = cardTop - 36;
  for (const l of leftLines) { text(l.t, leftX + 14, ly, { size: l.size, bold: l.bold, color: l.color }); ly -= l.size > 10 ? 16 : 13; }
  text('INVOICE DETAILS', rightX + 14, cardTop - 18, { size: 8.5, bold: true, color: C.maroon });
  let dy = cardTop - 38;
  for (const [k, v] of detail) {
    text(k, rightX + 14, dy, { size: 9, color: C.grey });
    const isPaid = k === 'Payment';
    right(isPaid ? v : fit(v, cardW - 100, 9.5), rightX + cardW - 14, dy, { size: 9.5, bold: isPaid || k === 'Invoice No', color: isPaid ? C.green : C.ink });
    dy -= 20;
  }

  // ---------- Items table ----------
  const COL = { num: MX + 10, prod: MX + 32, pack: 340, qty: 392, price: 468, amt: RX - 8 };
  const prodMax = COL.pack - 36 - COL.prod; // product names are shortened to fit before the Pack column
  let y = cardTop - cardH - 28;
  const tableHead = () => {
    page.drawRectangle({ x: MX, y: y - 7, width: RX - MX, height: 24, color: C.band });
    const h = { size: 9, bold: true, color: C.white };
    text('#', COL.num, y, h); text('PRODUCT', COL.prod, y, h);
    right('PACK', COL.pack, y, h); right('QTY', COL.qty, y, h); right('PRICE', COL.price, y, h); right('AMOUNT', COL.amt, y, h);
    y -= 28;
  };
  tableHead();

  let subtotal = 0, n = 0;
  const items = order.items || [];
  for (const it of items) {
    if (y < BOTTOM + 40) { newPage(); y = PH - 60; tableHead(); }
    const amt = it.unit != null ? it.unit * it.packs : 0; subtotal += amt;
    if (n % 2 === 0) page.drawRectangle({ x: MX, y: y - 8, width: RX - MX, height: 24, color: C.zebra });
    n++;
    text(String(n), COL.num, y, { size: 9.5, color: C.grey });
    text(fit(it.name, prodMax, 10), COL.prod, y, { size: 10 });
    right(it.size || '', COL.pack, y, { size: 9.5 }); right(String(it.packs), COL.qty, y, { size: 9.5 });
    right(it.unit != null ? rs(it.unit) : '-', COL.price, y, { size: 9.5 });
    right(it.unit != null ? rs(amt) : '-', COL.amt, y, { size: 9.5, bold: true });
    y -= 24;
  }
  if (!items.length) {
    for (const l of wrap(order.summary || 'Your order', RX - MX - 40, 10)) { text(l, COL.prod, y); y -= 14; }
    y -= 6;
  }
  page.drawLine({ start: { x: MX, y: y + 12 }, end: { x: RX, y: y + 12 }, thickness: 0.8, color: C.line });

  // ---------- Totals ----------
  if (y < BOTTOM + 110) { newPage(); y = PH - 70; }
  y -= 14;
  const dl = order.delivery;
  const charge = dl ? Number(dl.charge) || 0 : 0;
  const base = items.length ? subtotal : Math.max(0, order.total - charge);
  const tx = 340;
  text('Subtotal', tx, y, { size: 10, color: C.grey }); right(rs(base), RX - 8, y, { size: 10 }); y -= 18;
  text(dl && dl.state && dl.state !== 'Store Pickup' ? 'Delivery (' + fit(dl.state, 110, 10) + ')' : 'Delivery', tx, y, { size: 10, color: C.grey });
  right(!dl ? 'As confirmed' : charge > 0 ? rs(charge) : 'Free', RX - 8, y, { size: 10 }); y -= 14;
  page.drawRectangle({ x: tx - 10, y: y - 26, width: RX - tx + 10, height: 30, color: C.band });
  text('TOTAL PAID', tx, y - 14, { size: 10.5, bold: true, color: C.gold });
  right(rs(order.total), RX - 8, y - 15, { size: 14, bold: true, color: C.white });
  y -= 50;
  text('Payment received online. Thank you!', MX, y + 32, { size: 9, color: C.grey });

  // ---------- Footer on every page ----------
  pages.forEach((p, i) => {
    page = p;
    page.drawLine({ start: { x: MX, y: 78 }, end: { x: RX, y: 78 }, thickness: 1, color: C.maroon });
    text('Thank you for choosing ' + SHOP.name + '!', MX, 60, { size: 10.5, bold: true, color: C.maroon });
    text('Questions about your order or delivery? Call / WhatsApp ' + SHOP.phone, MX, 46, { size: 9, color: C.grey });
    text('This is a computer-generated invoice and needs no signature.', MX, 33, { size: 8, color: C.grey });
    right('Page ' + (i + 1) + ' of ' + pages.length, RX, 33, { size: 8, color: C.grey });
  });

  return { bytes: await pdf.save(), invoiceNo: 'INV-' + order.orderId };
}

export async function storeInvoice(orderId, bytes) {
  const token = blobToken();
  if (!token) throw new Error('Blob store not configured');
  const b = await put(`invoices/${orderId}.pdf`, Buffer.from(bytes), {
    access: 'public', contentType: 'application/pdf', addRandomSuffix: true, token
  });
  return b.url;
}
