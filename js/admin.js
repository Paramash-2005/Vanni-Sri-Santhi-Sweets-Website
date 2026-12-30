const STORAGE_KEY = 'vss_shop_data';

const DEFAULT_SWEETS = [
  {id:'halwa', en:'Tirunelveli Halwa', ta:'திருநெல்வேலி அல்வா', price:520, best:true},
  {id:'balcova', en:'Palkova', ta:'பால்கோவா', price:480, best:true},
  {id:'mysorepak', en:'Mysore Pak', ta:'மைசூர்பாகு', price:460, best:true},
  {id:'jangiri', en:'Jangiri', ta:'ஜாங்கிரி', price:420, best:false},
  {id:'laddoo', en:'Laddoo', ta:'லட்டு', price:440, best:false},
  {id:'jilebi', en:'Jilebi', ta:'ஜிலேபி', price:380, best:false},
  {id:'milksweet', en:'Milk Sweet', ta:'பால் இனிப்பு', price:500, best:false},
  {id:'badhusha', en:'Badhusha', ta:'பதுஷா', price:400, best:false},
];
const DEFAULT_SAVOURIES = [
  {id:'mixture', en:'Mixture', ta:'மிக்ஸர்', price:320, best:true},
  {id:'muruku', en:'Muruku', ta:'முறுக்கு', price:340, best:true},
  {id:'spmixture', en:'Special Mixture', ta:'ஸ்பெஷல் மிக்ஸர்', price:360, best:false},
  {id:'pakoda', en:'Pakoda', ta:'பக்கோடா', price:300, best:false},
  {id:'thattai', en:'Thattai', ta:'தட்டை', price:320, best:false},
  {id:'sev', en:'Sev', ta:'சேவ்', price:300, best:false},
  {id:'andhramuruku', en:'Andhra Muruku', ta:'ஆந்திரா முறுக்கு', price:340, best:false},
];
const PHOTO_SLOTS = [
  {key:'hero', label:'Hero Banner'},
  {key:'story', label:'Our Story'},
  {key:'bulk', label:'Bulk / Festival Banner'},
  {key:'cat_sweets', label:'Category: Sweets'},
  {key:'cat_savouries', label:'Category: Savouries'},
  {key:'cat_bulk', label:'Category: Bulk & Festival'},
  {key:'cat_gift', label:'Category: Gift Boxes'},
];

let data = {
  shop:{city:'10/2B, Madurai Bypass Road, Near Chellapandian Statue, Vannarpettai, Tirunelveli-3, Tamil Nadu', phone:'+91 94435 55772', hours:'Open daily · 9:00 AM – 10:30 PM', since:'2004', upi:'balasweetparamash-1@okaxis', nameEn:'Vannai Sri Santhi Sweets & Bakery', whatsapp:'+91 94435 55772', instagram:'https://www.instagram.com/vannai_sri_santhi_sweets'},
  sweets: JSON.parse(JSON.stringify(DEFAULT_SWEETS)),
  savouries: JSON.parse(JSON.stringify(DEFAULT_SAVOURIES)),
  photos:{},
  announcement:{on:false, text:''},
  delivery:{defaultCharge:0, states:{}}
};
const INDIA_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
let tab='sweets';
function loadData(){
  let raw;
  try{ raw = localStorage.getItem(STORAGE_KEY); }catch(e){ raw=null; }
  if(raw){
    try{
      const parsed = JSON.parse(raw);
      data = Object.assign(data, parsed);
      if(!data.photos) data.photos = {};
    }catch(e){}
  }
}
async function saveToServer(){
  const r = await fetch('/api/admin/save-data', {
    method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin',
    body: JSON.stringify(withPhotos(data, true)) // only short cloud URLs go to the server
  });
  if(!r.ok){ let m='Save failed'; try{ m=(await r.json()).error||m; }catch(e){} throw new Error(m); }
}
// Copy of data; urlsOnly=true drops big base64 photos (cloud URLs are tiny)
function withPhotos(d, urlsOnly){
  const photos = {};
  for(const [k,v] of Object.entries(d.photos||{})){
    if(!urlsOnly || (typeof v==='string' && v.startsWith('https://'))) photos[k]=v;
  }
  return Object.assign({}, d, {photos});
}
// Save a local copy that can never throw "storage full": try full, then URLs only, then free old data.
function saveLocalCopy(){
  const attempts = [()=>withPhotos(data,false), ()=>withPhotos(data,true)];
  for(const make of attempts){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(make())); return true; }catch(e){}
  }
  try{ localStorage.removeItem(STORAGE_KEY); localStorage.setItem(STORAGE_KEY, JSON.stringify(withPhotos(data,true))); return true; }catch(e){}
  return false;
}
async function saveAll(){
  if(pendingUploads>0){ showError('A photo is still uploading — wait a moment, then press Save again.'); return; }
  data.shop.city = document.getElementById('fCity').value || data.shop.city;
  data.shop.phone = document.getElementById('fPhone').value || data.shop.phone;
  data.shop.hours = document.getElementById('fHours').value || data.shop.hours;
  data.shop.since = document.getElementById('fSince').value || data.shop.since;
  data.shop.upi = document.getElementById('fUpi').value || data.shop.upi;
  data.shop.whatsapp = document.getElementById('fWhatsapp').value || data.shop.whatsapp;
  data.shop.instagram = document.getElementById('fInstagram').value || data.shop.instagram;
  {
    const del = {defaultCharge: Math.max(0, Math.round(Number(document.getElementById('fDeliveryDefault').value)||0)), states:{}};
    document.querySelectorAll('#deliveryGrid input[data-state]').forEach(i=>{ if(i.value.trim()!=='' && Number.isFinite(Number(i.value))) del.states[i.dataset.state] = Math.max(0, Math.round(Number(i.value))); });
    data.delivery = del;
  }
  data.announcement = {on: document.getElementById('fAnnounceOn').checked, text: document.getElementById('fAnnounceText').value.trim().slice(0,200)};
  let serverOk = true, serverErr = '';
  try{ await saveToServer(); }catch(e){ serverOk = false; serverErr = e.message; }
  // Local copy: photos that live in cloud storage are just short URLs, so this stays small.
  const localOk = saveLocalCopy();
  if(serverOk) showToast('Saved! All customers will see your changes within a minute.');
  else if(localOk) showToast('Saved on this browser only — cloud save failed: ' + serverErr);
  else showToast('Save failed: ' + serverErr);
  updateStorageMeter();
}
function showToast(msg){
  const host=document.getElementById('toastHost');
  host.innerHTML = `<div class="toast">${msg}</div>`;
  setTimeout(()=>{ host.innerHTML=''; }, 2600);
}

