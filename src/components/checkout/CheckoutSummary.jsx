import Icon from '../ui/Icon';
import Img from '../ui/Img';
import { CONTACT } from '../../data/content';
import { formatBDT, formatDate, formatDuration } from '../../utils/pricing';

function Meta({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg bg-surface-low p-2.5">
      <Icon name={icon} className="text-[20px] text-sky" />
      <div className="flex min-w-0 flex-col">
        <span className="text-[11px] leading-tight text-muted">{label}</span>
        <span className="truncate text-[13px] font-bold">{value}</span>
      </div>
    </div>
  );
}

function Row({ label, value, accent }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[13px] text-subtle">
      <span>{label}</span>
      <span className={`shrink-0 font-semibold ${accent || 'text-ink'}`}>{value}</span>
    </div>
  );
}

export default function CheckoutSummary({ aircraft, route, search, time, fare, addOns }) {
  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-24">
      <div className="card flex flex-col overflow-hidden shadow-md">
        <div className="relative h-44 w-full bg-surface-mid sm:h-48">
          <Img src={aircraft.image} alt={aircraft.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <span className="badge absolute left-3 top-3 rounded-lg bg-white/90 py-1 text-ink backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" /> READY ON APRON
          </span>
          <span className="badge absolute right-3 top-3 rounded-lg bg-black/70 py-1 text-white">REG: {aircraft.reg}</span>
          <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-dim">{aircraft.category}</span>
              <h3 className="text-xl font-bold leading-tight sm:text-2xl">{aircraft.name}</h3>
            </div>
            <span className="shrink-0 rounded bg-white/20 px-2 py-0.5 text-xs font-semibold backdrop-blur-md">
              {aircraft.seats}-Pax Cabin
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-5">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-low p-3.5">
            <div className="flex min-w-0 flex-col">
              <span className="text-[11px] font-bold uppercase text-sky">Departure</span>
              <span className="text-base font-bold">{route.from.code}</span>
              <span className="truncate text-xs text-muted">{route.from.city}</span>
            </div>
            <div className="flex shrink-0 flex-col items-center px-1">
              <span className="mb-1 text-[10px] font-bold tracking-wider text-muted">{formatDuration(fare.minutes).toUpperCase()}</span>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-sky" />
                <span className="w-10 border-b-2 border-dashed border-sky/50 sm:w-12" />
                <span className="h-2 w-2 rounded-full bg-brand" />
              </div>
              <span className="mt-1 text-[10px] font-semibold text-mint">{fare.legs > 1 ? 'ROUND TRIP' : 'NON-STOP'}</span>
            </div>
            <div className="flex min-w-0 flex-col text-right">
              <span className="text-[11px] font-bold uppercase text-brand">Arrival</span>
              <span className="text-base font-bold">{route.to.code}</span>
              <span className="truncate text-xs text-muted">{route.to.city}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Meta icon="calendar_today" label="Flight Date" value={formatDate(search.date)} />
            <Meta icon="schedule" label="Departure" value={time} />
            <Meta icon="groups" label="Passengers" value={`${search.passengers} Pax`} />
            <Meta icon="luggage" label="Max Baggage" value={`${aircraft.baggage} kg`} />
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold">Fare Breakdown</span>
              <span className="text-[11px] font-bold text-muted">VAT INCLUDED</span>
            </div>
            <Row label={`Charter (${fare.billableHours} hr block)`} value={formatBDT(fare.base)} />
            <Row label={`Helipad landing & nav fee${fare.legs > 1 ? ' × 2' : ''}`} value={formatBDT(fare.landing)} />
            <Row label="VIP lounge & tarmac escort" value={formatBDT(fare.lounge)} />
            {addOns.map((a) => (
              <Row key={a.id} label={a.title} value={formatBDT(a.price)} />
            ))}
            <Row label="VAT (5%)" value={formatBDT(fare.vat)} />
            <div className="mt-2 flex items-center justify-between rounded-xl bg-surface-mid p-4">
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted">Total Amount</span>
                <span className="text-base font-bold">Total Fare</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-sky sm:text-[28px]">{formatBDT(fare.total)}</span>
                <span className="block text-[10px] text-muted">Bangladeshi Taka (BDT)</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-[13px]">
            <span className="flex items-center gap-2.5 font-semibold text-teal">
              <Icon name="verified_user" className="text-[18px]" /> CAAB Certified Air Operator
            </span>
            <span className="flex items-center gap-2.5 text-subtle">
              <Icon name="cloud_sync" className="text-[18px] text-mint" /> 100% weather refund or free reschedule
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-low p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky text-white">
            <Icon name="support_agent" className="text-[20px]" />
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold">Need a custom route?</span>
            <span className="text-xs text-muted">Factory or riverside landing</span>
          </div>
        </div>
        <a href={CONTACT.phoneHref} className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-[13px] font-bold text-sky shadow-sm transition hover:bg-surface">
          Call Ops
        </a>
      </div>
    </div>
  );
}
