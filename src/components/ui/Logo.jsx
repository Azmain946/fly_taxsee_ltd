import { Link } from 'react-router-dom';

export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0e1c2f" />
      <path d="M8 13h24" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 13v4" stroke="#fff" strokeWidth="2" />
      <path d="M12 22c0-3 3-5 8-5h3c3 0 5 2 5 5s-2 5-5 5h-6c-3 0-5-2-5-5z" fill="#fff" />
      <path d="M28 22h5l1-3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M15 30h12" stroke="#5bb8fe" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5" aria-label="Fly Taxsee Aviation home">
      <LogoMark />
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-tight text-ink">Fly Taxsee</span>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-sky">Aviation Ltd.</span>
      </div>
    </Link>
  );
}
