/* ---------- ICONS ---------- */
const ICON_PATHS = {
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  minus:'<line x1="5" y1="12" x2="19" y2="12"/>',
  truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 12-11 0 8-2 12-5 18z"/><path d="M11 20a7 7 0 0 0 7-7"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-4.53a2 2 0 0 1 2.83-2.82L6 13"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  gift:'<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.8-.8L3 21l1.9-4.7A8.2 8.2 0 0 1 3 11.5a8.7 8.7 0 0 1 9-8.4 8.7 8.7 0 0 1 9 8.4z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22 6 12 13 2 6"/>'
};
function icon(name,size=18,sw=1.8){return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]||''}</svg>`;}
document.querySelector('.burger').innerHTML = icon('menu',22);
function toggleMobileMenu(){
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('burgerBtn');
  const open = !nav.classList.contains('show');
  nav.classList.toggle('show', open);
  btn.innerHTML = icon(open ? 'x' : 'menu', 22);
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
function closeMobileMenu(){
  const nav = document.getElementById('mobileNav');
  if(!nav.classList.contains('show')) return;
  nav.classList.remove('show');
  const btn = document.getElementById('burgerBtn');
  btn.innerHTML = icon('menu',22);
  btn.setAttribute('aria-expanded','false');
  btn.setAttribute('aria-label','Open menu');
}
document.querySelectorAll('.icon-btn')[0].innerHTML = icon('phone',22);
document.getElementById('cartIconWrap').innerHTML = icon('cart',22);
document.getElementById('acctIconWrap').innerHTML = icon('user',22);
document.querySelectorAll('.close-x').forEach(el=>el.innerHTML = icon('x',20));

/* ---------- DATA ---------- */
let SWEETS = [
  {id:'halwa', en:'Tirunelveli Halwa', ta:'திருநெல்வேலி அல்வா', price:520, best:true},
  {id:'balcova', en:'Palkova', ta:'பால்கோவா', price:480, best:true},
  {id:'mysorepak', en:'Mysore Pak', ta:'மைசூர்பாகு', price:460, best:true},
  {id:'jangiri', en:'Jangiri', ta:'ஜாங்கிரி', price:420},
  {id:'laddoo', en:'Laddoo', ta:'லட்டு', price:440},
  {id:'jilebi', en:'Jilebi', ta:'ஜிலேபி', price:380},
  {id:'milksweet', en:'Milk Sweet', ta:'பால் இனிப்பு', price:500},
  {id:'badhusha', en:'Badhusha', ta:'பதுஷா', price:400},
];
let SAVOURIES = [
  {id:'mixture', en:'Mixture', ta:'மிக்ஸர்', price:320, best:true},
  {id:'muruku', en:'Muruku', ta:'முறுக்கு', price:340, best:true},
  {id:'spmixture', en:'Special Mixture', ta:'ஸ்பெஷல் மிக்ஸர்', price:360},
  {id:'pakoda', en:'Pakoda', ta:'பக்கோடா', price:300},
  {id:'thattai', en:'Thattai', ta:'தட்டை', price:320},
  {id:'sev', en:'Sev', ta:'சேவ்', price:300},
  {id:'andhramuruku', en:'Andhra Muruku', ta:'ஆந்திரா முறுக்கு', price:340},
];
let ALL = [...SWEETS.map(i=>({...i,cat:'sweets'})), ...SAVOURIES.map(i=>({...i,cat:'savouries'}))];
function findItem(id){return ALL.find(i=>i.id===id);}
function rebuildAll(){ ALL = [...SWEETS.map(i=>({...i,cat:'sweets'})), ...SAVOURIES.map(i=>({...i,cat:'savouries'}))]; }

const STORAGE_KEY = 'vss_shop_data';
function loadSharedData(){
  let raw;
  try{ raw = localStorage.getItem(STORAGE_KEY); }catch(e){ raw = null; }
  if(!raw) return;
  let data;
  try{ data = JSON.parse(raw); }catch(e){ return; }
  applySharedData(data);
}
// Footer address / phone / email are tappable on phones: directions, call, email.
// Shows an Indian mobile as "+91 98765 43210" (display only; stored/sent values are untouched).
function fmtPhone(p){ let d=String(p||'').replace(/\D/g,''); if(d.length===11&&d[0]==='0') d=d.slice(1); if(d.length===10) d='91'+d; return d.length===12&&d.startsWith('91') ? '+91 '+d.slice(2,7)+' '+d.slice(7) : String(p||''); }
function syncFootLinks(){
  const a=document.getElementById('footAddress'), p=document.getElementById('footPhone'), e=document.getElementById('footEmail');
  if(a) a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a.textContent.trim());
  const d=document.getElementById('footDirections');
  if(a&&d) d.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(a.textContent.trim());
  if(p) p.href='tel:'+p.textContent.replace(/[^\d+]/g,'');
  if(e) e.href='mailto:'+e.textContent.trim();
}
function applySharedData(data){
  if(data.shop){
    const s = data.shop;
    if(s.since){ const el = document.getElementById('sinceYearHeader'); if(el) el.textContent = s.since; SHOP_SINCE = parseInt(s.since) || SHOP_SINCE; }
    if(s.city) { { const p=String(s.city).split(','); const short=p.length>2 ? p.slice(-2).join(',').replace(/-\d+/,'').trim() : s.city; document.getElementById('heroEyebrow').textContent = `Est. ${s.since||'2004'} · ${short}`; } document.getElementById('footAddress').textContent = s.city; }
    if(s.phone){ document.getElementById('footPhone').textContent = s.phone; document.getElementById('callBtn').setAttribute('onclick', `location.href='tel:${s.phone.replace(/\s/g,'')}'`); }
    if(s.hours) document.getElementById('footHours').textContent = s.hours;
    if(s.nameEn) SHOP_NAME_FOR_UPI = s.nameEn;
    if(s.whatsapp) SHOP_WHATSAPP = s.whatsapp;
    if(s.instagram) SHOP_INSTAGRAM = s.instagram;
    syncFootLinks();
  }
  if(data.delivery && typeof data.delivery==='object') DELIVERY = { defaultCharge: Number(data.delivery.defaultCharge)||0, states: data.delivery.states||{} };
  if(Array.isArray(data.sweets) && data.sweets.length) SWEETS = data.sweets;
  if(Array.isArray(data.savouries) && data.savouries.length) SAVOURIES = data.savouries;
  rebuildAll();
  if(data.photos) Object.assign(state.photos, data.photos);
  // Logo changed from admin: swap every logo image on the page.
  if(data.photos && typeof data.photos.logo==='string' && data.photos.logo.startsWith('https://')){
    document.querySelectorAll('img[data-logo]').forEach(im=>{ im.src = data.photos.logo; });
  }
  // Announcement banner set from admin.
  const bar = document.getElementById('announceBar');
  if(bar){
    const a = data.announcement;
    if(a && a.on && typeof a.text==='string' && a.text.trim()){ bar.textContent = a.text.trim(); bar.hidden = false; }
    else bar.hidden = true;
  }
}

const CATS = [
  {id:'sweets', en:'Sweets', ta:'இனிப்பு', count:()=>SWEETS.length, key:'cat_sweets'},
  {id:'savouries', en:'Savouries', ta:'சிற்றுண்டி', count:()=>SAVOURIES.length, key:'cat_savouries'},
  {id:'bulk', en:'Bulk & Festival', ta:'மொத்த ஆர்டர்', count:null, key:'cat_bulk'},
  {id:'gifting', en:'Gift Boxes', ta:'பரிசுப் பெட்டி', count:null, key:'cat_gift'},
];
let SHOP_SINCE = 2004;
function yearsInBusiness(){ return new Date().getFullYear() - SHOP_SINCE; }
function getTrust(){
  return [
    {ic:'clock', en: yearsInBusiness() + '+ Years', sub:'Of tradition and trust', countUp: yearsInBusiness()},
    {ic:'hand', en:'Own-Made', sub:'Fresh, in-house, daily'},
    {ic:'truck', en:'Ships Pan-India', sub:'Tamil Nadu & beyond'},
    {ic:'leaf', en:'No Preservatives', sub:'Pure, traditional taste'},
  ];
}

/* ---------- STATE ---------- */
let SHOP_NAME_FOR_UPI = 'Vannai Sri Santhi Sweets';
const INDIA_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
const PICKUP_OPTION = 'Store Pickup';
let DELIVERY = { defaultCharge:0, states:{} }; // per-state courier charges, set by admin
function deliveryCharge(){
  const s = state.customer.state;
  if(!s) return null;
  if(s===PICKUP_OPTION) return 0;
  const v = DELIVERY.states[s];
  return (v!==undefined && v!=='' && Number.isFinite(Number(v))) ? Number(v) : DELIVERY.defaultCharge;
}
function money(n){ return n===null ? '—' : (n>0 ? '₹'+n : 'Free'); }
function onStateChange(v){
  state.customer.state = v;
  const d = deliveryCharge();
  const dv=document.getElementById('deliveryVal'), tv=document.getElementById('grandTotalVal');
  if(dv) dv.textContent = d===null ? 'Select state' : money(d);
  if(tv) tv.textContent = '₹' + (cartTotal() + (d||0));
}
let SHOP_WHATSAPP = '+919443555772';
let SHOP_INSTAGRAM = 'https://www.instagram.com/vannai_sri_santhi_sweets';
const ORDERS_KEY = 'vss_orders';
function loadOrders(){ try{ return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; }catch(e){ return []; } }
function saveOrder(order){
  const orders = loadOrders();
  orders.unshift(order);
  try{ localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }catch(e){}
}

const SHOP_QUERY_EMAIL = 'vannaisrisanthisweetsandbakery@gmail.com';
const CUSTOMER_KEY = 'vss_customer';
function loadCustomerProfile(){ try{ return JSON.parse(localStorage.getItem(CUSTOMER_KEY)); }catch(e){ return null; } }
function saveCustomerProfile(profile){ try{ localStorage.setItem(CUSTOMER_KEY, JSON.stringify(profile)); }catch(e){} }
function clearCustomerProfile(){ try{ localStorage.removeItem(CUSTOMER_KEY); }catch(e){} }

let state = { tab:'sweets', cart:[], photos:{}, qty:{}, weight:{}, checkoutStep:'cart', customer:{name:'',phone:'',email:'',address:'',state:''} };
const WEIGHT_OPTIONS = [250, 500, 1000];
const DEFAULT_WEIGHT = WEIGHT_OPTIONS[0];
ALL.forEach(i=>{ state.qty[i.id]=1; state.weight[i.id]=DEFAULT_WEIGHT; });
function weightLabel(g){ return g<1000 ? g+'g' : '1kg'; }
function packPrice(pricePerKg, g){ return Math.round(pricePerKg*g/1000); }
(function(){
  const profile = loadCustomerProfile();
  if(profile){ state.customer.name = profile.name||''; state.customer.phone = profile.phone||''; }
})();

// Product ids that have a real photo file at assets/products/<id>.jpg (visible to ALL customers).
// Add an id here after dropping its photo into assets/products/.
const PHOTO_FILES = new Set([]);
function photoFill(key){
  const src=state.photos[key] || (PHOTO_FILES.has(key) ? `assets/products/${key}.jpg` : '');
  // Hero photo loads immediately; everything else lazy-loads and decodes off the main thread.
  const load = key==='hero' ? 'eager" fetchpriority="high' : 'lazy';
  if(src) return `<img src="${src}" alt="" loading="${load}" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">`;
  return '';
}

