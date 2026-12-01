import { useSearchParams } from 'react-router-dom';
import PageBanner from '../components/sections/PageBanner';
import TrackWidget from '../components/booking/TrackWidget';

export default function Track() {
  const [params] = useSearchParams();
  const ref = params.get('ref') || 'FT-8942';
  return (
    <>
      <PageBanner
        crumbs={['Track Booking']}
        title="Track Your Booking"
        text="Check the live status of your helicopter charter — from request to boarding."
      />
      <section className="container-site relative z-10 -mt-8 pb-20">
        <TrackWidget key={ref} initial={ref} />
      </section>
    </>
  );
}
