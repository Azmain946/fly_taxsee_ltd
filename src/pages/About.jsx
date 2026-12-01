import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import PageBanner from '../components/sections/PageBanner';
import SectionHeader from '../components/sections/SectionHeader';

const STATS = [
  ['12+', 'Years of operation'],
  ['8,500+', 'Flights completed'],
  ['28', 'Approved helipads'],
  ['0', 'Safety incidents'],
];

const VALUES = [
  ['verified_user', 'Safety First', 'CAAB AOC #042 certified, with strict weather minimums and OEM maintenance.'],
  ['schedule', 'Always On Time', 'Flight plans filed in advance and helicopters ready on the apron before you arrive.'],
  ['diamond', 'Premium Comfort', 'VIP lounge access, tarmac transfers and refreshments on every charter.'],
  ['support_agent', '24/7 Support', 'A real person at our flight desk day and night, including emergencies.'],
];

export default function About() {
  return (
    <>
      <PageBanner
        crumbs={['About Us']}
        title="Bangladesh’s Trusted Helicopter Operator"
        text="Since 2014 Fly Taxsee Aviation has flown business leaders, families and patients safely across all 64 districts."
        image="/images/heli-coast.jpg"
      />
      <section className="container-site -mt-8 relative z-10">
        <div className="card grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
          {STATS.map(([v, l]) => (
            <div key={l} className="text-center">
              <div className="text-3xl font-extrabold text-sky">{v}</div>
              <div className="text-[13px] text-muted">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2">
        <img src="/images/heli-helipad.jpg" alt="Fly Taxsee helicopter on a coastal helipad" className="h-72 w-full rounded-2xl object-cover shadow-lift sm:h-96" />
        <div>
          <div className="eyebrow mb-2">Our Story</div>
          <h2 className="section-title">Making Bangladesh closer</h2>
          <p className="mt-4 text-sm leading-relaxed text-subtle">
            Road journeys across Bangladesh can take a full day. We started Fly Taxsee to turn those hours into minutes —
            safely, comfortably and at a fair price.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-subtle">
            Today our fleet serves corporate clients, tourists, wedding parties and hospitals, with a dedicated
            operations team at Hazrat Shahjalal International Airport.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/fleet" className="btn-dark px-5 py-3 text-[13px]">Meet Our Fleet</Link>
            <Link to="/policy/safety-standards" className="btn-soft px-5 py-3 text-[13px]">Safety Standards</Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-surface-low py-16">
        <div className="container-site">
          <SectionHeader center eyebrow="Why Fly Taxsee" title="What we stand for" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([icon, t, d]) => (
              <div key={t} className="card p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-light text-sky">
                  <Icon name={icon} className="text-[26px]" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{t}</h3>
                <p className="text-[13px] leading-relaxed text-subtle">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