function setTab(t){ state.tab=t; document.getElementById('tabSweets').classList.toggle('active',t==='sweets'); document.getElementById('tabSavouries').classList.toggle('active',t==='savouries'); renderProducts(); }
// Update ONE card in place (never rebuild the grid) so photos don't reload or flicker.
function updateCard(id){
  const card=document.querySelector(`#prodGrid .prod-card[data-id="${id}"]`);
  const it=findItem(id);
  if(!card||!it){ renderProducts(); return; }
  const g=state.weight[id]||DEFAULT_WEIGHT, q=state.qty[id]||1;
  card.querySelector('[data-role="qty"]').textContent=q;
  card.querySelector('[data-role="price"]').innerHTML=`₹${packPrice(it.price,g)} <span class="unit">for ${weightLabel(g)} · ₹${it.price}/kg</span>`;
  card.querySelectorAll('[data-role="pills"] .weight-pill').forEach((b,i)=>b.classList.toggle('active',WEIGHT_OPTIONS[i]===g));
  const add=card.querySelector('[data-role="add"]');
  const blocked = q<1 || !!it.soldOut;
  add.disabled=blocked; add.style.cssText=blocked?'opacity:.5;cursor:not-allowed;':'';
}
function changeQty(id,d){ state.qty[id]=Math.max(1,(state.qty[id]||1)+d); updateCard(id); }
function setWeight(id,g){ state.weight[id]=g; updateCard(id); }
function addToCart(id){
  const item = findItem(id);
  if(item && item.soldOut){ showToast('Sorry, this item is sold out right now'); return; }
  const weightG = state.weight[id]||DEFAULT_WEIGHT;
  const packs = state.qty[id]||1;
  if(packs<1){ showToast('Select a quantity first'); return; }
  const existing=state.cart.find(l=>l.id===id && l.weightG===weightG);
  if(existing){ existing.packs+=packs; } else { state.cart.push({id, weightG, packs}); }
  state.qty[id]=1;
  showToast('Added '+findItem(id).en+' ('+weightLabel(weightG)+') to basket');
  updateCard(id);
  renderCartBadge(); renderDrawer();
}
function removeCartLine(idx){ const l=state.cart[idx]; if(!l) return; state.cart.splice(idx,1); showToast('Removed '+findItem(l.id).en+' from basket'); renderCartBadge(); renderDrawer(); }
function changeCartQty(idx,d){ state.cart[idx].packs+=d; if(state.cart[idx].packs<=0) state.cart.splice(idx,1); renderCartBadge(); renderDrawer(); }
function cartTotal(){ return state.cart.reduce((s,l)=>s+packPrice(findItem(l.id).price,l.weightG)*l.packs,0); }
function cartCount(){ return state.cart.reduce((s,l)=>s+l.packs,0); }
function toggleDrawer(open){ document.getElementById('drawer').classList.toggle('show',open); document.getElementById('overlay').classList.toggle('show',open); }
function showToast(msg){
  const host=document.getElementById('toastHost');
  host.innerHTML = `<div class="toast">${msg}</div>`;
  setTimeout(()=>{ host.innerHTML=''; }, 2200);
}

