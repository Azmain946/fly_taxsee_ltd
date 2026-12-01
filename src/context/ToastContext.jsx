import { createContext, useCallback, useContext, useState } from 'react';
import Icon from '../components/ui/Icon';

const ToastContext = createContext(() => {});

const STYLES = {
  success: { icon: 'check_circle', className: 'text-mint' },
  error: { icon: 'error', className: 'text-danger' },
  info: { icon: 'info', className: 'text-sky' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0">
        {toasts.map((t) => {
          const s = STYLES[t.type] || STYLES.info;
          return (
            <div
              key={t.id}
              role="status"
              className="pointer-events-auto flex animate-pop-in items-start gap-3 rounded-xl bg-navy px-4 py-3 text-sm text-white shadow-lift"
            >
              <Icon name={s.icon} className={`icon-fill text-[20px] ${s.className}`} />
              <span className="leading-snug">{t.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