function fillShopForm(){
  document.getElementById('fCity').value = data.shop.city;
  document.getElementById('fPhone').value = data.shop.phone;
  document.getElementById('fHours').value = data.shop.hours;
  document.getElementById('fSince').value = data.shop.since;
  document.getElementById('fUpi').value = data.shop.upi || '';
  document.getElementById('fWhatsapp').value = data.shop.whatsapp || '';
  document.getElementById('fInstagram').value = data.shop.instagram || '';
  const an = data.announcement || {};
  document.getElementById('fAnnounceText').value = an.text || '';
  document.getElementById('fAnnounceOn').checked = !!an.on;
  const dl = data.delivery || {defaultCharge:0, states:{}};
  document.getElementById('fDeliveryDefault').value = dl.defaultCharge || 0;
  document.getElementById('deliveryGrid').innerHTML = INDIA_STATES.map(s=>`<label><span>${s}</span><input type="number" min="0" max="10000" step="1" data-state="${s}" placeholder="default" value="${dl.states && dl.states[s]!==undefined ? dl.states[s] : ''}"></label>`).join('');
}
function renderPhotoGrid(){
  document.getElementById('photoGrid').innerHTML = PHOTO_SLOTS.map(p=>`
    <div class="photo-item">
      <label class="thumb-upload">
        ${data.photos[p.key]?`<img src="${escH(data.photos[p.key])}" alt="">`:'📷'}
        <input type="file" accept="image/*" onchange="handlePhoto(event,'${p.key}')">
      </label>
      <div class="lbl">${p.label}${data.photos[p.key]?` · <button type="button" class="edit-mini" onclick="editExisting('${p.key}')">Edit</button>`:''}</div>
    </div>`).join('');
  renderLogo();
}
/* ---- Photo storage: compress before saving so localStorage (~5MB) never fills up ---- */
const PHOTO_MAX_DIM = 1400;         // longest side in px (sharp on phones and desktops)
const PHOTO_MAX_BYTES = 300 * 1024; // stored size per photo after compression
const STORAGE_LIMIT = 5 * 1024 * 1024; // typical browser localStorage quota (~5MB)

