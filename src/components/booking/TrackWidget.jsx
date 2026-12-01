import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import StatusTimeline from './StatusTimeline';
import { useBooking } from '../../context/BookingContext';
import { getAircraft } from '../../data/fleet';
import { getHelipad } from '../../data/helipads';
import { formatDate } from '../../utils/pricing';

export default function TrackWidget({ initial = 'FT-8942' }) {
  const { findBooking } = useBooking();
  const [query, setQuery] = useState(initial);
  const [result, setResult] = useState(() => (initial ? findBooking(initial) : null));
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please enter a booking reference or mobile number.');
      setResult(null);
      return;
    }
    const found = findBooking(query);
    setResult(found);
    setError(found ? '' : `No booking found for “${query.trim()}”. Try FT-8942 for a demo.`);
  };

  const aircraft = result ? getAircraft(result.aircraftId) : null;
  const cancelled = result?.status === 'cancelled';

  return (
    <div className="card grid grid-cols-1 items-center gap-8 p-5 shadow-md sm:p-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        <span className="badge bg-sky-light py-1 uppercase text-sky">
          <Icon name="track_changes" className="text-[14px]" /> Flight Status
        </span>
        <h3 className="text-2xl font-bold leading-tight sm:text-[28px]">Track Your Helicopter Flight</h3>
        <p className="text-[13px] leading-relaxed text-muted">
          Enter your booking reference (e.g. FT-8942) or registered mobile number to check approval, aircraft and
          departure details.
        </p>
        <form onSubmit={submit} className="flex flex-col gap-2 pt-2 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="FT-8942 or 017XXXXXXXX"
            aria-label="Booking reference or mobile number"
            className="w-full rounded-xl bg-surface-low px-4 py-3 font-mono font-bold outline-none focus:ring-2 focus:ring-sky/30"
          />
          <button type="submit" className="btn-dark whitespace-nowrap px-6 py-3 text-[13px]">
            Track Flight
          </button>
        </form>
        {error && <p className="text-[13px] font-semibold text-danger">{error}</p>}
      </div>

      <div className="rounded-xl bg-surface-low p-5 sm:p-6 lg:col-span-7">
        {result ? (
          <>
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-muted">Charter Record</span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold">Ref: {result.ref}</span>
                  <span className={`badge ${cancelled ? 'bg-danger-soft text-danger' : 'bg-mint/10 text-mint'}`}>
                    {cancelled ? 'Cancelled' : result.stage >= 1 ? 'Clearance Approved' : 'Awaiting Clearance'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold uppercase text-muted">Aircraft</span>
                <span className="block text-[13px] font-bold">
                  {aircraft?.name.split(' ').slice(0, 2).join(' ')} ({aircraft?.reg})
                </span>
              </div>
            </div>
            <StatusTimeline stage={result.stage} cancelled={cancelled} />
            <div className="mt-6 flex flex-col justify-between gap-2 text-[13px] text-muted sm:flex-row">
              <span>
                Route:{' '}
                <strong className="text-ink">
                  {getHelipad(result.search.from).city} → {getHelipad(result.search.to).city}
                </strong>
              </span>
              <span>
                Departure:{' '}
                <strong className="text-ink">
                  {formatDate(result.search.date)} · {result.time}
                </strong>
              </span>
            </div>
            <Link to={`/booking/${result.ref}`} className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-sky hover:underline">
              View full booking <Icon name="arrow_forward" className="text-[16px]" />
            </Link>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 py-8 text-center text-muted">
            <Icon name="travel_explore" className="text-[40px] text-sky" />
            <p className="text-[13px]">Your flight status will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
