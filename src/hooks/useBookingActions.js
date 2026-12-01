import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { searchToQuery } from '../utils/search';

export default function useBookingActions() {
  const navigate = useNavigate();
  const { search, setSearch } = useBooking();

  const selectRoute = useCallback(
    (to, from = 'DAC_VGHS') => {
      const next = { ...search, from, to };
      setSearch(next);
      navigate(`/charter?${searchToQuery(next)}`);
    },
    [search, setSearch, navigate],
  );

  const bookAircraft = useCallback((aircraft) => navigate(`/checkout/${aircraft.id}`), [navigate]);

  return { selectRoute, bookAircraft };
}