function compressImage(file){
  return new Promise((resolve,reject)=>{
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = ()=>{
      let dim = Math.min(PHOTO_MAX_DIM, Math.max(img.width, img.height));
      let out;
      // Shrink quality, then size, until the photo is small — works for any input size
      for(let tries=0; tries<6; tries++){
        const scale = dim / Math.max(img.width, img.height);
        const w = Math.max(1,Math.round(img.width*scale)), h = Math.max(1,Math.round(img.height*scale));
        const c = document.createElement('canvas'); c.width=w; c.height=h;
        const ctx = c.getContext('2d');
        ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h); // avoid black background on transparent PNGs
        ctx.drawImage(img,0,0,w,h);
        let q = 0.8; out = c.toDataURL('image/jpeg', q);
        while(out.length*0.75 > PHOTO_MAX_BYTES && q > 0.45){ q -= 0.1; out = c.toDataURL('image/jpeg', q); }
        if(out.length*0.75 <= PHOTO_MAX_BYTES) break;
        dim = Math.round(dim*0.8);
      }
      URL.revokeObjectURL(url);
      resolve(out);
    };
    img.onerror = ()=>{ URL.revokeObjectURL(url); reject(new Error('bad image')); };
    img.src = url;
  });
}
function storageUsedBytes(){
  let total = 0;
  try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); total += (k.length + (localStorage.getItem(k)||'').length) * 2; } }catch(e){}
  return total;
}
function updateStorageMeter(){
  const el = document.getElementById('storageMeter'); if(!el) return;
  el.textContent = ''; // no photo storage limit
}
let pendingUploads = 0;
const sessionPhotos = {}; // photos uploaded in this session; never lost to a late cloud load
function showError(msg){
  const host=document.getElementById('toastHost');
  host.innerHTML = `<div class="toast" style="background:#b00020;color:#fff;">${msg}</div>`;
  setTimeout(()=>{ host.innerHTML=''; }, 12000);
}
function handlePhoto(e,key){
  const file=e.target.files[0]; e.target.value=''; if(!file) return;
  edOpenFile(file,key); // every new photo goes through the editor first
}
async function uploadPhoto(file,key){
  let dataUrl;
  try{ dataUrl = await compressImage(file); }
  catch(err){ showToast('Could not read that image (iPhone HEIC files are not supported — use JPG, PNG or WebP).'); return; }
  showToast('Uploading photo…');
  pendingUploads++;
  try{
    const r = await fetch('/api/admin/upload-photo', {
      method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin',
      body: JSON.stringify({key, dataUrl})
    });
    const j = await r.json();
    if(!r.ok) throw new Error(j.error || 'Upload failed');
    if(key==='logo' && data.photos.logo && data.photos.logo!==j.url) data.photos.logo_prev = data.photos.logo; // one level of undo
    data.photos[key] = j.url; // public URL in cloud storage (tiny; no browser storage used)
    sessionPhotos[key] = j.url;
    showToast('Photo uploaded. Press "Save All Changes" to publish.');
  }catch(err){
    // A local-only photo is dropped on save, so don't pretend it worked.
    showError('Photo NOT saved — upload failed: ' + err.message + '. Please try again.');
  }finally{ pendingUploads--; }
  renderPhotoGrid(); renderItems(); updateStorageMeter();
}
function setTab(t){ tab=t; document.getElementById('tabSweets').classList.toggle('active',t==='sweets'); document.getElementById('tabSavouries').classList.toggle('active',t==='savouries'); renderItems(); }
function currentList(){ return tab==='sweets'?data.sweets:data.savouries; }
function itemThumb(id){
  if(data.photos[id]) return `<img src="${escH(data.photos[id])}" alt="">`;
  return '📷';
}
function renderItems(){
  const list = currentList();
  document.getElementById('itemsList').innerHTML = list.map((it,idx)=>`
    <div class="item-row">
      <div class="thumb-cell">
        <label class="thumb-upload">
          ${itemThumb(it.id)}
          <input type="file" accept="image/*" onchange="handlePhoto(event,'${it.id}')">
        </label>
        ${data.photos[it.id]?`<button type="button" class="edit-mini" onclick="editExisting('${it.id}')">Edit</button>`:''}
      </div>
      <input type="text" value="${escH(it.en)}" placeholder="Name (English)" oninput="updateItem(${idx},'en',this.value)">
      <input type="text" value="${escH(it.ta)}" placeholder="Name (Tamil)" oninput="updateItem(${idx},'ta',this.value)">
      <input type="number" value="${it.price}" placeholder="₹/kg" oninput="updateItem(${idx},'price',this.value)">
      <label class="best-toggle"><input type="checkbox" ${it.best?'checked':''} onchange="updateItem(${idx},'best',this.checked)"> Best</label>
      <label class="soldout-toggle"><input type="checkbox" ${it.soldOut?'checked':''} onchange="updateItem(${idx},'soldOut',this.checked)"> Sold out</label>
      <button class="del-btn" onclick="deleteItem(${idx})" title="Remove">✕</button>
    </div>`).join('');
}
function updateItem(idx,field,value){
  const list = currentList();
  if(field==='price') value = Number(value)||0;
  list[idx][field]=value;
}
function deleteItem(idx){
  currentList().splice(idx,1);
  renderItems();
}
function addItem(){
  const list = currentList();
  const newId = (tab==='sweets'?'sweet_':'savoury_') + Date.now();
  list.push({id:newId, en:'New Item', ta:'', price:0, best:false});
  renderItems();
}

/* ---- Photo editor: crop shape, drag-to-position, zoom, rotate, brightness, contrast ---- */
const ED = {img:null, url:null, key:'', aspect:'1.5', zoom:1, rot:0, ox:0, oy:0, drag:null};
const ED_PREVIEW_W = 360;
/* How each photo is actually shown on the website (measured from the live layout).
   aspect = desktop width/height of the frame, phone = the near-square crop phones show. */
