import Icon from '../ui/Icon';

export const PAYMENT_METHODS = [
  { id: 'bkash', label: 'bKash', dot: 'bg-[#E2136E]' },
  { id: 'nagad', label: 'Nagad', dot: 'bg-[#F7941D]' },
  { id: 'card', label: 'Card', icon: 'credit_card' },
  { id: 'wire', label: 'Bank Transfer', icon: 'account_balance' },
];

const digits = (v = '') => v.replace(/\D/g, '');

export function validatePayment(method, f) {
  const e = {};
  if (method === 'bkash' || method === 'nagad') {
    if (!/^01\d{9}$/.test(digits(f.wallet))) e.wallet = 'Enter an 11-digit number starting with 01';
    if (!/^\d{6}$/.test(digits(f.otp))) e.otp = 'Enter the 6-digit OTP';
  }
  if (method === 'card') {
    if ((f.cardName || '').trim().length < 3) e.cardName = 'Enter the name on the card';
    if (digits(f.cardNumber).length !== 16) e.cardNumber = 'Card number must be 16 digits';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.expiry || '')) e.expiry = 'Use MM/YY';
    if (!/^\d{3,4}$/.test(f.cvv || '')) e.cvv = '3 or 4 digits';
  }
  return e;
}

const formatCard = (v) =>
  digits(v)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');

const formatExpiry = (v) => {
  const d = digits(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

function Field({ label, error, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-medium text-subtle">{label}</label>
      {children}
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
}

export default function PaymentPanel({ method, setMethod, fields, setFields, errors }) {
  const set = (k, fmt) => (e) => setFields((f) => ({ ...f, [k]: fmt ? fmt(e.target.value) : e.target.value }));
  const err = (k) => errors[k];
  const inputCls = (k) => `input ${err(k) ? 'ring-2 ring-danger/50' : ''}`;

  const wallet = method === 'bkash' || method === 'nagad';
  const walletInfo = {
    bkash: { name: 'bKash', mark: 'bK', color: 'bg-[#E2136E]', tag: 'bg-[#E2136E]/10 text-[#E2136E]' },
    nagad: { name: 'Nagad', mark: 'N', color: 'bg-[#F7941D]', tag: 'bg-[#F7941D]/15 text-[#B45309]' },
  }[method];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface-low p-1.5 md:grid-cols-4" role="tablist">
        {PAYMENT_METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={method === m.id}
            onClick={() => setMethod(m.id)}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-[13px] transition-all ${
              method === m.id ? 'bg-white font-bold text-ink shadow-sm' : 'font-medium text-subtle hover:text-ink'
            }`}
          >
            {m.dot ? <span className={`h-3 w-3 rounded-full ${m.dot}`} /> : <Icon name={m.icon} className="text-[18px]" />}
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex animate-fade-in flex-col gap-4 rounded-xl bg-surface-low p-4 sm:p-5" key={method}>
        {wallet && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white shadow-sm ${walletInfo.color}`}>
                  {walletInfo.mark}
                </div>
                <div>
                  <div className="text-base font-bold">{walletInfo.name} Checkout</div>
                  <div className="text-xs text-muted">Merchant: Fly Taxsee Aviation Ltd.</div>
                </div>
              </div>
              <span className={`badge rounded uppercase ${walletInfo.tag}`}>Zero Surcharge</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label={`${walletInfo.name} Account Number`} error={err('wallet')}>
                <input className={inputCls('wallet')} type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={fields.wallet || ''} onChange={set('wallet', (v) => digits(v).slice(0, 11))} />
              </Field>
              <Field label="One-Time Password (OTP)" error={err('otp')}>
                <input className={inputCls('otp')} inputMode="numeric" placeholder="6-digit code (demo: any)" value={fields.otp || ''} onChange={set('otp', (v) => digits(v).slice(0, 6))} />
              </Field>
            </div>
            <p className="flex items-start gap-2 text-xs text-muted">
              <Icon name="info" className="text-[16px] text-sky" />
              This is a demo — no real payment will be made.
            </p>
          </>
        )}

        {method === 'card' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky text-white shadow-sm">
                <Icon name="credit_card" className="text-[20px]" />
              </div>
              <div>
                <div className="text-base font-bold">Credit & Debit Card</div>
                <div className="text-xs text-muted">Visa, Mastercard & AMEX · 3D-Secure</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Cardholder Name" error={err('cardName')} className="col-span-2">
                <input className={inputCls('cardName')} placeholder="TAREQ AL-HASSAN" value={fields.cardName || ''} onChange={set('cardName', (v) => v.toUpperCase())} />
              </Field>
              <Field label="Card Number" error={err('cardNumber')} className="col-span-2">
                <input className={inputCls('cardNumber')} inputMode="numeric" placeholder="4152 0000 0000 9842" value={fields.cardNumber || ''} onChange={set('cardNumber', formatCard)} />
              </Field>
              <Field label="Expiry (MM/YY)" error={err('expiry')}>
                <input className={inputCls('expiry')} inputMode="numeric" placeholder="08/28" value={fields.expiry || ''} onChange={set('expiry', formatExpiry)} />
              </Field>
              <Field label="CVV" error={err('cvv')}>
                <input className={inputCls('cvv')} type="password" inputMode="numeric" placeholder="•••" value={fields.cvv || ''} onChange={set('cvv', (v) => digits(v).slice(0, 4))} />
              </Field>
            </div>
          </>
        )}

        {method === 'wire' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white shadow-sm">
                <Icon name="receipt_long" className="text-[20px]" />
              </div>
              <div>
                <div className="text-base font-bold">Corporate Bank Transfer</div>
                <div className="text-xs text-muted">RTGS / BEFTN · VAT invoice issued</div>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-white p-4 text-[13px]">
              {[
                ['Beneficiary', 'Fly Taxsee Aviation Ltd.'],
                ['Bank', 'Standard Chartered Bangladesh'],
                ['Branch', 'Gulshan, Dhaka'],
                ['Account No.', '01-8924019-01'],
                ['Routing No.', '215261980'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <span className="text-muted">{k}</span>
                  <strong className="text-right">{v}</strong>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted">Your booking is held for 24 hours while we confirm the transfer.</p>
          </>
        )}
      </div>
    </div>
  );
}
