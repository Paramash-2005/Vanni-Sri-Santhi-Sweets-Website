// lib/states.js
// All 28 states + 8 union territories of India, and the delivery-charge rules used by the server.
// Charges are set by the admin ("Delivery & Courier Charges") and saved in shop-data.json:
//   delivery: { defaultCharge: 0, states: { "Kerala": 120, ... } }
// A state not listed in `states` uses defaultCharge. "Store Pickup" is always free.
export const PICKUP = 'Store Pickup';
export const INDIA_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];

const money = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 && n <= 10000 ? n : null; };

export function cleanDelivery(d) {
  const out = { defaultCharge: 0, states: {} };
  if (!d || typeof d !== 'object') return out;
  const def = money(d.defaultCharge); if (def !== null) out.defaultCharge = def;
  for (const [k, v] of Object.entries(d.states || {})) {
    const m = money(v);
    if (INDIA_STATES.includes(k) && m !== null && v !== '' && v !== null) out.states[k] = m;
  }
  return out;
}

// Delivery charge in rupees, or null when the state is not valid.
export function chargeFor(state, delivery) {
  if (state === PICKUP) return 0;
  if (!INDIA_STATES.includes(state)) return null;
  const d = cleanDelivery(delivery);
  return state in d.states ? d.states[state] : d.defaultCharge;
}
