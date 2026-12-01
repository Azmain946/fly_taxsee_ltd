import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

export default function PageBanner({ title, text, crumbs = [], image = '/images/heli-delta.jpg', children }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />
      <div className="container-site relative py-12 lg:py-16">
        <nav className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-sky-dim" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c} className="flex items-center gap-1.5">
              <Icon name="chevron_right" className="text-[14px]" />
              <span className="text-white">{c}</span>
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight md:text-[44px] md:leading-[52px]">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-sky-dim">{text}</p>}
        {children}
      </div>
    </section>
  );
}