const ED_FRAMES = {
  logo:  {aspect:1,    shape:'circle', phone:1,    name:'Logo (shown as a circle)'},
  hero:  {aspect:1.5,  shape:'arch',   phone:1,    name:'Hero banner (arch)'},
  story: {aspect:1.6,  shape:'arch',   phone:1,    name:'Our Story (arch)'},
  bulk:  {aspect:2,    shape:'arch',   phone:1,    name:'Bulk banner (arch)'},
  cat:   {aspect:1.9,  shape:'rect',   phone:1.05, name:'Category tile'},
  prod:  {aspect:1.55, shape:'rect',   phone:0.9,  name:'Product photo'}
};
function edFrame(key){
  if(ED_FRAMES[key] && key!=='cat' && key!=='prod') return ED_FRAMES[key];
  return String(key).indexOf('cat_')===0 ? ED_FRAMES.cat : ED_FRAMES.prod;
}
function edShapePath(ctx,W,H,shape){
  if(shape==='circle'){ ctx.moveTo(W/2+Math.min(W,H)/2,H/2); ctx.arc(W/2,H/2,Math.min(W,H)/2,0,Math.PI*2); return; }
  if(shape==='arch'){ // same curve as the website's .arch frame: 50% / 26% top corners, small bottom corners
    const r=5;
    ctx.moveTo(0,0.26*H); ctx.ellipse(W/2,0.26*H,W/2,0.26*H,0,Math.PI,Math.PI*2);
    ctx.lineTo(W,H-r); ctx.arcTo(W,H,W-r,H,r); ctx.lineTo(r,H); ctx.arcTo(0,H,0,H-r,r); ctx.closePath(); return;
  }
  const c=12; // product / category cards: rounded top corners
  ctx.moveTo(0,H); ctx.lineTo(0,c); ctx.arcTo(0,0,c,0,c); ctx.lineTo(W-c,0); ctx.arcTo(W,0,W,c,c); ctx.lineTo(W,H); ctx.closePath();
}
function edOverlay(ctx,W,H){
  const g = document.getElementById('edGuide');
  if(ED.aspect!=='site' || (g && !g.checked)) return;
  const f = edFrame(ED.key);
  ctx.save();
  ctx.beginPath(); ctx.rect(0,0,W,H); edShapePath(ctx,W,H,f.shape);
  ctx.fillStyle='rgba(30,8,14,.58)'; ctx.fill('evenodd'); // shaded = cut off on the website
  ctx.beginPath(); edShapePath(ctx,W,H,f.shape);
  ctx.strokeStyle='#D4AF37'; ctx.lineWidth=2; ctx.stroke();
  const pw=Math.min(W,H*f.phone), ph=pw/f.phone; // area phones show (centred)
  if(pw<W-2 || ph<H-2){
    ctx.setLineDash([6,4]); ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=1.5;
    ctx.strokeRect((W-pw)/2,(H-ph)/2,pw,ph);
  }
  ctx.restore();
}
function edDefaultAspect(key){ return 'site'; }
function edOpenFile(file,key){
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = ()=>{ edStart(img,key,url); };
  img.onerror = ()=>{ URL.revokeObjectURL(url); showToast('Could not read that image (iPhone HEIC files are not supported — use JPG, PNG or WebP).'); };
  img.src = url;
}
function editExisting(key){
  const src = key==='logo' ? (data.photos.logo || 'assets/logo.png') : data.photos[key];
  if(!src){ showToast('Add a photo first, then you can edit it.'); return; }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = ()=>edStart(img,key,null);
  img.onerror = ()=>showError('Could not open that photo for editing. Please upload the photo again instead.');
  img.src = src;
}
function edStart(img,key,url){
  ED.img = img; ED.url = url; ED.key = key;
  edReset();
  document.getElementById('edModal').hidden = false;
  document.getElementById('edAspect').focus();
}
function edReset(){
  ED.rot = 0; ED.ox = 0; ED.oy = 0; ED.zoom = 1; ED.aspect = edDefaultAspect(ED.key);
  document.getElementById('edZoom').value = 1;
  document.getElementById('edBright').value = 0;
  document.getElementById('edContrast').value = 0;
  document.getElementById('edAspect').value = ED.aspect;
  edRender();
}
function edClose(){
  document.getElementById('edModal').hidden = true;
  if(ED.url) URL.revokeObjectURL(ED.url);
  ED.img = null; ED.url = null; ED.drag = null;
}
function edDims(){
  const odd = ED.rot % 2 === 1;
  return {iw: odd ? ED.img.height : ED.img.width, ih: odd ? ED.img.width : ED.img.height};
}
function edAspectValue(){
  if(ED.aspect === 'site') return edFrame(ED.key).aspect;
  if(ED.aspect === 'orig'){ const d = edDims(); return d.iw / d.ih; }
  return parseFloat(ED.aspect) || 1;
}
function edClamp(W,H){
  const {iw,ih} = edDims();
  const base = Math.max(W/iw, H/ih) * ED.zoom;
  const mx = Math.max(0, (iw*base - W)/2) / W, my = Math.max(0, (ih*base - H)/2) / H;
  ED.ox = Math.min(mx, Math.max(-mx, ED.ox));
  ED.oy = Math.min(my, Math.max(-my, ED.oy));
  return base;
}
function edDraw(ctx,W,H){
  const base = edClamp(W,H);
  ctx.save();
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,W,H);
  ctx.translate(W/2 + ED.ox*W, H/2 + ED.oy*H);
  ctx.rotate(ED.rot * Math.PI/2);
  ctx.scale(base, base);
  ctx.drawImage(ED.img, -ED.img.width/2, -ED.img.height/2);
  ctx.restore();
  edAdjust(ctx,W,H);
}
function edAdjust(ctx,W,H){
  const b = Number(document.getElementById('edBright').value) * 2.55;
  const c = Number(document.getElementById('edContrast').value) * 2.55;
  if(!b && !c) return;
  const f = (259*(c+255)) / (255*(259-c));
  const im = ctx.getImageData(0,0,W,H), d = im.data;
  for(let i=0;i<d.length;i+=4){
    for(let k=0;k<3;k++){
      const v = f*(d[i+k]-128) + 128 + b;
      d[i+k] = v<0 ? 0 : v>255 ? 255 : v;
    }
  }
  ctx.putImageData(im,0,0);
}
function edRender(){
  if(!ED.img) return;
  const a = edAspectValue();
  const W = a>=1 ? ED_PREVIEW_W : Math.round(ED_PREVIEW_W*a);
  const H = a>=1 ? Math.round(ED_PREVIEW_W/a) : ED_PREVIEW_W;
  const cv = document.getElementById('edCanvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  edDraw(ctx, W, H);
  edOverlay(ctx, W, H); // preview only; the saved photo never includes the guide
  const lbl = document.getElementById('edFrameName');
  if(lbl) lbl.textContent = ED.aspect==='site' ? edFrame(ED.key).name : 'Free shape';
}
function edChange(){ ED.zoom = Number(document.getElementById('edZoom').value) || 1; edRender(); }
function edSetAspect(v){ ED.aspect = v; ED.ox = 0; ED.oy = 0; edRender(); }
function edRotate(d){ ED.rot = (ED.rot + d + 4) % 4; ED.ox = 0; ED.oy = 0; edRender(); }
function edApply(){
  if(!ED.img) return;
  const key = ED.key;
  const a = edAspectValue();
  const max = key==='logo' ? 800 : 1400;
  const W = a>=1 ? max : Math.round(max*a);
  const H = a>=1 ? Math.round(max/a) : max;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  try{
    edDraw(cv.getContext('2d'), W, H);
    cv.toBlob(blob=>{
      if(!blob){ showError('Could not create the edited photo.'); return; }
      edClose();
      uploadPhoto(new File([blob], 'edited.jpg', {type:'image/jpeg'}), key);
    }, 'image/jpeg', 0.92);
  }catch(err){
    showError('Could not export the edited photo: ' + err.message);
  }
}
(function(){
  const cv = document.getElementById('edCanvas');
  cv.addEventListener('pointerdown', e=>{ if(!ED.img) return; cv.setPointerCapture(e.pointerId); ED.drag = {x:e.clientX, y:e.clientY, ox:ED.ox, oy:ED.oy}; cv.style.cursor='grabbing'; });
  cv.addEventListener('pointermove', e=>{
    if(!ED.drag || !ED.img) return;
    const r = cv.getBoundingClientRect();
    ED.ox = ED.drag.ox + (e.clientX - ED.drag.x) / r.width;
    ED.oy = ED.drag.oy + (e.clientY - ED.drag.y) / r.height;
    edRender();
  });
  const end = ()=>{ ED.drag = null; cv.style.cursor='grab'; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !document.getElementById('edModal').hidden) edClose(); });
})();

