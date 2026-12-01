import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import SearchWidget from '../components/booking/SearchWidget';
import FleetCard from '../components/booking/FleetCard';
import PageBanner from '../components/sections/PageBanner';
import { FLEET } from '../data/fleet';
import { HELIPADS } from '../data/helipads';
import { useBooking } from '../context/BookingContext';
import useBookingActions from '../hooks/useBookingActions';
import { calculateFare, formatDate, formatDuration, routeInfo } from '../utils/pricing';
import { searchToQuery } from '../utils/search';

const SORTS = [
  { id: 'price', label: 'Lowest Price' },
  { id: 'speed', label: 'Fastest' },
  { id: 'seats', label: 'Largest Cabin' },
];

const validPad = (id) => HELIPADS.some((h) => h.id === id);

export default function Charter() {
  const [params] = useSearchParams();
  const { search, setSearch } = useBooking();
  const { bookAircraft } = useBookingActions();
  const [sort, setSort] = useState('price');
  const [twinOnly, setTwinOnly] = useState(false);

  useEffect(() => {
    const patch = {};
    const from = params.get('from');
    const to = params.get('to');
    if (validPad(from)) patch.from = from;
    if (validPad(to)) patch.to = to;
    if (params.get('date')) patch.date = params.get('date');
    if (params.get('ret')) patch.returnDate = params.get('ret');
    if (params.get('trip')) patch.tripType = params.get('trip') === 'round' ? 'round' : 'oneway';
    const pax = Number(params.get('pax'));
    if (pax >= 1 && pax <= 6) patch.passengers = pax;
    if (params.get('purpose')) patch.purpose = params.get('purpose');
    if (Object.keys(patch).length) setSearch(patch);
  }, [params, setSearch]);

  const sameRoute = search.from === search.to;
  const info = routeInfo(search.from, search.to);

  const results = (() => {
    const list = FLEET.filter((a) => !twinOnly || a.twinEngine).map((a) => ({
      aircraft: a,
      estimate: sameRoute ? null : calculateFare({ aircraft: a, ...search }),
    }));
    const key = {
      price: (x) => x.estimate?.total ?? x.aircraft.rate,
      speed: (x) => -x.aircraft.speed,
      seats: (x) => -x.aircraft.seats,
    }[sort];
    return list.sort((a, b) => key(a) - key(b));
  })();

  const cycleSort = () => setSort((s) => SORTS[(SORTS.findIndex((x) => x.id === s) + 1) % SORTS.length].id);

  return (
    <>
      <PageBanner
        crumbs={['Helicopter Charter']}
        title="Book a Helicopter Charter"
        text="Choose your route and date, compare helicopters and book in minutes. Prices are estimates for this demo."
      />

      <section className="container-site relative z-10 -mt-8">
        <SearchWidget key={searchToQuery(search)} compact />
      </section>

      <section className="container-site pb-20 pt-10">
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl bg-surface-low p-5 sm:p-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sky">
              <Icon name="verified" className="text-[16px]" /> Available Helicopters
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-xl font-extrabold sm:text-2xl">
                {info.from.city} ({info.from.code})
              </span>
              <Icon name={search.tripType === 'round' ? 'sync_alt' : 'arrow_forward'} className="text-[24px] text-brand" />
              <span className="text-xl font-extrabold sm:text-2xl">
                {info.to.city} ({info.to.code})
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
              <span className="flex items-center gap-1">
                <Icon name="schedule" className="text-[16px]" /> ~{formatDuration(info.minutes)} direct
              </span>
              <span className="flex items-center gap-1">
                <Icon name="distance" className="text-[16px]" /> {info.km} km
              </span>
              <span className="flex items-center gap-1">
                <Icon name="calendar_today" className="text-[16px]" /> {formatDate(search.date)}
                {search.tripType === 'round' && ` – ${formatDate(search.returnDate)}`}
              </span>
              <span className="flex items-center gap-1">
                <Icon name="person" className="text-[16px]" /> {search.passengers} passenger{search.passengers > 1 ? 's' : ''}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={cycleSort} className="btn-ghost px-4 py-2 text-[13px] font-semibold">
              <Icon name="sort" className="text-[16px]" /> Sort: {SORTS.find((s) => s.id === sort).label}
            </button>
            <button
              type="button"
              onClick={() => setTwinOnly((v) => !v)}
              aria-pressed={twinOnly}
              className={`btn px-4 py-2 text-[13px] font-semibold shadow-card ${
                twinOnly ? 'bg-navy text-white' : 'bg-white text-ink hover:bg-surface-low'
              }`}
            >
              <Icon name={twinOnly ? 'check_box' : 'check_box_outline_blank'} className="text-[16px]" /> Twin-Engine Only
            </button>
          </div>
        </div>

        {sameRoute && (
          <div className="mb-6 flex items-center gap-2 rounded-xl bg-danger-soft p-4 text-sm text-[#93000a]">
            <Icon name="error" /> Please choose a different departure and arrival helipad to see prices.
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map(({ aircraft, estimate }) => (
            <FleetCard
              key={aircraft.id}
              aircraft={aircraft}
              estimate={estimate}
              onBook={bookAircraft}
              disabledReason={
                sameRoute
                  ? 'Select a valid route first'
                  : search.passengers > aircraft.seats
                    ? `Max ${aircraft.seats} passengers on this helicopter`
                    : ''
              }
            />
          ))}
        </div>
      </section>
    </>
  );
}
