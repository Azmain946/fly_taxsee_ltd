import Icon from '../ui/Icon';
import Img from '../ui/Img';
import { formatBDT, formatDuration } from '../../utils/pricing';

export default function FleetCard({ aircraft, onBook, estimate, disabledReason }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl">
      <div className="relative h-52 w-full overflow-hidden bg-navy sm:h-56">
        <Img
          src={aircraft.image}
          alt={aircraft.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span className={`badge absolute left-4 top-4 py-1 uppercase tracking-wider shadow-sm ${aircraft.badgeClass}`}>
          <Icon name={aircraft.badgeIcon} className="text-[14px]" />
          {aircraft.badge}
        </span>
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
          <div>
            <span className="text-[11px] font-bold uppercase text-sky-soft">{aircraft.category}</span>
            <h3 className="text-lg font-bold">{aircraft.name}</h3>
          </div>
          <span className="shrink-0 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-medium backdrop-blur-md">{aircraft.tag}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-low p-3 text-center">
            {[
              ['Max Pax', `${aircraft.seats} Seats`],
              ['Cruise', `${aircraft.speed} km/h`],
              ['Baggage', `${aircraft.baggage} kg`],
            ].map(([k, v]) => (
              <div key={k}>
                <span className="block text-xs text-muted">{k}</span>
                <span className="text-[13px] font-bold">{v}</span>
              </div>
            ))}
          </div>
          <ul className="space-y-2 text-[13px] text-subtle">
            {aircraft.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <Icon name="check_circle" className="text-[18px] text-mint" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-end justify-between gap-3 pt-2">
          <div>
            {estimate ? (
              <>
                <span className="text-[11px] font-bold uppercase text-muted">
                  Est. total · {formatDuration(estimate.minutes)}
                  {estimate.legs > 1 ? ' each way' : ''}
                </span>
                <div className="text-2xl font-extrabold tracking-tight">{formatBDT(estimate.total)}</div>
              </>
            ) : (
              <>
                <span className="text-[11px] font-bold uppercase text-muted">Charter Rate</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold tracking-tight">{formatBDT(aircraft.rate)}</span>
                  <span className="text-xs text-muted">/ hr</span>
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => onBook(aircraft)}
            disabled={Boolean(disabledReason)}
            title={disabledReason}
            className="btn-primary shrink-0 px-5 py-2.5 text-[13px] disabled:translate-y-0"
          >
            Book Flight
          </button>
        </div>
        {disabledReason && <p className="mt-2 text-xs font-semibold text-danger">{disabledReason}</p>}
      </div>
    </article>
  );
}
