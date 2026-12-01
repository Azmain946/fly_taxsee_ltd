import { useEffect } from 'react';
import Icon from './Icon';

export default function Modal({ open, onClose, title, subtitle, icon = 'flight', children, footer, size = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex animate-fade-in items-end justify-center bg-navy/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`flex max-h-[92vh] w-full ${size} animate-pop-in flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl`}
      >
        {title && (
          <div className="flex items-center justify-between gap-3 bg-navy p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
                <Icon name={icon} className="text-[22px]" />
              </div>
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                {subtitle && <p className="text-xs font-semibold text-sky-soft">{subtitle}</p>}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">{children}</div>
        {footer && <div className="flex items-center justify-end gap-3 bg-surface-low p-4 sm:px-6">{footer}</div>}
      </div>
    </div>
  );
}
