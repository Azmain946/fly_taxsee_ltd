import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import Img from '../components/ui/Img';
import PageBanner from '../components/sections/PageBanner';
import { useBooking } from '../context/BookingContext';
import { getAircraft } from '../data/fleet';
import { getHelipad } from '../data/helipads';
import { formatBDT, formatDate } from '../utils/pricing';

const FILTERS = ['All', 'Upcoming', 'Cancelled'];

export default function Account() {
  const { bookings } = useBooking();
  const [filter, setFilter] = useState('All');

  const list = bookings.filter((b) =>
    filter === 'All' ? true : filter === 'Cancelled' ? b.status === 'cancelled' : b.status !== 'cancelled',
  );

  return (
    <>
      <PageBanner crumbs={['My Bookings']} title="My Bookings" text="View, download or manage your helicopter charters." />
      <section className="container-site py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 rounded-xl bg-surface-low p-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-lg px-4 py-2 text-[13px] transition ${filter === f ? 'bg-white font-bold shadow-sm' : 'font-semibold text-subtle hover:text-ink'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <Link to="/charter" className="btn-primary px-5 py-2.5 text-[13px]">
            <Icon name="add" className="text-[18px]" /> New Booking
          </Link>
        </div>

        {list.length === 0 ? (
          <div className="card flex flex-col items-center gap-2 p-12 text-center text-muted">
            <Icon name="luggage" className="text-[40px] text-sky" />
            <p>No bookings here yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {list.map((b) => {
              const a = getAircraft(b.aircraftId);
              const cancelled = b.status === 'cancelled';
              return (
                <Link
                  key={b.ref}
                  to={`/booking/${b.ref}`}
                  className="card group flex flex-col overflow-hidden transition hover:shadow-lift sm:flex-row"
                >
                  <Img src={a.image} alt={a.name} className="h-36 w-full object-cover sm:h-auto sm:w-48" />
                  <div className="flex flex-1 flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-base font-bold">{b.ref}</span>
                        <span className={`badge ${cancelled ? 'bg-danger-soft text-danger' : 'bg-mint/10 text-mint'}`}>
                          {cancelled ? 'Cancelled' : 'Confirmed'}
                        </span>
                        {b.demo && <span className="badge bg-surface-mid text-sky">Demo</span>}
                      </div>
                      <div className="mt-1 text-lg font-bold">
                        {getHelipad(b.search.from).city} → {getHelipad(b.search.to).city}
                      </div>
                      <div className="text-[13px] text-muted">
                        {formatDate(b.search.date)} · {b.time} · {a.name} · {b.passengers.length} pax
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span className="text-xl font-black text-sky">{formatBDT(b.total)}</span>
                      <span className="flex items-center gap-1 text-[13px] font-bold text-brand">
                        View details <Icon name="arrow_forward" className="text-[16px] transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
