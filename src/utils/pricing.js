import { getHelipad } from '../data/helipads';

export const LANDING_FEE = 18500;
export const LOUNGE_FEE = 7500;
export const VAT_RATE = 0.05;
const ROUTE_SPEED = 260;

export const formatBDT = (n) => `৳ ${Math.round(n).toLocaleString('en-IN')}`;

function distanceKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function routeInfo(fromId, toId, speed = ROUTE_SPEED) {
  const from = getHelipad(fromId);
  const to = getHelipad(toId);
  const km = Math.round(distanceKm(from, to));
  const minutes = Math.max(15, Math.round((km / speed) * 60 + 6));
  return { from, to, km, minutes };
}

export const formatDuration = (min) => {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
};

export function calculateFare({ aircraft, from, to, tripType, addOns = [] }) {
  const { minutes } = routeInfo(from, to, aircraft.speed);
  const legs = tripType === 'round' ? 2 : 1;
  const hoursPerLeg = Math.max(1, Math.ceil((minutes / 60) * 2) / 2);
  const billableHours = hoursPerLeg * legs;
  const base = aircraft.rate * billableHours;
  const landing = LANDING_FEE * legs;
  const extras = addOns.reduce((sum, a) => sum + a.price, 0);
  const subtotal = base + landing + LOUNGE_FEE + extras;
  const vat = Math.round(subtotal * VAT_RATE);
  return {
    minutes,
    legs,
    billableHours,
    base,
    landing,
    lounge: LOUNGE_FEE,
    extras,
    vat,
    total: subtotal + vat,
  };
}

export const formatDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const isoDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
};
