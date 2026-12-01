import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import PageBanner from '../components/sections/PageBanner';
import QuoteModal from '../components/sections/QuoteModal';
import { CONTACT, SERVICES } from '../data/content';

export default function Experiences() {
  const [quote, setQuote] = useState(null);
  const { hash } = useLocation();
  const highlighted = hash.replace('#', '');

  useEffect(() => {
    if (!highlighted) return;
    const el = document.getElementById(highlighted);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  }, [highlighted]);

  return (
    <>
      <PageBanner
        crumbs={['Experiences']}
        title="Helicopter Experiences & Services"
        text="Tailored flights for business, medical emergencies, weddings and aerial filming."
        image="/images/heli-helipad.jpg"
      />
      <section className="container-site grid grid-cols-1 gap-6 py-12 md:grid-cols-2">
        {SERVICES.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className={`card flex scroll-mt-28 flex-col gap-5 p-6 transition sm:p-8 ${highlighted === s.id ? 'ring-2 ring-brand' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${s.iconClass}`}>
                <Icon name={s.icon} className="text-[30px]" />
              </div>
              <h2 className="text-xl font-bold sm:text-2xl">{s.title}</h2>
            </div>
            <p className="text-sm leading-relaxed text-subtle">{s.description}</p>
            <ul className="grid gap-2 text-[13px]">
              {s.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Icon name="check_circle" className="text-[18px] text-mint" /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={() => setQuote(s)} className="btn-primary px-5 py-2.5 text-[13px]">
                Request a Quote
              </button>
              {s.id === 'medevac' && (
                <a href={CONTACT.phoneHref} className="btn bg-danger px-5 py-2.5 text-[13px] text-white hover:bg-[#93000a]">
                  <Icon name="call" className="text-[18px]" /> Emergency Hotline
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
      <QuoteModal key={quote?.id || 'none'} service={quote} onClose={() => setQuote(null)} />
    </>
  );
}
