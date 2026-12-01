export const HELIPADS = [
  { id: 'DAC_VGHS', city: 'Dhaka', name: 'Hazrat Shahjalal Intl', code: 'VGHS', note: 'VIP Apron, Kurmitola', lat: 23.843, lng: 90.398 },
  { id: 'DAC_TEJ', city: 'Dhaka', name: 'Tejgaon Helipad', code: 'VGTJ', note: 'Tejgaon Old Airport', lat: 23.778, lng: 90.382 },
  { id: 'CTG_VGEG', city: 'Chattogram', name: 'Shah Amanat Intl', code: 'VGEG', note: 'Patenga General Aviation', lat: 22.249, lng: 91.813 },
  { id: 'CXB_VGCB', city: "Cox's Bazar", name: 'Airport Helipad', code: 'VGCB', note: "Cox's Bazar Airport", lat: 21.452, lng: 91.964 },
  { id: 'CXB_INANI', city: "Cox's Bazar", name: 'Inani Beach Helipad', code: 'INAN', note: 'Marine Drive, Inani', lat: 21.23, lng: 92.04 },
  { id: 'ZYL_VGSY', city: 'Sylhet', name: 'Osmani Intl', code: 'VGSY', note: 'Osmani Airport Apron', lat: 24.963, lng: 91.867 },
  { id: 'SREEMANGAL', city: 'Sreemangal', name: 'Tea Resort Helipad', code: 'SRMG', note: 'Grand Sultan Resort', lat: 24.3, lng: 91.73 },
  { id: 'SUNDARBAN', city: 'Khulna', name: 'Mongla / Sundarbans Base', code: 'MGLA', note: 'Mongla Port Helipad', lat: 22.47, lng: 89.6 },
  { id: 'RANGAMATI', city: 'Rangamati', name: 'Lake District Helipad', code: 'RNGM', note: 'Kaptai Lake Shore', lat: 22.65, lng: 92.17 },
  { id: 'BANDARBAN', city: 'Bandarban', name: 'Hill Tracts Helipad', code: 'BNDR', note: 'Nilgiri Hill Resort', lat: 22.19, lng: 92.22 },
  { id: 'KUAKATA', city: 'Kuakata', name: 'Sea Beach Helipad', code: 'KUAK', note: 'Kuakata Beach Front', lat: 21.82, lng: 90.12 },
];

export const getHelipad = (id) => HELIPADS.find((h) => h.id === id) || HELIPADS[0];

export const helipadLabel = (h) => `${h.city} - ${h.name} (${h.code})`;
