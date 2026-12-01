import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';
import Logo from '../ui/Logo';
import { CONTACT } from '../../data/content';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/charter', label: 'Helicopter Charter' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/fleet', label: 'Our Fleet' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-[13px] transition-all ${
    isActive ? 'bg-surface-mid font-semibold text-sky' : 'font-medium text-subtle hover:bg-surface-low hover:text-ink'
  }`;

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 bg-surface/90 shadow-[0_1px_8px_rgba(11,25,44,0.06)] backdrop-blur-xl">
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={linkClass}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-surface-low px-4 py-2 transition hover:bg-surface-mid 2xl:flex"
          >
            <Icon name="support_agent" className="text-[18px] text-sky" />
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-bold uppercase text-muted">24/7 Flight Desk</span>
              <span className="text-xs font-bold text-ink">{CONTACT.phone}</span>
            </span>
          </a>
          <Link to="/track" className="btn-dark hidden px-4 py-2.5 text-[13px] sm:inline-flex">
            Track Booking
          </Link>
          <Link to="/charter" className="btn-primary px-4 py-2.5 text-[13px] sm:px-5">
            Book a Flight
          </Link>
          <Link
            to="/account"
            aria-label="My bookings"
            title="My bookings"
            className="ml-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:bg-navy sm:flex"
          >
            <Icon name="person" className="text-[18px]" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-low text-ink transition hover:bg-surface-mid xl:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 animate-fade-in overflow-y-auto bg-white lg:top-20 xl:hidden">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-semibold ${
                    isActive ? 'bg-surface-mid text-sky' : 'text-ink hover:bg-surface-low'
                  }`
                }
              >
                {n.label}
                <Icon name="chevron_right" className="text-[20px] text-muted" />
              </NavLink>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link to="/track" className="btn-dark py-3 text-sm">
                <Icon name="track_changes" className="text-[18px]" /> Track Booking
              </Link>
              <Link to="/account" className="btn-soft py-3 text-sm">
                <Icon name="person" className="text-[18px]" /> My Bookings
              </Link>
            </div>
            <a href={CONTACT.phoneHref} className="mt-3 flex items-center gap-3 rounded-xl bg-surface-low p-4">
              <Icon name="support_agent" className="text-sky" />
              <span>
                <span className="block text-[11px] font-bold uppercase text-muted">24/7 Flight Desk</span>
                <span className="font-bold">{CONTACT.phone}</span>
              </span>
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
