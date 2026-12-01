import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';

export default function NotFound() {
  return (
    <section className="container-site flex flex-col items-center py-28 text-center">
      <Icon name="explore_off" className="text-[56px] text-sky" />
      <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-muted">This route isn’t on our flight plan.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/" className="btn-dark px-6 py-3 text-sm">Go Home</Link>
        <Link to="/charter" className="btn-primary px-6 py-3 text-sm">Book a Flight</Link>
      </div>
    </section>
  );
}
