import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import CheckoutSummary from '../components/checkout/CheckoutSummary';
import PaymentPanel, { PAYMENT_METHODS, validatePayment } from '../components/checkout/PaymentPanel';
import { FLEET, getAircraft } from '../data/fleet';
import { ADD_ONS, PURPOSES } from '../data/content';
import { newReference, useBooking } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import { calculateFare, formatBDT, isoDate, routeInfo } from '../utils/pricing';

const DRAFT_KEY = 'flytaxsee.draft';
const TIME_SLOTS = ['07:30', '09:30', '11:30', '13:30', '15:30'];
const STEPS = ['Flight & Schedule', 'Passenger Details', 'Payment'];
const blankPassenger = () => ({ name: '', idNumber: '', weight: '', baggage: '' });

const readDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY)) || null;
  } catch {
    return null;
  }
};

function Stepper({ step, setStep }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {STEPS.map((label, i) => {
        const done = i < step;
        const current = i === step;
        return (
          <button
            key={label}
            type="button"
            disabled={!done}
            onClick={() => setStep(i)}
            className={`flex items-center gap-2 rounded-xl p-2.5 text-left transition sm:gap-3 sm:p-3 ${
              current ? 'bg-white shadow-md' : done ? 'bg-surface-low hover:bg-surface-mid' : 'bg-surface-low/60'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                done ? 'bg-teal text-white' : current ? 'bg-brand text-white shadow-sm' : 'bg-surface-mid text-subtle'
              }`}
            >
              {done ? <Icon name="check" className="text-[18px]" /> : i + 1}
            </span>
            <span className="hidden min-w-0 flex-col sm:flex">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${done ? 'text-teal' : current ? 'text-brand' : 'text-muted'}`}>
                Step {i + 1}
                {done ? ' • Done' : current ? ' • Current' : ''}
              </span>
              <span className={`truncate text-[13px] ${current ? 'font-bold' : 'font-semibold text-subtle'}`}>{label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Panel({ icon, title, text, children }) {
  return (
    <div className="card flex flex-col gap-6 p-5 sm:p-8">
      <div className="flex items-center gap-3">
        <Icon name={icon} className="text-[28px] text-sky" />
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
          {text && <p className="text-[13px] text-subtle">{text}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

const Err = ({ msg }) => (msg ? <span className="text-xs text-danger">{msg}</span> : null);

export default function Checkout() {
  const { aircraftId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { search, setSearch, addBooking } = useBooking();
  const aircraft = getAircraft(aircraftId);

  const [draft] = useState(readDraft);
  const [step, setStep] = useState(0);
  const [time, setTime] = useState(draft?.time || TIME_SLOTS[1]);
  const [lead, setLead] = useState(draft?.lead || { name: '', phone: '', email: '', idNumber: '', weight: '', baggage: '' });
  const [savedOthers, setOthers] = useState(draft?.others || []);
  const [addOnIds, setAddOnIds] = useState(draft?.addOnIds || ['limo']);
  const [method, setMethod] = useState('bkash');
  const [payFields, setPayFields] = useState({});
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [reference] = useState(newReference);

  const coCount = Math.max(0, search.passengers - 1);
  const others = Array.from({ length: coCount }, (_, i) => savedOthers[i] || blankPassenger());

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  if (!aircraft) return <Navigate to="/charter" replace />;

  const route = routeInfo(search.from, search.to, aircraft.speed);
  const selectedAddOns = ADD_ONS.filter((a) => addOnIds.includes(a.id));
  const fare = calculateFare({ aircraft, ...search, addOns: selectedAddOns });
  const invalidRoute = search.from === search.to;

  const weights = [lead, ...others].reduce((s, p) => s + (Number(p.weight) || 0) + (Number(p.baggage) || 0), 0);
  const weightPct = Math.min(100, Math.round((weights / aircraft.payload) * 100));
  const overweight = weights > aircraft.payload;
  const nearLimit = weights > aircraft.payload * 0.9;

  const updateOther = (i, k, v) => setOthers(others.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  const toggleAddOn = (id) => setAddOnIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const validateFlight = () => {
    const e = {};
    if (invalidRoute) e.route = 'Departure and arrival must be different.';
    if (!search.date || search.date < isoDate(0)) e.date = 'Choose a date from today onwards.';
    if (search.tripType === 'round' && search.returnDate < search.date) e.returnDate = 'Return must be after departure.';
    if (search.passengers > aircraft.seats) e.passengers = `This helicopter seats up to ${aircraft.seats}.`;
    return e;
  };

  const validatePassengers = () => {
    const e = {};
    if (lead.name.trim().length < 3) e.leadName = 'Enter the full name';
    if (lead.phone.replace(/\D/g, '').length !== 10) e.leadPhone = 'Enter 10 digits after +880';
    if (!/^\S+@\S+\.\S+$/.test(lead.email)) e.leadEmail = 'Enter a valid email';
    if (lead.idNumber.trim().length < 6) e.leadId = 'Enter NID or passport number';
    if (!(Number(lead.weight) >= 20 && Number(lead.weight) <= 180)) e.leadWeight = '20 – 180 kg';
    others.forEach((p, i) => {
      if (p.name.trim().length < 3) e[`p${i}name`] = 'Name required';
      if (!(Number(p.weight) >= 5 && Number(p.weight) <= 180)) e[`p${i}weight`] = 'Weight required';
    });
    if (overweight) e.weight = 'Total weight exceeds the helicopter limit. Reduce baggage or passengers.';
    return e;
  };

  const goNext = () => {
    const e = step === 0 ? validateFlight() : validatePassengers();
    setErrors(e);
    if (Object.keys(e).length) {
      toast('Please fix the highlighted fields.', 'error');
      return;
    }
    setStep((s) => s + 1);
  };

  const saveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ time, lead, others, addOnIds }));
    toast('Draft saved. Your passenger details will be here next time.', 'info');
  };

  const confirm = () => {
    const e = validatePayment(method, payFields);
    if (!accepted) e.terms = 'Please accept the terms to continue.';
    setErrors(e);
    if (Object.keys(e).length) {
      toast('Please check your payment details.', 'error');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      const booking = {
        ref: reference,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        stage: 0,
        aircraftId: aircraft.id,
        search: { ...search },
        time,
        passengers: [
          { name: lead.name, idNumber: lead.idNumber, weight: Number(lead.weight), baggage: Number(lead.baggage) || 0 },
          ...others.map((p) => ({ ...p, weight: Number(p.weight), baggage: Number(p.baggage) || 0 })),
        ],
        contact: { phone: lead.phone, email: lead.email },
        addOns: addOnIds,
        paymentMethod: PAYMENT_METHODS.find((m) => m.id === method).label,
        total: fare.total,
        captain: 'Capt. Rezaul Karim (ATPL-H)',
      };
      addBooking(booking);
      localStorage.removeItem(DRAFT_KEY);
      navigate(`/booking/${booking.ref}?new=1`);
    }, 1400);
  };

  const inputErr = (k) => (errors[k] ? 'ring-2 ring-danger/50' : '');

  return (
    <>
      <section className="w-full bg-white py-4 shadow-sm">
        <div className="container-site flex flex-col gap-1">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-subtle" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-sky">Home</Link>
            <Icon name="chevron_right" className="text-[14px]" />
            <Link to="/charter" className="hover:text-sky">Helicopter Charter</Link>
            <Icon name="chevron_right" className="text-[14px]" />
            <span className="font-semibold text-ink">Booking</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <h1 className="text-lg font-bold tracking-tight">Charter Checkout</h1>
            <span className="badge bg-surface-mid text-sky">REF: {reference}</span>
          </div>
        </div>
        <div className="container-site pb-1 pt-4">
          <Stepper step={step} setStep={setStep} />
        </div>
      </section>

      <section className="container-site py-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-8">
            {step === 0 && (
              <Panel icon="event_available" title="Flight & Schedule" text="Confirm your route, date and helicopter.">
                <div className="grid grid-cols-1 gap-4 rounded-xl bg-surface-low p-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <span className="label">Route</span>
                    <div className="flex flex-wrap items-center gap-2 text-base font-bold">
                      {route.from.city} ({route.from.code})
                      <Icon name={search.tripType === 'round' ? 'sync_alt' : 'arrow_forward'} className="text-brand" />
                      {route.to.city} ({route.to.code})
                      <Link to="/charter" className="ml-auto text-[13px] font-bold text-sky hover:underline">
                        Change route
                      </Link>
                    </div>
                    <Err msg={errors.route} />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-date">Flight Date</label>
                    <input id="c-date" type="date" min={isoDate(0)} value={search.date} onChange={(e) => setSearch({ date: e.target.value })} className={`input ${inputErr('date')}`} />
                    <Err msg={errors.date} />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-trip">Trip Type</label>
                    <select id="c-trip" value={search.tripType} onChange={(e) => setSearch({ tripType: e.target.value, returnDate: search.returnDate < search.date ? search.date : search.returnDate })} className="input cursor-pointer">
                      <option value="oneway">One Way</option>
                      <option value="round">Round Trip</option>
                    </select>
                  </div>
                  {search.tripType === 'round' && (
                    <div>
                      <label className="label" htmlFor="c-ret">Return Date</label>
                      <input id="c-ret" type="date" min={search.date} value={search.returnDate} onChange={(e) => setSearch({ returnDate: e.target.value })} className={`input ${inputErr('returnDate')}`} />
                      <Err msg={errors.returnDate} />
                    </div>
                  )}
                  <div>
                    <label className="label" htmlFor="c-pax">Passengers</label>
                    <select id="c-pax" value={search.passengers} onChange={(e) => setSearch({ passengers: Number(e.target.value) })} className={`input cursor-pointer ${inputErr('passengers')}`}>
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} passenger{n > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                    <Err msg={errors.passengers} />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-purpose">Purpose</label>
                    <select id="c-purpose" value={search.purpose} onChange={(e) => setSearch({ purpose: e.target.value })} className="input cursor-pointer">
                      {PURPOSES.map((p) => (
                        <option key={p.id} value={p.id}>{p.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="mb-3 block text-base font-bold">Departure Time</span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTime(t)}
                        aria-pressed={time === t}
                        className={`rounded-xl px-4 py-2.5 text-[13px] font-bold transition ${
                          time === t ? 'bg-navy text-white' : 'bg-surface-low text-ink hover:bg-surface-mid'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-3 block text-base font-bold">Helicopter</span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {FLEET.map((a) => {
                      const active = a.id === aircraft.id;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => navigate(`/checkout/${a.id}`, { replace: true })}
                          className={`flex flex-col rounded-xl p-3.5 text-left transition ${
                            active ? 'bg-white ring-2 ring-brand' : 'bg-surface-low hover:bg-surface-mid'
                          }`}
                        >
                          <span className="text-[13px] font-bold">{a.name}</span>
                          <span className="text-xs text-muted">
                            {a.seats} seats · {formatBDT(a.rate)}/hr
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Panel>
            )}

            {step === 1 && (
              <Panel icon="groups_2" title="Passenger Manifest" text="Required by the Civil Aviation Authority of Bangladesh for weight and balance.">
                <div className="flex flex-col gap-4 rounded-xl bg-surface-low p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-xs font-bold text-white">1</span>
                    <span className="text-base font-bold sm:text-lg">Lead Passenger (Booking Contact)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-name">Full Name (as per NID / Passport) *</label>
                      <input id="l-name" className={`input ${inputErr('leadName')}`} placeholder="e.g. Mohammad Rahman" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
                      <Err msg={errors.leadName} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-phone">Mobile Number *</label>
                      <div className="flex">
                        <span className="inline-flex items-center rounded-l-lg bg-surface-mid px-3 text-[13px] font-semibold text-subtle">+880</span>
                        <input id="l-phone" type="tel" inputMode="numeric" className={`input rounded-l-none ${inputErr('leadPhone')}`} placeholder="1712345678" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value.replace(/[^\d-]/g, '').slice(0, 11) })} />
                      </div>
                      <Err msg={errors.leadPhone} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-email">Email Address *</label>
                      <input id="l-email" type="email" className={`input ${inputErr('leadEmail')}`} placeholder="name@domain.com" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
                      <Err msg={errors.leadEmail} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-id">NID / Passport Number *</label>
                      <input id="l-id" className={`input ${inputErr('leadId')}`} placeholder="NID or passport" value={lead.idNumber} onChange={(e) => setLead({ ...lead, idNumber: e.target.value })} />
                      <Err msg={errors.leadId} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-w">Body Weight (kg) *</label>
                      <div className="relative">
                        <input id="l-w" type="number" min="20" max="180" className={`input pr-10 ${inputErr('leadWeight')}`} placeholder="75" value={lead.weight} onChange={(e) => setLead({ ...lead, weight: e.target.value })} />
                        <span className="absolute right-3 top-2.5 text-xs text-muted">KG</span>
                      </div>
                      <Err msg={errors.leadWeight} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="label mb-0" htmlFor="l-b">Luggage Weight (kg)</label>
                      <div className="relative">
                        <input id="l-b" type="number" min="0" max="40" className="input pr-10" placeholder="10" value={lead.baggage} onChange={(e) => setLead({ ...lead, baggage: e.target.value })} />
                        <span className="absolute right-3 top-2.5 text-xs text-muted">KG</span>
                      </div>
                    </div>
                  </div>
                </div>

                {others.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <span className="text-base font-bold sm:text-lg">
                      Other Passengers ({others.length})
                    </span>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {others.map((p, i) => (
                        <div key={i} className="flex flex-col gap-3 rounded-xl bg-surface-low p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-bold">Passenger {i + 2}</span>
                            <span className="text-[11px] font-bold uppercase text-sky">Seat {Math.floor(i / 2) + 2}{i % 2 ? 'B' : 'A'}</span>
                          </div>
                          <input aria-label={`Passenger ${i + 2} name`} className={`input py-2 ${inputErr(`p${i}name`)}`} placeholder="Full name (per NID / Passport)" value={p.name} onChange={(e) => updateOther(i, 'name', e.target.value)} />
                          <input aria-label={`Passenger ${i + 2} ID`} className="input py-2" placeholder="NID / Passport number" value={p.idNumber} onChange={(e) => updateOther(i, 'idNumber', e.target.value)} />
                          <div className="grid grid-cols-2 gap-2">
                            <div className="relative">
                              <input aria-label={`Passenger ${i + 2} weight`} type="number" className={`input py-2 pr-9 ${inputErr(`p${i}weight`)}`} placeholder="Body" value={p.weight} onChange={(e) => updateOther(i, 'weight', e.target.value)} />
                              <span className="absolute right-2 top-2.5 text-[10px] text-muted">KG</span>
                            </div>
                            <div className="relative">
                              <input aria-label={`Passenger ${i + 2} baggage`} type="number" className="input py-2 pr-12" placeholder="Bag" value={p.baggage} onChange={(e) => updateOther(i, 'baggage', e.target.value)} />
                              <span className="absolute right-2 top-2.5 text-[10px] text-muted">BAG KG</span>
                            </div>
                          </div>
                          {(errors[`p${i}name`] || errors[`p${i}weight`]) && (
                            <Err msg={[errors[`p${i}name`], errors[`p${i}weight`]].filter(Boolean).join(' · ')} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-surface-mid p-4 sm:flex-row">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${nearLimit ? 'bg-danger/15 text-danger' : 'bg-mint/20 text-mint'}`}>
                      <Icon name="health_and_safety" className="text-[22px]" />
                    </div>
                    <div>
                      <div className="text-[13px] font-bold">
                        Payload Status:{' '}
                        <span className={nearLimit ? 'text-danger' : 'text-mint'}>
                          {overweight ? 'Over Limit' : nearLimit ? 'Near Limit' : 'Within Safe Limit'}
                        </span>
                      </div>
                      <div className="text-xs text-muted">
                        Passengers + luggage: <strong className="text-ink">{weights} kg</strong> / {aircraft.payload} kg
                      </div>
                    </div>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white shadow-inner sm:w-48">
                    <div className={`h-full rounded-full transition-all duration-300 ${nearLimit ? 'bg-danger' : 'bg-mint'}`} style={{ width: `${weightPct}%` }} />
                  </div>
                </div>
                <Err msg={errors.weight} />

                <div className="flex flex-col gap-3">
                  <span className="text-base font-bold sm:text-lg">Extras</span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ADD_ONS.map((a) => (
                      <label key={a.id} className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface-low p-3.5 transition-colors hover:bg-surface-mid">
                        <input type="checkbox" checked={addOnIds.includes(a.id)} onChange={() => toggleAddOn(a.id)} className="mt-1 h-4 w-4 accent-sky" />
                        <div className="flex flex-1 flex-col">
                          <span className="flex justify-between gap-2 text-[13px] font-bold">
                            {a.title}
                            <span className="text-sky">+{formatBDT(a.price)}</span>
                          </span>
                          <span className="text-xs text-muted">{a.description}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </Panel>
            )}

            {step === 2 && (
              <Panel icon="payments" title="Secure Payment" text="Pay instantly with mobile banking, card or bank transfer.">
                <PaymentPanel method={method} setMethod={(m) => { setMethod(m); setErrors({}); }} fields={payFields} setFields={setPayFields} errors={errors} />
                <div className="flex items-start gap-3">
                  <input id="accept-terms" type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
                  <label htmlFor="accept-terms" className="text-[13px] text-subtle">
                    I confirm the passenger details are correct and accept the{' '}
                    <Link to="/policy/terms-and-conditions" target="_blank" className="font-semibold text-sky hover:underline">Terms</Link> and{' '}
                    <Link to="/policy/cancellation-policy" target="_blank" className="font-semibold text-sky hover:underline">Cancellation Policy</Link>. Bad weather may lead to a free reschedule or full refund.
                  </label>
                </div>
                <Err msg={errors.terms} />
              </Panel>
            )}

            <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center">
              {step > 0 ? (
                <button type="button" onClick={() => setStep((s) => s - 1)} className="btn-soft px-6 py-4 text-sm font-semibold">
                  <Icon name="arrow_back" className="text-[18px]" /> Back
                </button>
              ) : (
                <Link to="/charter" className="btn-soft px-6 py-4 text-sm font-semibold">
                  <Icon name="arrow_back" className="text-[18px]" /> Back to Results
                </Link>
              )}
              {step === 1 && (
                <button type="button" onClick={saveDraft} className="btn-soft px-6 py-4 text-sm font-semibold">
                  <Icon name="bookmark_border" className="text-[18px]" /> Save Draft
                </button>
              )}
              {step < 2 ? (
                <button type="button" onClick={goNext} className="btn-primary px-6 py-4 text-base sm:flex-1">
                  Continue to {STEPS[step + 1]} <Icon name="arrow_forward" className="text-[20px]" />
                </button>
              ) : (
                <button type="button" onClick={confirm} disabled={processing} className="btn-primary px-6 py-4 text-base sm:flex-1">
                  {processing ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Processing payment…
                    </>
                  ) : (
                    <>
                      <Icon name="flight_takeoff" className="text-[20px]" /> Confirm & Pay ({formatBDT(fare.total)})
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <CheckoutSummary aircraft={aircraft} route={route} search={search} time={time} fare={fare} addOns={selectedAddOns} />
          </div>
        </div>
      </section>
    </>
  );
}