/* ---- Logo ---- */
function renderLogo(){
  const cur = data.photos.logo;
  const img = document.getElementById('logoPreview'); if(img) img.src = cur || 'assets/logo.png';
  const btn = document.getElementById('logoRestoreBtn'); if(btn) btn.hidden = !data.photos.logo_prev;
}
function restoreLogo(){
  const prev = data.photos.logo_prev; if(!prev) return;
  data.photos.logo_prev = data.photos.logo || '';
  data.photos.logo = prev;
  if(!data.photos.logo_prev) delete data.photos.logo_prev;
  sessionPhotos.logo = prev;
  renderLogo();
  showToast('Previous logo restored. Press "Save All Changes" to publish.');
}


loadData();
fillShopForm();
renderPhotoGrid();
renderItems();
updateStorageMeter();
// Prefer the cloud copy (what customers see) over this browser's copy
fetch('/api/shop-data?fresh=1',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{
  if(!d || !d.shop || !Array.isArray(d.sweets)) return;
  data = Object.assign(data, d); if(!data.photos) data.photos = {};
  Object.assign(data.photos, sessionPhotos);
  fillShopForm(); renderPhotoGrid(); renderItems(); updateStorageMeter();
}).catch(()=>{});

/* ---- Orders + customers (server-side, admin only) ---- */
let paidData = {orders:[], customers:[], stats:{}};
const TRASH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
const SEEN_KEY = 'vss_admin_last_seen';
function escH(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function fmtPhone(p){ let d=String(p||'').replace(/\D/g,''); if(d.length===11&&d[0]==='0') d=d.slice(1); if(d.length===10) d='91'+d; return d.length===12&&d.startsWith('91') ? '+91 '+d.slice(2,7)+' '+d.slice(7) : (d ? '+'+d : ''); }
function inr(n){ return '₹' + Number(n||0).toLocaleString('en-IN'); }
function istDay(d){ return new Date(d).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}); } // YYYY-MM-DD in shop time
function fmtDate(d){ return new Date(d).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}); }
function lastSeen(){ try{ return localStorage.getItem(SEEN_KEY) || ''; }catch(e){ return ''; } }
function markSeen(){ const o = (paidData.orders||[])[0]; if(!o) return; try{ localStorage.setItem(SEEN_KEY, o.date); }catch(e){} }

