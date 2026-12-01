import Icon from '../ui/Icon';
import Img from '../ui/Img';
import { formatDuration, routeInfo } from '../../utils/pricing';

export default function DestinationCard({ destination, onSelect }) {
  const { minutes } = routeInfo('DAC_VGHS', destination.to);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden bg-navy sm:h-64">
        <Img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span className="badge absolute right-4 top-4 bg-navy/80 py-1 text-white backdrop-blur-md">
          <Icon name="timer" className="text-[14px]" /> {formatDuration(minutes)} from Dhaka
        </span>
        <div className="absolute inset-x-4 bottom-4 text-white">
          <span className="text-[11px] font-bold uppercase text-sky-soft">{destination.tagline}</span>
          <h3 className="text-xl font-bold sm:text-2xl">{destination.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <p className="mb-4 text-sm leading-relaxed text-subtle">{destination.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">Direct from Dhaka (VGHS)</span>
          <button
            type="button"
            onClick={() => onSelect(destination)}
            className="flex items-center gap-1 text-[13px] font-bold text-brand transition hover:gap-2 hover:text-brand-dark"
          >
            Select Route <Icon name="arrow_forward" className="text-[16px]" />
          </button>
        </div>
      </div>
    </article>
  );
}
