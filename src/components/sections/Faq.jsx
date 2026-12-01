import { useState } from 'react';
import Icon from '../ui/Icon';
import { FAQS } from '../../data/content';

export default function Faq({ items = FAQS }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="overflow-hidden rounded-xl bg-surface-low">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 text-left text-[15px] font-bold sm:text-base"
            >
              <span>{f.q}</span>
              <Icon name="expand_more" className={`text-sky transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <div className="animate-fade-in px-5 pb-5 text-sm leading-relaxed text-subtle">{f.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
