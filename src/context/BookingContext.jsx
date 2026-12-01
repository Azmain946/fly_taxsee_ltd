import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isoDate } from '../utils/pricing';

const BookingContext = createContext(null);

const STORAGE_KEY = 'flytaxsee.bookings';
const SEARCH_KEY = 'flytaxsee.search';

export const DEFAULT_SEARCH = {
  tripType: 'oneway',
  from: 'DAC_VGHS',
  to: 'CXB_VGCB',
  date: isoDate(7),
  returnDate: isoDate(9),
  passengers: 3,
  purpose: 'business',
};

const DEMO_BOOKING = {
  ref: 'FT-8942',
  createdAt: new Date().toISOString(),
  status: 'confirmed',
  stage: 2,
  aircraftId: 'bell-429',
  search: { ...DEFAULT_SEARCH, date: isoDate(3), passengers: 3 },
  time: '09:30',
  passengers: [
    { name: 'Tareq Al-Hassan', idNumber: '19842691823901', weight: 78, baggage: 14 },
    { name: 'Samira Al-Hassan', idNumber: 'A04819284', weight: 62, baggage: 12 },
    { name: 'Dr. M. K. Chowdhury', idNumber: '197826190284', weight: 81, baggage: 15 },
  ],
  contact: { phone: '1712-458921', email: 'tareq.hassan@example.com' },
  addOns: ['limo', 'refresh'],
  paymentMethod: 'bKash',
  total: 284550,
  captain: 'Capt. Rezaul Karim (ATPL-H)',
  demo: true,
};

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function BookingProvider({ children }) {
  const [search, setSearchState] = useState(() => ({
    ...DEFAULT_SEARCH,
    ...readJSON(SEARCH_KEY, {}),
  }));
  const [bookings, setBookings] = useState(() => readJSON(STORAGE_KEY, []));

  useEffect(() => {
    localStorage.setItem(SEARCH_KEY, JSON.stringify(search));
  }, [search]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  const setSearch = useCallback((patch) => {
    setSearchState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const addBooking = useCallback((booking) => {
    setBookings((list) => [booking, ...list.filter((b) => b.ref !== booking.ref)]);
  }, []);

  const updateBooking = useCallback((ref, patch) => {
    setBookings((list) => list.map((b) => (b.ref === ref ? { ...b, ...patch } : b)));
  }, []);

  const allBookings = useMemo(() => [...bookings, DEMO_BOOKING], [bookings]);

  const findBooking = useCallback(
    (query) => {
      const q = query.trim().toUpperCase().replace(/\s|-/g, '');
      if (!q) return null;
      const byRef = allBookings.find((b) => b.ref.replace('-', '') === q);
      if (byRef) return byRef;
      const digits = q.replace(/\D/g, '');
      if (digits.length < 10) return null;
      const last10 = digits.slice(-10);
      return allBookings.find((b) => b.contact?.phone?.replace(/\D/g, '').slice(-10) === last10) || null;
    },
    [allBookings],
  );

  const value = useMemo(
    () => ({ search, setSearch, bookings: allBookings, addBooking, updateBooking, findBooking }),
    [search, setSearch, allBookings, addBooking, updateBooking, findBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export const useBooking = () => useContext(BookingContext);

export const newReference = () => `FT-${Math.floor(1000 + Math.random() * 9000)}`;
