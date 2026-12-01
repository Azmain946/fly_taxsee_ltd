import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import SearchWidget from '../components/booking/SearchWidget';
import FleetCard from '../components/booking/FleetCard';
import TrackWidget from '../components/booking/TrackWidget';
import SectionHeader from '../components/sections/SectionHeader';
import DestinationCard from '../components/sections/DestinationCard';
import ServiceCard from '../components/sections/ServiceCard';
import Faq from '../components/sections/Faq';
import { FLEET } from '../data/fleet';
import { DESTINATIONS, SERVICES } from '../data/content';
import useBookingActions from '../hooks/useBookingActions';
import { formatDuration, routeInfo } from '../utils/pricing';

const METRICS = [
  [formatDuration(routeInfo('DAC_VGHS', 'CXB_VGCB', FLEET[0].speed).minutes), "Dhaka to Cox's Bazar", 'text-white'],
  ['64', 'Districts Covered', 'text-brand'],
  ['100%', 'CAAB Certified Fleet', 'text-white'],
  ['24/7', 'Emergency Air Desk', 'text-mint'],
];

export default function Home() {
  const { selectRoute, bookAircraft } = useBookingActions();

  return (
    <>
      <section className="relative w-full overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <img
            src="/images/heli-delta.jpg"
            alt="Helicopter flying over a river delta in Bangladesh"
            className="h-full w-full object-cover object-center opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-transparent to-navy/80" />
        </div>
        <div className="container-site relative flex flex-col items-center pb-24 pt-12 text-center lg:pb-32 lg:pt-20">
          {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
            <span className="text-[10px] font-bold uppercase tracking-widest sm:text-[11px]">CAAB Certified Operator · AOC #042</span>
          </div> */}
          <h1 className="mb-4 max-w-4xl text-[36px] font-extrabold leading-[44px] tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[64px]">
            Your Journey.{' '}
            <span className="bg-gradient-to-r from-brand via-[#FB923C] to-sky-soft bg-clip-text text-transparent">
              Above the Ordinary.
            </span>
          </h1>
          <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-sky-dim sm:text-base">
            A faster, more comfortable way to travel across Bangladesh. Charter a private helicopter for business,
            leisure, medical emergencies or scenic trips.
          </p>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a href="#search" className="btn-primary px-7 py-3.5 text-[13px] shadow-xl">
              <Icon name="flight_takeoff" className="text-[20px]" /> Book Your Charter
            </a>
            <a href="#destinations" className="btn bg-white/10 px-7 py-3.5 text-[13px] font-semibold text-white backdrop-blur-md hover:bg-white/20">
              <Icon name="explore" className="text-[20px]" /> Explore Routes
            </a>
          </div>
          <div className="grid w-full max-w-4xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {METRICS.map(([v, l, c]) => (
              <div key={l} className="flex flex-col items-center rounded-xl bg-white/5 p-3 backdrop-blur-sm">
                <span className={`text-2xl font-bold sm:text-[28px] ${c}`}>{v}</span>
                <span className="text-xs text-sky-dim">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site relative z-20 -mt-14 scroll-mt-28">
        <SearchWidget />
      </section>

      <section className="container-site pb-20 pt-16">
        <SectionHeader
          eyebrow="Our Fleet"
          icon="helicopter"
          title="Choose Your Helicopter"
          text="Modern, CAAB-certified helicopters flown by senior captains. Rates shown per flight hour."
          action={
            <Link to="/fleet" className="inline-flex items-center gap-2 text-[13px] font-bold text-sky hover:text-[#004b73]">
              View fleet details <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLEET.map((a) => (
            <FleetCard key={a.id} aircraft={a} onBook={bookAircraft} />
          ))}
        </div>
      </section>

      <section id="destinations" className="w-full scroll-mt-20 bg-surface-low py-20">
        <div className="container-site">
          <SectionHeader
            eyebrow="Popular Destinations"
            icon="flight_takeoff"
            title="Destinations of Bangladesh"
            text="Skip 8 to 14 hours of traffic and ferry queues. Reach the country’s most beautiful places in minutes."
            action={
              <Link to="/destinations" className="inline-flex items-center gap-2 text-[13px] font-bold text-sky hover:text-[#004b73]">
                View all destinations <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d) => (
              <DestinationCard key={d.id} destination={d} onSelect={() => selectRoute(d.to)} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeader
          center
          eyebrow="Special Services"
          icon="workspace_premium"
          title="Helicopter Experiences & Services"
          text="Tailored flights for business leaders, medical emergencies, film crews and once-in-a-lifetime celebrations."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      <section className="w-full bg-surface-high py-16">
        <div className="container-site">
          <TrackWidget />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1000px] px-4 py-20 sm:px-6">
        <SectionHeader
          center
          eyebrow="Help Center"
          icon="help"
          title="Frequently Asked Questions"
          text="Clear answers about helicopter charters across Bangladesh."
        />
        <Faq />
      </section>
    </>
  );
}