/* ---------- RENDER ---------- */
function renderCategories(){
  document.getElementById('catGrid').innerHTML = CATS.map(c=>`
    <div class="cat-card reveal" onclick="${c.id==='sweets'||c.id==='savouries' ? `setTab('${c.id}');document.getElementById('bestsellers').scrollIntoView({behavior:'smooth'})` : `document.getElementById('bulk').scrollIntoView({behavior:'smooth'})`}">
      <div class="photo-slot cat-thumb">${photoFill(c.key)}</div>
      <div class="label">
        <div class="en">${c.en}</div>
        <div class="ta ta">${c.ta}</div>
        ${c.count?`<div class="count">${c.count()} items</div>`:''}
      </div>
    </div>`).join('');
}
function renderTrust(){
  document.getElementById('trustGrid').innerHTML = getTrust().map(t=>`
    <div class="trust-item reveal">
      <div class="medallion"><div class="inner" style="color:var(--maroon);">${icon(t.ic,20)}</div></div>
      <div class="en" ${t.countUp?`data-countup="${t.countUp}" data-suffix="+ Years"`:''}>${t.countUp?'0+ Years':t.en}</div>
      <div class="sub">${t.sub}</div>
    </div>`).join('');
}
function renderProducts(){
  // Items marked Best (admin) are listed first; the sort is stable so the rest keep their order.
  const list = (state.tab==='sweets'?SWEETS:SAVOURIES).slice().sort((a,b)=>(b.best?1:0)-(a.best?1:0));
  const grid = document.getElementById('prodGrid');
  grid.classList.toggle('static', !!grid.dataset.done); // animate cards in only on the very first render
  grid.dataset.done = '1';
  grid.innerHTML = list.map((it,idx)=>{
    const g = state.weight[it.id]||DEFAULT_WEIGHT;
    return `
    <div class="prod-card" data-id="${it.id}" style="animation-delay:${idx*0.06}s">
      ${it.soldOut?`<span class="tag-sold">Sold out</span>`:(it.best?`<span class="tag-best">Bestseller</span>`:'')}
      <div class="photo-slot prod-thumb">${photoFill(it.id)}</div>
      <div class="prod-body">
        <div class="prod-en">${it.en}</div>
        <div class="prod-ta ta">${it.ta}</div>
        <div class="prod-price" data-role="price">₹${packPrice(it.price,g)} <span class="unit">for ${weightLabel(g)} · ₹${it.price}/kg</span></div>
        <div class="weight-pills" data-role="pills">
          ${WEIGHT_OPTIONS.map(w=>`<button class="weight-pill ${g===w?'active':''}" onclick="setWeight('${it.id}',${w})">${weightLabel(w)}</button>`).join('')}
        </div>
        <div class="prod-actions">
          <div class="qty-stepper">
            <button onclick="changeQty('${it.id}',-1)" aria-label="Decrease quantity of ${escAttr(it.en.trim())}">${icon('minus',12)}</button>
            <div class="val" data-role="qty">${state.qty[it.id]||1}</div>
            <button onclick="changeQty('${it.id}',1)" aria-label="Increase quantity of ${escAttr(it.en.trim())}">${icon('plus',12)}</button>
          </div>
          <button class="btn-add" data-role="add" ${it.soldOut?'disabled style="opacity:.5;cursor:not-allowed;"':''} onclick="addToCart('${it.id}')">${it.soldOut?'Sold Out':'Add to Cart'}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}
function renderCartBadge(){
  const c=cartCount();
  const badge=document.getElementById('cartCount');
  badge.style.display = c>0?'flex':'none';
  badge.textContent = c;
}
function renderDrawer(){
  { const h=document.querySelector('#drawer .drawer-head h3'); if(h) h.textContent = ({cart:'Your Basket',login:'Your Details',details:'Checkout',done:'Order Confirmed'})[state.checkoutStep] || 'Your Basket'; }
  const body=document.getElementById('drawerBody');
  const foot=document.getElementById('drawerFoot');
  if(state.cart.length===0 && state.checkoutStep==='cart'){
    body.innerHTML = `<div style="text-align:center;padding:60px 10px;color:var(--ink-soft);">
      <div style="margin-bottom:10px;">${icon('cart',30)}</div>Your basket is empty</div>`;
    foot.innerHTML = '';
    return;
  }
  if(state.checkoutStep==='cart'){
    body.innerHTML = state.cart.map((line,idx)=>{
      const it=findItem(line.id);
      const unitPrice = packPrice(it.price, line.weightG);
      return `<div class="drawer-item">
        <label class="thumb photo-slot" style="position:relative;" onclick="event.stopPropagation()">
          ${photoFill(it.id)}
        </label>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:13.5px;">${it.en}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${weightLabel(line.weightG)} pack · ₹${unitPrice} each</div>
          <div class="line-price">₹${unitPrice*line.packs}</div>
        </div>
        <div class="qty-stepper">
          <button onclick="changeCartQty(${idx},-1)" aria-label="Decrease quantity">${icon('minus',12)}</button>
          <div class="val">${line.packs}</div>
          <button onclick="changeCartQty(${idx},1)" aria-label="Increase quantity">${icon('plus',12)}</button>
        </div>
        <button class="remove-line" onclick="removeCartLine(${idx})" aria-label="Remove ${it.en} from basket" title="Remove">${icon('trash',16)}</button>
      </div>`;
    }).join('');
    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px;margin-bottom:14px;align-items:baseline;"><span>Subtotal</span><span class="total-price">₹${cartTotal()}</span></div>
      <button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="proceedToCheckout()">${icon('gift',15)} Proceed to Pay</button>`;
    return;
  }
  if(state.checkoutStep==='login'){
    body.innerHTML = `
      <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Please log in to continue</div>
      <div style="font-size:12px;color:var(--ink-soft);margin-bottom:14px;">Your basket is saved. Tell us who you are so we can confirm your order and reach you about delivery.</div>
      <div class="req-note"><span class="req">*</span> Required details</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <span class="fld">Full name <span class="req" aria-hidden="true">*</span></span>
        <input type="text" id="cartLoginName" aria-required="true" placeholder="Full name" autocomplete="name" autocapitalize="words" enterkeyhint="next" value="${escAttr(state.customer.name)}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">Mobile number (for order updates) <span class="req" aria-hidden="true">*</span></span>
        <input type="tel" id="cartLoginPhone" aria-required="true" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="Phone number" value="${escAttr(state.customer.phone)}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">Email (optional)</span>
        <input type="email" id="cartLoginEmail" inputmode="email" autocomplete="email" autocapitalize="off" enterkeyhint="done" placeholder="Email (optional)" value="${escAttr(state.customer.email)}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
      </div>`;
    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px;margin-bottom:14px;align-items:baseline;"><span>Subtotal</span><span class="total-price">₹${cartTotal()}</span></div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline" style="flex:1;justify-content:center;" onclick="state.checkoutStep='cart';renderDrawer();">Back</button>
        <button class="btn btn-gold" id="cartLoginBtn" style="flex:2;justify-content:center;" onclick="cartLogin()">Log in &amp; Continue</button>
      </div>`;
    return;
  }
  if(state.checkoutStep==='details'){
    body.innerHTML = `
      <div style="font-weight:700;font-size:14px;margin-bottom:4px;">Delivery Details</div>
      <div class="req-note"><span class="req">*</span> Required details</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <span class="fld">Full name <span class="req" aria-hidden="true">*</span></span>
        <input type="text" id="custName" aria-required="true" placeholder="Full name" autocomplete="name" autocapitalize="words" enterkeyhint="next" value="${escAttr(state.customer.name)}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">Mobile number (WhatsApp) <span class="req" aria-hidden="true">*</span></span>
        <input type="tel" id="custPhone" aria-required="true" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="Phone number" value="${escAttr(state.customer.phone)}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">State / delivery location <span class="req" aria-hidden="true">*</span></span>
        <select id="custState" aria-required="true" autocomplete="address-level1" onchange="onStateChange(this.value)" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;background:#fff;font-family:inherit;">
          <option value="">State</option>
          <option value="${PICKUP_OPTION}" ${state.customer.state===PICKUP_OPTION?'selected':''}>Store Pickup (no delivery charge)</option>
          ${INDIA_STATES.map(s=>`<option value="${escAttr(s)}" ${state.customer.state===s?'selected':''}>${s}</option>`).join('')}
        </select>
        <span class="fld">Delivery address <span class="req" aria-hidden="true">*</span></span>
        <textarea id="custAddress" aria-required="true" rows="3" autocomplete="street-address" autocapitalize="words" placeholder="Delivery address / or write Store Pickup" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;font-family:inherit;">${escAttr(state.customer.address)}</textarea>
      </div>
      <div style="margin-top:16px;padding:12px 14px;border:1px dashed var(--line);border-radius:10px;font-size:11.5px;color:var(--ink-soft);">Sold by weight in 250g, 500g and 1kg packs. Perishable goods — all sales final once shipped.</div>
    `;
    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;"><span>Subtotal</span><span>₹${cartTotal()}</span></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;"><span>Delivery / courier${state.customer.state && state.customer.state!==PICKUP_OPTION ? ' ('+state.customer.state+')' : ''}</span><span id="deliveryVal">${deliveryCharge()===null ? 'Select state' : money(deliveryCharge())}</span></div>
      <div style="font-size:11.5px;color:var(--ink-soft);margin-bottom:8px;">Courier orders usually arrive in 2–5 business days.</div>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px;margin-bottom:14px;align-items:baseline;"><span>Total</span><span id="grandTotalVal" class="total-price">₹${cartTotal() + (deliveryCharge()||0)}</span></div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline" style="flex:1;justify-content:center;" onclick="state.checkoutStep='cart';renderDrawer();">Back</button>
        <button class="btn btn-gold" id="payNowBtn" style="flex:2;justify-content:center;" onclick="goToPay()">${icon('grid',15)} Pay Securely</button>
      </div>
      <div style="font-size:11px;color:var(--ink-soft);text-align:center;margin-top:8px;">Opens Razorpay's secure payment window — pay by UPI, card, net banking or wallet.</div>`;
    return;
  }
  if(state.checkoutStep==='done'){
    const o = state.lastOrder;
    const rows = o.items.map(it=>{
      const unitPrice = packPrice(it.price, it.weightG);
      return `
      <tr>
        <td style="padding:5px 0;">${it.name} <span style="color:var(--ink-soft);font-size:10.5px;">(${weightLabel(it.weightG)})</span></td>
        <td style="padding:5px 0;text-align:center;">${it.packs}</td>
        <td style="padding:5px 0;text-align:right;">₹${unitPrice}</td>
        <td style="padding:5px 0;text-align:right;">₹${unitPrice*it.packs}</td>
      </tr>`;
    }).join('');
    body.innerHTML = `
      <div style="text-align:center;padding:20px 10px 6px;">
        <div class="medallion" style="width:56px;height:56px;margin:0 auto;"><div class="inner" style="width:44px;height:44px;color:var(--maroon);">${icon('check',20)}</div></div>
        <div style="font-weight:700;font-size:15px;margin-top:12px;">Payment received!</div>
        <div style="font-size:11.5px;color:var(--ink-soft);margin-top:6px;">Thank you for shopping with us! Your payment has been verified — the shop will start preparing your order.</div>
      </div>
      <div id="billArea" style="background:var(--card);border:1.5px solid var(--gold);border-radius:12px;padding:18px;margin-top:8px;">
        <div style="text-align:center;border-bottom:1px dashed var(--line);padding-bottom:10px;margin-bottom:10px;">
          <img src="assets/logo.png" alt="" style="width:64px;height:64px;border-radius:50%;margin:0 auto 6px;display:block;">
          <div style="font-family:'Cormorant Garamond',serif;font-weight:700;font-size:17px;color:var(--maroon);">${SHOP_NAME_FOR_UPI}</div>
          <div style="font-size:10.5px;color:var(--ink-soft);margin-top:3px;">${document.getElementById('footAddress').textContent} · ${document.getElementById('footPhone').textContent}</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink-soft);margin-bottom:10px;">
          <span>Order Summary #${o.id}</span>
          <span style="background:rgba(46,125,50,0.15);color:#2e7d32;font-weight:700;font-size:9.5px;text-transform:uppercase;letter-spacing:.4px;padding:3px 9px;border-radius:999px;">Paid</span>
        </div>
        <div style="font-size:10.5px;color:var(--ink-soft);margin-bottom:10px;">${o.date}${o.paymentId ? ' · Payment ID: '+o.paymentId : ''}</div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead><tr style="border-bottom:1.5px solid var(--line);color:var(--ink-soft);font-size:10.5px;text-transform:uppercase;letter-spacing:.5px;">
            <th style="text-align:left;padding-bottom:6px;font-weight:600;">Item</th>
            <th style="padding-bottom:6px;font-weight:600;">Qty</th>
            <th style="text-align:right;padding-bottom:6px;font-weight:600;">Rate</th>
            <th style="text-align:right;padding-bottom:6px;font-weight:600;">Amount</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
        ${o.delivery ? `<div style="display:flex;justify-content:space-between;font-size:12px;border-top:1px solid var(--line);margin-top:8px;padding-top:8px;"><span>Delivery / courier${o.delivery.state && o.delivery.state!==PICKUP_OPTION ? ' ('+o.delivery.state+')' : ''}</span><span>${money(o.delivery.charge)}</span></div>` : ''}
        <div style="display:flex;justify-content:space-between;font-weight:700;font-size:14px;border-top:1.5px dashed var(--line);margin-top:10px;padding-top:10px;color:var(--maroon);"><span>Order Total</span><span>₹${o.total}</span></div>
        <div style="font-size:10.5px;color:var(--ink-soft);margin-top:12px;border-top:1px dashed var(--line);padding-top:10px;">
          Billed to: ${o.customer.name} · ${fmtPhone(o.customer.phone)}<br>${o.customer.address}${o.delivery && o.delivery.state && o.delivery.state!==PICKUP_OPTION ? ', '+o.delivery.state : ''}
        </div>
        ${o.whatsapp==='sent' ? `<div style="font-size:11.5px;color:#2e7d32;margin-top:10px;font-weight:600;">${icon('whatsapp',13)} Order confirmation sent to your WhatsApp (${fmtPhone(o.customer.phone)}).</div>` : ''}
      </div>`;
    foot.innerHTML = `
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline" style="flex:1;justify-content:center;" onclick="printBill()">${icon('printer',14)} Print / Save Summary</button>
        <button class="btn btn-gold" style="flex:1;justify-content:center;" onclick="state.checkoutStep='cart';toggleDrawer(false);">Continue Shopping</button>
      </div>`;
    return;
  }
}
function buildWhatsappLink(text){
  const digits = SHOP_WHATSAPP.replace(/[^0-9]/g,'');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
function renderShopLinks(){
  const social = document.getElementById('footSocial');
  if(social) social.innerHTML = `<a href="${SHOP_INSTAGRAM}" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener">${icon('instagram',14)}</a><a href="${buildWhatsappLink('Hi '+SHOP_NAME_FOR_UPI+'! I had a question about your sweets.')}" aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener">${icon('whatsapp',14)}</a>`;
  const enquire = document.getElementById('enquireBtn');
  if(enquire) enquire.href = buildWhatsappLink(`Hi ${SHOP_NAME_FOR_UPI}! I'd like to enquire about a bulk/wedding order.\nOccasion: \nApprox. quantity: `);
  document.querySelectorAll('[data-wa]').forEach(a=>{ a.href = buildWhatsappLink(a.dataset.wa); });
}
function escAttr(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
// Digits with optional +, spaces, dashes or brackets; 10 digits (or up to 13 with a country code). Letters are rejected.
function validPhone(p){ return /^[+\d\s()-]+$/.test(p) && /^\d{10,13}$/.test(p.replace(/\D/g,'')); }
function proceedToCheckout(){
  const profile = loadCustomerProfile();
  if(profile && profile.name && profile.phone){
    state.customer.name = profile.name; state.customer.phone = profile.phone; state.customer.email = profile.email||'';
    state.checkoutStep = 'details';
  } else {
    state.checkoutStep = 'login';
  }
  renderDrawer();
}
function cartLogin(){
  const name = document.getElementById('cartLoginName').value.trim();
  const phone = document.getElementById('cartLoginPhone').value.trim();
  const email = document.getElementById('cartLoginEmail').value.trim();
  if(!name || !validPhone(phone)){ showToast('Please enter your name and a valid phone number'); return; }
  if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ showToast('Please enter a valid email'); return; }
  saveCustomerProfile({name, phone, email});
  state.customer.name = name; state.customer.phone = phone; state.customer.email = email;
  showToast('Welcome, ' + name + '!');
  state.checkoutStep = 'details';
  renderDrawer();
}
function goToPay(){
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const st = document.getElementById('custState').value;
  if(!name || !phone || !address){ showToast('Please fill in your name, phone and address'); return; }
  if(!validPhone(phone)){ showToast('Please enter a valid 10-digit mobile number'); return; }
  if(!st){ showToast('Please choose your state'); return; }
  state.customer = {name, phone, email: state.customer.email||'', address, state: st};
  const existingProfile = loadCustomerProfile();
  saveCustomerProfile({name, phone, email: existingProfile ? existingProfile.email||'' : ''});
  startRazorpayCheckout();
}
function setPayButtonBusy(busy){
  const btn = document.getElementById('payNowBtn');
  if(!btn) return;
  btn.disabled = busy;
  btn.textContent = busy ? 'Preparing payment…' : '';
  if(!busy) btn.innerHTML = `${icon('grid',15)} Pay Securely`;
}
async function startRazorpayCheckout(){
  if(typeof Razorpay === 'undefined'){
    await new Promise(res=>{ const sc=document.createElement('script'); sc.src='https://checkout.razorpay.com/v1/checkout.js'; sc.onload=sc.onerror=res; document.head.appendChild(sc); });
  }
  if(typeof Razorpay === 'undefined'){ showToast('Payment gateway failed to load. Please refresh and try again.'); return; }
  setPayButtonBusy(true);
  const orderRef = 'VSS' + Math.floor(1000 + Math.random()*9000); // shown to the customer AND used as the receipt id in the WhatsApp message
  let orderData;
  try{
    const orderRes = await fetch('/api/create-order', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        items: state.cart.map(l=>({ id:l.id, weightG:l.weightG, packs:l.packs })),
        receipt: orderRef,
        customer: { name: state.customer.name, phone: state.customer.phone, email: state.customer.email||'', address: state.customer.address, state: state.customer.state }
      })
    });
    orderData = await orderRes.json();
    if(!orderRes.ok || !orderData.orderId){
      showToast(orderData.error || 'Could not start payment. Please try again.');
      setPayButtonBusy(false);
      return;
    }
  }catch(err){
    showToast('Could not reach the payment gateway. Please check your connection and try again.');
    setPayButtonBusy(false);
    return;
  }

  const rzp = new Razorpay({
    key: orderData.keyId,
    amount: orderData.amount,
    currency: orderData.currency,
    order_id: orderData.orderId,
    name: SHOP_NAME_FOR_UPI,
    description: 'Order at ' + SHOP_NAME_FOR_UPI,
    prefill: { name: state.customer.name, contact: state.customer.phone },
    theme: { color: '#8a1c2b' },
    handler: function(response){ verifyAndCompleteOrder(response, orderRef, orderData); },
    modal: { ondismiss: function(){ setPayButtonBusy(false); } }
  });
  rzp.on('payment.failed', function(resp){
    showToast('Payment failed: ' + (resp.error && resp.error.description ? resp.error.description : 'please try again'));
    setPayButtonBusy(false);
  });
  rzp.open();
}
async function verifyAndCompleteOrder(response, orderRef, orderData){
  let waStatus = 'off';
  try{
    const verifyRes = await fetch('/api/verify-payment', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature
      })
    });
    const verifyData = await verifyRes.json();
    if(!verifyRes.ok || !verifyData.verified){
      showToast('We could not verify your payment. Please contact us with payment ID: ' + response.razorpay_payment_id);
      setPayButtonBusy(false);
      return;
    }
    waStatus = verifyData.whatsapp || 'off';
  }catch(err){
    showToast('We could not verify your payment. Please contact us with payment ID: ' + response.razorpay_payment_id);
    setPayButtonBusy(false);
    return;
  }
  const id = orderRef;
  const order = {
    id, date: new Date().toLocaleString('en-IN'),
    customer: state.customer,
    items: state.cart.map(l=>({ id:l.id, name:findItem(l.id).en, weightG:l.weightG, packs:l.packs, price:findItem(l.id).price })),
    total: Math.round((orderData.amount||0)/100), // server-priced total incl. delivery
    delivery: { state: state.customer.state, charge: orderData.delivery||0 },
    status: 'paid',
    paymentId: response.razorpay_payment_id,
    whatsapp: waStatus
  };
  saveOrder(order);
  state.lastOrder = order;
  state.cart = [];
  state.checkoutStep = 'done';
  renderCartBadge();
  renderDrawer();
}
// Prints ONLY the bill, as a single A4 page, from a clean hidden frame. (Printing the live page made
// the hidden storefront still take up ~10 blank pages.)
function printBill(){
  const bill = document.getElementById('billArea');
  if(!bill){ window.print(); return; }
  const css = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l=>`<link rel="stylesheet" href="${l.href}">`).join('');
  const f = document.createElement('iframe');
  f.setAttribute('aria-hidden','true');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  f.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>Invoice ${state.lastOrder ? state.lastOrder.id : ''}</title>${css}
    <style>@page{size:A4;margin:12mm;}html,body{margin:0;padding:0;background:#fff!important;background-image:none!important;}
    #billArea{width:100%;max-width:100%;box-sizing:border-box;margin:0;page-break-inside:avoid;break-inside:avoid;}</style></head>
    <body>${bill.outerHTML}</body></html>`;
  f.onload = ()=>{
    setTimeout(()=>{ try{ f.contentWindow.focus(); f.contentWindow.print(); }catch(e){ window.print(); } setTimeout(()=>f.remove(), 2000); }, 400);
  };
  document.body.appendChild(f);
}

/* ---------- ACCOUNT ---------- */
function toggleAcctDrawer(open){
  document.getElementById('acctDrawer').classList.toggle('show',open);
  document.getElementById('acctOverlay').classList.toggle('show',open);
  if(open) renderAcctDrawer();
}
function renderAcctDrawer(){
  const body = document.getElementById('acctBody');
  const foot = document.getElementById('acctFoot');
  const profile = loadCustomerProfile();
  if(!profile || !profile.name || !profile.phone){
    body.innerHTML = `
      <div style="font-size:12.5px;color:var(--ink-soft);margin-bottom:14px;">Save your details once, and we'll fill them in automatically at checkout and show your order history here.</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <span class="fld">Full name <span class="req" aria-hidden="true">*</span></span>
        <input type="text" id="loginName" aria-required="true" placeholder="Full name" autocomplete="name" autocapitalize="words" enterkeyhint="next" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">Mobile number <span class="req" aria-hidden="true">*</span></span>
        <input type="tel" id="loginPhone" aria-required="true" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="Phone number" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
        <span class="fld">Email (optional)</span>
        <input type="email" id="loginEmail" inputmode="email" autocomplete="email" autocapitalize="off" enterkeyhint="done" placeholder="Email (optional)" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
      </div>`;
    foot.innerHTML = `<button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="loginCustomer()">Continue</button>`;
    return;
  }
  const myOrders = loadOrders().filter(o=>o.customer && o.customer.phone===profile.phone);
  body.innerHTML = `
    <div style="padding:14px;background:var(--ivory-deep);border-radius:10px;margin-bottom:16px;">
      <div style="font-weight:700;font-size:14px;">${profile.name}</div>
      <div style="font-size:12px;color:var(--ink-soft);margin-top:2px;">${fmtPhone(profile.phone)}${profile.email?' · '+profile.email:''}</div>
    </div>
    <div style="font-weight:700;font-size:13px;margin-bottom:10px;">My Orders</div>
    ${myOrders.length===0 ? `<div style="font-size:12.5px;color:var(--ink-soft);">No orders yet.</div>` : myOrders.map(o=>`
      <div class="drawer-item" style="align-items:flex-start;">
        <div style="flex:1;">
          <div style="font-weight:700;font-size:13px;">#${o.id}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${o.date} · ₹${o.total}</div>
          <div style="font-size:10.5px;margin-top:3px;color:var(--gold-deep);text-transform:uppercase;letter-spacing:.4px;">${(o.status||'').replace(/_/g,' ')}</div>
        </div>
      </div>`).join('')}
  `;
  foot.innerHTML = `<button class="btn btn-outline" style="width:100%;justify-content:center;" onclick="logoutCustomer()">Log Out</button>`;
}
function loginCustomer(){
  const name = document.getElementById('loginName').value.trim();
  const phone = document.getElementById('loginPhone').value.trim();
  const email = document.getElementById('loginEmail').value.trim();
  if(!name || !validPhone(phone)){ showToast('Please enter your name and a valid phone number'); return; }
  saveCustomerProfile({name, phone, email});
  state.customer.name = name; state.customer.phone = phone; state.customer.email = email;
  showToast('Welcome, ' + name + '!');
  renderAcctDrawer();
}
function logoutCustomer(){
  clearCustomerProfile();
  renderAcctDrawer();
}

/* ---------- QUERY ---------- */
function toggleQueryModal(open){
  document.getElementById('queryDrawer').classList.toggle('show',open);
  document.getElementById('queryOverlay').classList.toggle('show',open);
  if(open) renderQueryDrawer();
}
function renderQueryDrawer(){
  const body = document.getElementById('queryBody');
  const foot = document.getElementById('queryFoot');
  const profile = loadCustomerProfile() || {};
  body.innerHTML = `
    <div style="font-size:12.5px;color:var(--ink-soft);margin-bottom:14px;">Have a question about an order, bulk pricing, or anything else? Send us a query and we'll get back to you by email.</div>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <span class="fld">Your name</span>
        <input type="text" id="queryName" placeholder="Your name" autocomplete="name" autocapitalize="words" value="${profile.name||''}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
      <span class="fld">Mobile number (optional)</span>
        <input type="tel" id="queryPhone" inputmode="tel" autocomplete="tel" placeholder="Phone number (optional)" value="${profile.phone||''}" style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;">
      <span class="fld">Your question <span class="req" aria-hidden="true">*</span></span>
        <textarea id="queryMessage" aria-required="true" rows="5" placeholder="Type your question here..." style="padding:10px 12px;border-radius:9px;border:1.5px solid var(--line);font-size:13px;font-family:inherit;"></textarea>
    </div>
    <div style="margin-top:14px;font-size:11px;color:var(--ink-soft);">This opens your email app, addressed to ${SHOP_QUERY_EMAIL}.</div>
  `;
  foot.innerHTML = `<button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="sendQuery()">${icon('mail',15)} Send Query</button>`;
}
function sendQuery(){
  const name = document.getElementById('queryName').value.trim();
  const phone = document.getElementById('queryPhone').value.trim();
  const message = document.getElementById('queryMessage').value.trim();
  if(!message){ showToast('Please type your question'); return; }
  if(phone && !validPhone(phone)){ showToast('Please enter a valid 10-digit mobile number'); return; }
  const subject = 'Query from ' + (name || 'a customer') + ' - Vannai Sri Santhi Sweets';
  const body = [message, '', 'Name: ' + (name||'-'), 'Phone: ' + (phone||'-')].join('\n');
  window.location.href = `mailto:${SHOP_QUERY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  toggleQueryModal(false);
}

function renderSitePhotos(){
  ['hero','bulk','story'].forEach(key=>{
    const el = document.getElementById(key+'PhotoSlot');
    if(!el) return;
    const html = photoFill(key);
    if(el.dataset.sig === html) return; // same photo: don't re-insert (avoids reload flicker)
    el.dataset.sig = html;
    el.innerHTML = html;
  });
}
let renderedOnce = false;
function renderAll(){
  renderCategories(); renderTrust(); renderProducts(); renderSitePhotos(); renderShopLinks(); renderDrawer();
  // After the first paint, a data refresh must not fade everything in again.
  if(window.vannaiReveal) window.vannaiReveal(renderedOnce);
  renderedOnce = true;
}
loadSharedData();
renderAll();
// Cloud copy (saved from admin) is what every customer should see; it overrides any local copy.
fetch('/api/shop-data').then(r=>r.ok?r.json():null).then(d=>{
  if(!d || !d.shop || !Array.isArray(d.sweets)) return;
  applySharedData(d); renderAll();
}).catch(()=>{});
document.addEventListener("DOMContentLoaded",()=>{try{syncFootLinks();}catch(e){}});
