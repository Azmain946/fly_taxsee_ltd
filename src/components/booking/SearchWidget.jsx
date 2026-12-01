import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../ui/Icon';
import { HELIPADS, helipadLabel } from '../../data/helipads';
import { PURPOSES } from '../../data/content';
import { useBooking } from '../../context/BookingContext';
import { formatDuration, isoDate, routeInfo } from '../../utils/pricing';
import { searchToQuery } from '../../utils/search';

const MAX_PAX = 6;

function Field({ icon, iconClass = 'text-sky', label, hint, children }) {
  return (
    <div className="rounded-xl bg-surface-low p-3.5 transition-colors focus-within:bg-surface-mid hover:bg-surface-mid">
      <span className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted">
        <Icon name={icon} className={`text-[16px] ${iconClass}`} />
        {label}
      </span>
      {children}
      {hint && <span className="mt-0.5 block truncate text-xs text-muted">{hint}</span>}
    </div>
  );
}

export default function SearchWidget({ compact = false }) {
  const { search, setSearch } = useBooking();
  const navigate = useNavigate();
  const [form, setForm] = useState(search);
  const [error, setError] = useState('');
  const [spin, setSpin] = useState(false);

  const update = (patch) => {
    setError('');
    setForm((f) => ({ ...f, ...patch }));
  };

  const swap = () => {
    setSpin(true);
    setTimeout(() => setSpin(false), 300);
    update({ from: form.to, to: form.from });
  };

  const submit = (e) => {
    e.preventDefault();
    if (form.from === form.to) return setError('Departure and arrival cannot be the same helipad.');
    if (!form.date) return setError('Please choose a flight date.');
    if (form.tripType === 'round' && form.returnDate < form.date)
      return setError('Return date must be on or after the departure date.');
    setSearch(form);
    navigate(`/charter?${searchToQuery(form)}`);
    if (compact) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sameRoute = form.from === form.to;
  const info = !sameRoute ? routeInfo(form.from, form.to) : null;

  const tripBtn = (type, icon, label) => (
    <button
      type="button"
      onClick={() => update({ tripType: type, returnDate: form.returnDate < form.date ? form.date : form.returnDate })}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-[13px] transition-all ${
        form.tripType === type ? 'bg-brand font-bold text-white shadow-sm' : 'font-semibold text-subtle hover:text-ink'
      }`}
      aria-pressed={form.tripType === type}
    >
      <Icon name={icon} className="text-[18px]" />
      {label}
    </button>
  );

  const selectCls = 'w-full cursor-pointer truncate bg-transparent text-[15px] font-bold text-ink outline-none sm:text-base';

  return (
    <form onSubmit={submit} className={`card p-4 sm:p-6 ${compact ? '' : 'shadow-xl lg:p-8'}`} id="search">
      <div className="flex flex-col justify-between gap-3 pb-5 sm:flex-row sm:items-center">
        <div className="flex w-fit items-center gap-1 rounded-xl bg-surface-low p-1.5">
          {tripBtn('oneway', 'trending_flat', 'One Way')}
          {tripBtn('round', 'sync_alt', 'Round Trip')}
        </div>
        <label className="flex items-center gap-2 text-xs text-muted">
          Purpose:
          <select
            value={form.purpose}
            onChange={(e) => update({ purpose: e.target.value })}
            className="cursor-pointer rounded-lg bg-surface-low px-3 py-1.5 text-[13px] font-semibold text-ink outline-none focus:ring-2 focus:ring-sky/30"
          >
            {PURPOSES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_1fr_minmax(0,0.85fr)]">
        <Field icon="flight_takeoff" label="Departure Helipad" hint="VIP lounge access included">
          <select value={form.from} onChange={(e) => update({ from: e.target.value })} className={selectCls} aria-label="Departure helipad">
            {HELIPADS.map((h) => (
              <option key={h.id} value={h.id}>
                {helipadLabel(h)}
              </option>
            ))}
          </select>
        </Field>

        <div className="-my-5 flex justify-center lg:my-0">
          <button
            type="button"
            onClick={swap}
            title="Swap departure and arrival"
            aria-label="Swap departure and arrival"
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky shadow-md transition hover:scale-105 hover:shadow-lg"
          >
            <Icon name="swap_horiz" className={`rotate-90 text-[20px] transition-transform duration-300 lg:rotate-0 ${spin ? 'lg:rotate-180' : ''}`} />
          </button>
        </div>

        <Field
          icon="flight_land"
          iconClass="text-brand"
          label="Arrival Destination"
          hint={info ? `${info.km} km · approx. ${formatDuration(info.minutes)} direct` : 'Choose a different helipad'}
        >
          <select value={form.to} onChange={(e) => update({ to: e.target.value })} className={selectCls} aria-label="Arrival destination">
            {HELIPADS.map((h) => (
              <option key={h.id} value={h.id}>
                {helipadLabel(h)}
              </option>
            ))}
          </select>
        </Field>

        <Field icon="calendar_month" label={form.tripType === 'round' ? 'Departure / Return' : 'Flight Date'} hint="Daylight window 07:00 – 17:30">
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={form.date}
              min={isoDate(0)}
              onChange={(e) => update({ date: e.target.value })}
              className="w-full min-w-0 cursor-pointer bg-transparent text-[15px] font-bold text-ink outline-none"
              aria-label="Departure date"
            />
            {form.tripType === 'round' && (
              <input
                type="date"
                value={form.returnDate}
                min={form.date}
                onChange={(e) => update({ returnDate: e.target.value })}
                className="w-full min-w-0 cursor-pointer bg-transparent text-[15px] font-bold text-ink outline-none"
                aria-label="Return date"
              />
            )}
          </div>
        </Field>
      </div>

      <div className="mt-4 flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-3 rounded-xl bg-surface-low px-4 py-2">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold">
              <Icon name="groups" className="text-[18px] text-sky" />
              Passengers
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => update({ passengers: Math.max(1, form.passengers - 1) })}
                disabled={form.passengers <= 1}
                aria-label="Remove passenger"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-bold transition hover:bg-surface-mid disabled:opacity-40"
              >
                −
              </button>
              <span className="w-4 text-center font-bold" aria-live="polite">
                {form.passengers}
              </span>
              <button
                type="button"
                onClick={() => update({ passengers: Math.min(MAX_PAX, form.passengers + 1) })}
                disabled={form.passengers >= MAX_PAX}
                aria-label="Add passenger"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-bold transition hover:bg-surface-mid disabled:opacity-40"
              >
                +
              </button>
            </div>
            <span className="text-[11px] font-bold text-muted">Max {MAX_PAX}</span>
          </div>
          <span className="flex items-center gap-2 text-[13px] text-muted">
            <Icon name="luggage" className="text-[18px] text-mint" />
            Baggage: <strong className="text-ink">15 kg per passenger</strong>
          </span>
        </div>
        <button type="submit" className="btn-primary px-8 py-4 text-base">
          <Icon name="search" className="text-[22px]" />
          Search Helicopters
        </button>
      </div>

      {(error || sameRoute) && (
        <div role="alert" className="mt-4 flex items-center gap-2 rounded-xl bg-danger-soft p-3 text-[13px] text-[#93000a]">
          <Icon name="error" className="text-[18px]" />
          {error || 'Departure and arrival cannot be the same helipad.'}
        </div>
      )}
    </form>
  );
}
