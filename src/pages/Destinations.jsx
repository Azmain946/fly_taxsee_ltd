import { useState } from 'react';
import PageBanner from '../components/sections/PageBanner';
import DestinationCard from '../components/sections/DestinationCard';
import { DESTINATIONS } from '../data/content';
import useBookingActions from '../hooks/useBookingActions';

const REGIONS = ['All', ...new Set(DESTINATIONS.map((d) => d.region))];

export default function Destinations() {
  const { selectRoute } = useBookingActions();
  const [region, setRegion] = useState('All');
  const list = DESTINATIONS.filter((d) => region === 'All' || d.region === region);

  return (
    <>
      <PageBanner
        crumbs={['Destinations']}
        title="Destinations of Bangladesh"
        text="From the world's longest beach to tea gardens and mangrove forests — reach them in minutes, not hours."
        image="/images/heli-coast.jpg"
      />
      <section className="container-site py-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              aria-pressed={region === r}
              className={`rounded-full px-5 py-2 text-[13px] font-bold transition ${
                region === r ? 'bg-navy text-white' : 'bg-white text-ink shadow-card hover:bg-surface-low'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <DestinationCard key={d.id} destination={d} onSelect={() => selectRoute(d.to)} />
          ))}
        </div>
      </section>
    </>
  );
}
