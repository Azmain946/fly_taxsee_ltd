import Icon from '../components/ui/Icon';
import Img from '../components/ui/Img';
import PageBanner from '../components/sections/PageBanner';
import { FLEET } from '../data/fleet';
import useBookingActions from '../hooks/useBookingActions';
import { formatBDT } from '../utils/pricing';

export default function Fleet() {
  const { bookAircraft } = useBookingActions();
  return (
    <>
      <PageBanner
        crumbs={['Our Fleet']}
        title="Our Helicopter Fleet"
        text="Every aircraft is CAAB certified, maintained to manufacturer standards and flown by senior captains."
      />
      <section className="container-site flex flex-col gap-8 py-12">
        {FLEET.map((a, i) => (
          <article key={a.id} className="card grid grid-cols-1 overflow-hidden lg:grid-cols-2">
            <div className={`relative h-64 lg:h-auto ${i % 2 ? 'lg:order-2' : ''}`}>
              <Img src={a.image} alt={a.name} className="h-full w-full object-cover" />
              <span className={`badge absolute left-4 top-4 py-1 uppercase tracking-wider shadow-sm ${a.badgeClass}`}>
                <Icon name={a.badgeIcon} className="text-[14px]" /> {a.badge}
              </span>
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky">{a.category}</span>
                <h2 className="text-2xl font-extrabold">{a.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-subtle">{a.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['airline_seat_recline_normal', 'Seats', a.seats],
                  ['speed', 'Cruise', `${a.speed} km/h`],
                  ['luggage', 'Baggage', `${a.baggage} kg`],
                  ['badge', 'Reg.', a.reg],
                ].map(([icon, k, v]) => (
                  <div key={k} className="rounded-xl bg-surface-low p-3">
                    <Icon name={icon} className="text-[20px] text-sky" />
                    <div className="mt-1 text-xs text-muted">{k}</div>
                    <div className="text-[13px] font-bold">{v}</div>
                  </div>
                ))}
              </div>
              <ul className="space-y-2 text-[13px] text-subtle">
                {a.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Icon name="check_circle" className="text-[18px] text-mint" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
                <div>
                  <span className="text-[11px] font-bold uppercase text-muted">Charter Rate</span>
                  <div className="text-2xl font-extrabold">
                    {formatBDT(a.rate)} <span className="text-xs font-medium text-muted">/ hr</span>
                  </div>
                </div>
                <button type="button" onClick={() => bookAircraft(a)} className="btn-primary px-6 py-3 text-[13px]">
                  Book This Helicopter
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
