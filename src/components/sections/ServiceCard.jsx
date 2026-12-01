import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

export default function ServiceCard({ service }) {
  return (
    <Link
      to={`/experiences#${service.id}`}
      className="group flex flex-col justify-between rounded-2xl bg-surface-low p-6 transition-all hover:bg-white hover:shadow-lg"
    >
      <div>
        <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${service.iconClass}`}>
          <Icon name={service.icon} className="text-[26px]" />
        </div>
        <h3 className="mb-2 text-lg font-bold">{service.title}</h3>
        <p className="text-[13px] leading-relaxed text-subtle">{service.description}</p>
      </div>
      <div className={`mt-6 flex items-center justify-between text-[13px] font-bold ${service.ctaClass}`}>
        <span>{service.cta}</span>
        <Icon name="arrow_forward" className="text-[18px] transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