/* ---- New-order alerts: sound + browser notification + on-page banner, checked every 60s while this page is open ---- */
let knownOrderIds = null, titleTimer = null;
const BASE_TITLE = document.title;
function beep(){
  try{
    const C = window.AudioContext || window.webkitAudioContext; if(!C) return;
    const ctx = new C(); [880, 1175, 880].forEach((f,i)=>{
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      const t = ctx.currentTime + i*0.22; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.25,t+0.03); g.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
      o.start(t); o.stop(t+0.21);
    });
  }catch(e){}
}
function notifyNewOrders(list){
  if(!list.length) return;
  const first = list[0], text = list.length===1 ? ('New order ' + first.id + ' · ' + inr(first.total) + ' · ' + (first.name||'Customer')) : (list.length + ' new orders just placed');
  beep();
  let bar = document.getElementById('newOrderBar');
  if(!bar){ bar = document.createElement('div'); bar.id = 'newOrderBar'; bar.setAttribute('role','alert');
    bar.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9999;background:#4A0E1E;color:#fff;padding:12px 18px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.3);font-weight:600;max-width:92vw;cursor:pointer';
    bar.onclick = ()=>{ bar.remove(); location.hash = '#orders'; }; document.body.appendChild(bar); }
  bar.textContent = '🛎 ' + text + ' (tap to view)';
  try{ if('Notification' in window && Notification.permission==='granted') new Notification('Vannai Sri Santhi — New order', {body:text, icon:'assets/apple-touch-icon.png', tag:'vss-new-order'}); }catch(e){}
  if(document.visibilityState!=='visible' && !titleTimer){ let on = false;
    titleTimer = setInterval(()=>{ document.title = (on = !on) ? '🛎 New order!' : BASE_TITLE; }, 1000);
    document.addEventListener('visibilitychange', function clr(){ if(document.visibilityState==='visible'){ clearInterval(titleTimer); titleTimer = null; document.title = BASE_TITLE; document.removeEventListener('visibilitychange', clr); } });
  }
}
function enableAlerts(){
  beep(); // a click is needed before browsers allow sound
  const b = document.getElementById('alertsBtn');
  if(!('Notification' in window)){ if(b) b.textContent = 'Sound alerts on'; return; }
  Notification.requestPermission().then(p=>{ if(b) b.textContent = p==='granted' ? 'Alerts on ✓' : 'Sound alerts on (popups blocked)'; });
}
setInterval(()=>{ if(!ordersLoading) loadPaidOrders(); }, 60000);

