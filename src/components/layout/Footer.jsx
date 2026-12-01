import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import { LogoMark } from '../ui/Logo';
import { CONTACT } from '../../data/content';

const SERVICES = [
  ['Private VIP Charter', '/charter'],
  ['Emergency Medevac', '/experiences#medevac'],
  ['Wedding & Events', '/experiences#wedding'],
  ['Corporate Shuttles', '/experiences#corporate'],
  ['Aerial Filming', '/experiences#filming'],
];

const ROUTES = [
  ["Dhaka → Cox's Bazar", 'CXB_VGCB'],
  ['Dhaka → Sylhet', 'ZYL_VGSY'],
  ['Dhaka → Chattogram', 'CTG_VGEG'],
  ['Dhaka → Sreemangal', 'SREEMANGAL'],
  ['Dhaka → Kuakata', 'KUAKATA'],
];

const LEGAL = [
  ['Terms & Conditions', 'terms-and-conditions'],
  ['Cancellation Policy', 'cancellation-policy'],
  ['Safety Standards', 'safety-standards'],
  ['Privacy Policy', 'privacy-policy'],
];

const linkCls = 'text-[13px] text-subtle transition-colors hover:text-sky';

export default function Footer() {
  return (
    <footer className="w-full bg-white shadow-[0_-4px_24px_rgba(11,25,44,0.03)]">
      <div className="container-site pb-6 pt-12">
        <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-3 sm:col-span-2 lg:pr-8">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <span className="text-lg font-bold">Fly Taxsee Aviation</span>
            </div>
            <p className="max-w-md text-[13px] leading-relaxed text-subtle">
              Private helicopter charters, scenic flights and air ambulance services across Bangladesh — with
              executive comfort and strict CAAB safety standards.
            </p>
            <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-surface-low px-3 py-2 text-[11px] font-bold text-teal">
              <Icon name="verified" className="text-[16px]" />
              CAAB Certified Air Operator (AOC #042)
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider">Charter Services</span>
            <ul className="flex flex-col gap-2">
              {SERVICES.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className={linkCls}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider">Popular Routes</span>
            <ul className="flex flex-col gap-2">
              {ROUTES.map(([label, to]) => (
                <li key={label}>
                  <Link to={`/charter?from=DAC_VGHS&to=${to}`} className={linkCls}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider">Dispatch & Ops</span>
            <div className="flex flex-col gap-1.5 rounded-xl bg-surface-low p-4">
              <span className="text-[11px] font-bold uppercase text-muted">24/7 Duty Dispatcher</span>
              <a href={CONTACT.phoneHref} className="text-lg font-bold text-sky hover:underline">
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="text-[13px] text-muted hover:text-sky">
                {CONTACT.email}
              </a>
              <span className="text-[13px] text-muted">{CONTACT.address}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-surface-mid pt-5 text-center text-xs text-subtle md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Fly Taxsee Aviation Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {LEGAL.map(([label, slug]) => (
              <Link key={slug} to={`/policy/${slug}`} className="transition-colors hover:text-sky">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