let ordersLoading = false;
async function loadPaidOrders(){
  if(ordersLoading) return;
  ordersLoading = true;
  const btn = document.getElementById('refreshBtn'); if(btn){ btn.disabled = true; btn.textContent = 'Refreshing…'; }
  try{
    const r = await fetch('/api/admin/orders', {credentials:'same-origin', cache:'no-store'});
    const j = await r.json().catch(()=>({}));
    if(!r.ok) throw new Error(j.error || 'Could not load orders');
    const keepSeen = paidData.seen !== undefined ? paidData.seen : lastSeen(); // "new" = arrived since the admin last looked
    const prevIds = knownOrderIds; // null on the first load, so old orders never trigger an alert
    knownOrderIds = new Set((j.orders||[]).map(o=>o.razorpayOrderId));
    if(prevIds) notifyNewOrders((j.orders||[]).filter(o=>!prevIds.has(o.razorpayOrderId)));
    paidData = j; paidData.seen = keepSeen;
    renderPaidOrders(); renderCustomers();
    document.getElementById('updatedAt').textContent = 'Updated ' + new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
    if(document.visibilityState==='visible') setTimeout(markSeen, 4000);
  }catch(e){
    document.getElementById('paidSummary').innerHTML = '<span style="color:#a33;font-weight:600;">Could not load orders: ' + escH(e.message) + '</span> — press Refresh to try again.';
  }finally{
    ordersLoading = false;
    if(btn){ btn.disabled = false; btn.textContent = 'Refresh'; }
  }
}
function statTile(label, value, sub, tone){ return `<div class="stat ${tone||''}"><div class="stat-v">${value}</div><div class="stat-l">${label}</div>${sub?`<div class="stat-s">${sub}</div>`:''}</div>`; }
function renderStats(){
  const orders = paidData.orders || [], st = paidData.stats || {};
  const today = istDay(new Date());
  const t = orders.filter(o=>istDay(o.date)===today);
  const avg = orders.length ? Math.round((st.revenue||0)/orders.length) : 0;
  document.getElementById('statGrid').innerHTML =
    statTile('Orders today', t.length, inr(t.reduce((s,o)=>s+o.total,0)) + ' collected') +
    statTile('Total paid orders', orders.length, 'Avg ' + inr(avg) + ' per order') +
    statTile('Total revenue', inr(st.revenue), 'Includes delivery charges') +
    statTile('Customers', st.customers||0, (st.repeatCustomers||0) + ' returning') +
    statTile('Abandoned checkouts', st.abandoned||0, 'Started but not paid', 'muted') +
    (st.noWhatsapp ? statTile('No WhatsApp confirmation', st.noWhatsapp, 'Customer may need a call', 'warn') : '');
  document.getElementById('paidWarn').innerHTML = paidData.truncated
    ? '<div class="warn-box"><b>Older orders not shown.</b> Only the newest 1,200 payment attempts are loaded. Older paid orders are still safe in your Razorpay dashboard.</div>' : '';
}
function filteredOrders(){
  const q = (document.getElementById('orderSearch').value||'').trim().toLowerCase();
  const range = document.getElementById('orderRange').value;
  const today = istDay(new Date());
  const cutoff = range==='7' || range==='30' ? Date.now() - Number(range)*86400000 : 0;
  return (paidData.orders||[]).filter(o=>{
    if(range==='today' && istDay(o.date)!==today) return false;
    if(cutoff && new Date(o.date).getTime() < cutoff) return false;
    if(!q) return true;
    return [o.id,o.name,o.phone,o.email,o.address,o.state,o.items].join(' ').toLowerCase().includes(q);
  });
}
function renderPaidOrders(){
  renderStats();
  const all = paidData.orders || [], list = filteredOrders();
  const seen = paidData.seen || '';
  const fresh = seen ? all.filter(o=>o.date > seen).length : 0;
  const pill = document.getElementById('newPill');
  pill.hidden = !fresh; pill.textContent = fresh + ' new';
  document.getElementById('paidSummary').textContent = list.length===all.length
    ? all.length + ' paid order' + (all.length===1?'':'s')
    : 'Showing ' + list.length + ' of ' + all.length + ' paid orders';
  document.getElementById('paidOrdersList').innerHTML = list.length ? list.map(o=>{
    const isNew = seen && o.date > seen;
    return `
    <div class="order-card${isNew?' is-new':''}">
      <div class="order-top">
        <span class="order-id">#${escH(o.id)}</span>
        <span class="order-status paid">Paid</span>
        ${isNew?'<span class="order-status new">New</span>':''}
        <span class="order-when">${escH(fmtDate(o.date))}</span>
        <span class="order-total">${inr(o.total)}</span>
      </div>
      <div class="order-grid">
        <div><div class="k">Customer</div><div class="v"><b>${escH(o.name)||'—'}</b></div><div class="v">${escH(fmtPhone(o.phone))||'—'}${o.email?' · '+escH(o.email):''}</div></div>
        <div><div class="k">Delivery address</div><div class="v">${escH(o.address)||'—'}</div><div class="v">${escH(o.state)}</div></div>
        <div><div class="k">Items</div><div class="v">${escH(o.items)||'—'}</div><div class="v">Delivery: ${o.delivery>0?inr(o.delivery):'Free / pickup'}</div></div>
      </div>
      <div class="order-foot">
        <span class="chip ${o.whatsapp?'ok':'bad'}" title="WhatsApp order confirmation to the customer">${o.whatsapp?'✓ WhatsApp sent':'✕ WhatsApp not sent'}</span>
        <span class="chip ${o.invoice?'ok':'off'}" title="PDF invoice sent on WhatsApp">${o.invoice?'✓ Invoice sent':'Invoice pending'}</span>
        <span class="order-actions">
          <button type="button" class="print-order" onclick="printOrderBill('${escH(o.razorpayOrderId)}')">Print bill</button>
          <button type="button" class="trash-btn" title="Remove from list" aria-label="Remove order ${escH(o.id)}" onclick="removeOrder('${escH(o.razorpayOrderId)}','${escH(o.id)}')">${TRASH_SVG}</button>
        </span>
      </div>
    </div>`;}).join('') : '<div class="empty-note">' + (all.length ? 'No orders match your search.' : 'No paid orders yet — they appear here the moment a customer pays.') + '</div>';
}
function filteredCustomers(){
  const q = (document.getElementById('custSearch').value||'').trim().toLowerCase();
  return (paidData.customers||[]).filter(c=>!q || [c.name,c.phone,fmtPhone(c.phone),c.email,c.state,c.address].join(' ').toLowerCase().includes(q));
}
function renderCustomers(){
  const all = paidData.customers || [], list = filteredCustomers();
  document.getElementById('customerList').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Customer</th><th>Phone</th><th>State</th><th class="num">Orders</th><th class="num">Spent</th><th>Last order</th><th></th></tr></thead><tbody>` +
    list.map(c=>{ const i = all.indexOf(c); return `<tr><td><b>${escH(c.name)||'—'}</b>${c.email?`<div class="sub">${escH(c.email)}</div>`:''}</td><td>${escH(fmtPhone(c.phone))||'—'}</td><td>${escH(c.state)||'—'}</td><td class="num">${c.orders}${c.orders>1?' <span class="chip ok">returning</span>':''}</td><td class="num">${inr(c.spent)}</td><td>${escH(fmtDate(c.lastOrder))}</td><td><button type="button" class="trash-btn" title="Remove customer" aria-label="Remove customer ${escH(c.name)}" onclick="removeCustomer(${i})">${TRASH_SVG}</button></td></tr>`; }).join('') +
    '</tbody></table></div><div class="hint">' + list.length + ' customer' + (list.length===1?'':'s') + ' · ' + inr(list.reduce((s,c)=>s+c.spent,0)) + ' total spent</div>'
    : '<div class="empty-note">' + (all.length ? 'No customers match your search.' : 'No customers yet.') + '</div>';
}
// Remove = hide from this list (the payment record stays in Razorpay for accounts/refunds).
async function hideOrders(ids){
  const r = await fetch('/api/admin/hide-orders', {method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body: JSON.stringify({orderIds: ids})});
  const j = await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(j.error || 'Remove failed');
  return j.hidden || 0;
}
async function removeOrder(rzpId, label){
  if(!confirm('Remove order #' + label + ' from this list?\n\nThe payment record stays in your Razorpay dashboard.')) return;
  try{ await hideOrders([rzpId]); showToast('Order removed from the list.'); }catch(e){ showToast('Could not remove: ' + e.message); }
  loadPaidOrders();
}
async function removeCustomer(i){
  const c = paidData.customers[i]; if(!c) return;
  if(!confirm('Remove ' + (c.name || 'this customer') + ' and their ' + c.orders + ' order(s) from this list?\n\nThe payment records stay in your Razorpay dashboard.')) return;
  const ids = c.razorpayOrderIds.slice();
  try{
    let done = 0;
    for(let k=0;k<ids.length;k+=50) done += await hideOrders(ids.slice(k,k+50)); // endpoint accepts 50 at a time
    showToast('Customer removed (' + done + ' order' + (done===1?'':'s') + ').');
  }catch(e){ showToast('Could not remove: ' + e.message); }
  loadPaidOrders();
}
function printOrderBill(rzpId){
  const o = (paidData.orders||[]).find(x=>x.razorpayOrderId===rzpId); if(!o) return;
  const sub = Math.max(0, o.total - (o.delivery||0));
  document.getElementById('billPrintArea').innerHTML = `
    <div style="text-align:center;border-bottom:1px dashed #ccc;padding-bottom:10px;margin-bottom:10px;">
      <div style="font-family:'Cormorant Garamond',serif;font-weight:700;font-size:19px;color:var(--maroon);">${escH(data.shop.nameEn)}</div>
      <div style="font-size:11px;color:#7A5A3A;margin-top:3px;">${escH(data.shop.city)} · ${escH(data.shop.phone)}</div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#7A5A3A;margin-bottom:6px;">
      <span>Bill / Order #${escH(o.id)}</span>
      <span style="background:rgba(74,14,30,0.12);color:var(--maroon);font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.4px;padding:3px 9px;border-radius:999px;">Paid</span>
    </div>
    <div style="font-size:11px;color:#7A5A3A;margin-bottom:12px;">${escH(fmtDate(o.date))}</div>
    <div style="font-size:13px;line-height:1.6;margin-bottom:10px;"><b>Items:</b> ${escH(o.items)}</div>
    <div style="display:flex;justify-content:space-between;font-size:13px;border-top:1.5px dashed #ccc;padding-top:8px;"><span>Items subtotal</span><span>${inr(sub)}</span></div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-top:4px;"><span>Delivery${o.state?' ('+escH(o.state)+')':''}</span><span>${o.delivery>0?inr(o.delivery):'Free'}</span></div>
    <div style="display:flex;justify-content:space-between;font-weight:700;font-size:15px;border-top:1.5px dashed #ccc;margin-top:8px;padding-top:10px;color:var(--maroon);"><span>Total Paid</span><span>${inr(o.total)}</span></div>
    <div style="font-size:11px;color:#7A5A3A;margin-top:12px;border-top:1px dashed #ccc;padding-top:10px;">
      Billed to: ${escH(o.name)} · ${escH(fmtPhone(o.phone))}<br>${escH(o.address)}${o.state?', '+escH(o.state):''}
    </div>`;
  window.print();
}
// Spreadsheet-safe CSV: cells starting with = + - @ are prefixed so they cannot run as formulas.
function csvCell(v){ let s = String(v==null?'':v).replace(/[\r\n]+/g,' '); if(/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g,'""') + '"'; }
function saveCsv(rows, name){
  const blob = new Blob(['﻿' + rows.map(r=>r.map(csvCell).join(',')).join('\r\n')], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}
function downloadOrdersCsv(){ // exports what the filters currently show
  saveCsv([['Order ID','Date','Name','Phone','Email','Address','State','Items','Delivery (INR)','Total (INR)','WhatsApp sent','Invoice sent']]
    .concat(filteredOrders().map(o=>[o.id, fmtDate(o.date), o.name, fmtPhone(o.phone), o.email, o.address, o.state, o.items, o.delivery, o.total, o.whatsapp?'Yes':'No', o.invoice?'Yes':'No'])), 'vannai-orders.csv');
}
function downloadCustomersCsv(){
  saveCsv([['Name','Phone','Email','State','Latest address','Orders','Total spent (INR)','First order','Last order']]
    .concat(filteredCustomers().map(c=>[c.name, fmtPhone(c.phone), c.email, c.state, c.address, c.orders, c.spent, fmtDate(c.firstOrder), fmtDate(c.lastOrder)])), 'vannai-customers.csv');
}
loadPaidOrders();
setInterval(()=>{ if(document.visibilityState==='visible') loadPaidOrders(); }, 60000); // keep the list live
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') loadPaidOrders(); });
