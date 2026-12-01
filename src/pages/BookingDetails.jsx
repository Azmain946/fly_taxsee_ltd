import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../components/ui/Icon';
import Modal from '../components/ui/Modal';
import StatusTimeline from '../components/booking/StatusTimeline';
import { useBooking } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import { getAircraft } from '../data/fleet';
import { getHelipad } from '../data/helipads';
import { ADD_ONS } from '../data/content';
import { formatBDT, formatDate } from '../utils/pricing';

function downloadTicket(b, aircraft, from, to) {
  const rows = [
    ['Booking Reference', b.ref],
    ['Status', b.status === 'cancelled' ? 'CANCELLED' : 'CONFIRMED'],
    ['Route', `${from.city} (${from.code}) → ${to.city} (${to.code})${b.search.tripType === 'round' ? ' · Round trip' : ''}`],
    ['Date & Time', `${formatDate(b.search.date)} · ${b.time}`],
    ['Aircraft', `${aircraft.name} (${aircraft.reg})`],
    ['Passengers', b.passengers.map((p) => p.name).join(', ')],
    ['Total Paid', `${formatBDT(b.total)} via ${b.paymentMethod}`],
  ];
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Ticket ${b.ref}</title>
<style>body{font-family:Arial,sans-serif;background:#f8f9ff;padding:32px;color:#0b1c30}.t{max-width:640px;margin:auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.08)}
.h{background:#0e1c2f;color:#fff;padding:24px}.h b{color:#F97316}td{padding:10px 24px;border-bottom:1px solid #eef}td:first-child{color:#64748B;width:40%}</style></head>
<body><div class="t"><div class="h"><div style="font-size:20px;font-weight:bold">Fly Taxsee <b>Aviation</b></div><div>Helicopter Charter E-Ticket</div></div>
<table style="width:100%;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td>${k}</td><td><strong>${v}</strong></td></tr>`).join('')}</table>
<p style="padding:16px 24px;color:#64748B;font-size:12px">Please arrive at the VIP lounge 30 minutes before departure with your NID/passport.</p></div></body></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `FlyTaxsee-Ticket-${b.ref}.html`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function BookingDetails() {
  const { ref } = useParams();
  const [params] = useSearchParams();
  const { findBooking, updateBooking } = useBooking();
  const toast = useToast();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const booking = findBooking(ref || '');

  if (!booking) {
    return (
      <section className="container-site flex flex-col items-center py-24 text-center">
        <Icon name="search_off" className="text-[48px] text-muted" />
        <h1 className="mt-3 text-2xl font-bold">Booking not found</h1>
        <p className="mt-1 text-muted">We couldn’t find a booking with reference “{ref}”.</p>
        <Link to="/track" className="btn-primary mt-6 px-6 py-3 text-sm">Track another booking</Link>
      </section>
    );
  }

  const aircraft = getAircraft(booking.aircraftId);
  const from = getHelipad(booking.search.from);
  const to = getHelipad(booking.search.to);
  const isNew = params.get('new') === '1';
  const cancelled = booking.status === 'cancelled';
  const extras = ADD_ONS.filter((a) => booking.addOns?.includes(a.id));

  const cancel = () => {
    updateBooking(booking.ref, { status: 'cancelled' });
    setConfirmCancel(false);
    toast(`Booking ${booking.ref} cancelled. Refund will be processed within 5 working days.`, 'info');
  };

  return (
    <section className="container-site max-w-4xl py-10">
      <div className="card flex flex-col items-center gap-4 p-6 text-center sm:p-10">
        <div className={`flex h-16 w-16 items-center justify-center rounded-full ${cancelled ? 'bg-danger-soft text-danger' : 'bg-mint/20 text-mint'}`}>
          <Icon name={cancelled ? 'cancel' : 'task_alt'} className="text-[36px]" />
        </div>
        <div>
          <span className={`text-[11px] font-bold uppercase tracking-widest ${cancelled ? 'text-danger' : 'text-teal'}`}>
            {cancelled ? 'Booking Cancelled' : isNew ? 'Payment Successful' : 'Booking Confirmed'}
          </span>
          <h1 className="text-2xl font-black sm:text-3xl">{cancelled ? 'This charter was cancelled' : isNew ? 'Charter Confirmed!' : 'Your Charter'}</h1>
          <p className="mt-1 text-[13px] text-muted">
            Reference <strong className="font-mono text-base text-ink">{booking.ref}</strong>
            {booking.contact?.phone && !cancelled && <> · SMS receipt sent to +880 {booking.contact.phone}</>}
          </p>
        </div>

        <div className="no-print flex w-full flex-col gap-2 pt-2 sm:w-auto sm:flex-row">
          <button type="button" onClick={() => { downloadTicket(booking, aircraft, from, to); toast('E-ticket downloaded.'); }} className="btn-dark px-5 py-3 text-[13px]">
            <Icon name="download" className="text-[18px]" /> Download E-Ticket
          </button>
          <button type="button" onClick={() => window.print()} className="btn-soft px-5 py-3 text-[13px]">
            <Icon name="print" className="text-[18px]" /> Print
          </button>
          <Link to={`/track?ref=${booking.ref}`} className="btn-soft px-5 py-3 text-[13px]">
            <Icon name="track_changes" className="text-[18px]" /> Track Flight
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="card p-5 sm:p-6 md:col-span-3">
          <h2 className="mb-4 text-base font-bold">Flight Details</h2>
          <div className="flex items-center justify-between gap-3 rounded-xl bg-surface-low p-4">
            <div>
              <span className="text-[11px] font-bold uppercase text-sky">From</span>
              <div className="text-lg font-bold">{from.city}</div>
              <div className="text-xs text-muted">{from.name} ({from.code})</div>
            </div>
            <Icon name={booking.search.tripType === 'round' ? 'sync_alt' : 'arrow_forward'} className="text-brand" />
            <div className="text-right">
              <span className="text-[11px] font-bold uppercase text-brand">To</span>
              <div className="text-lg font-bold">{to.city}</div>
              <div className="text-xs text-muted">{to.name} ({to.code})</div>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-[13px]">
            {[
              ['Date', formatDate(booking.search.date)],
              ['Departure', booking.time],
              ...(booking.search.tripType === 'round' ? [['Return', formatDate(booking.search.returnDate)]] : []),
              ['Aircraft', `${aircraft.name}`],
              ['Registration', aircraft.reg],
              ['Captain', booking.captain],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <StatusTimeline stage={booking.stage} cancelled={cancelled} />
          </div>
        </div>

        <div className="flex flex-col gap-6 md:col-span-2">
          <div className="card p-5 sm:p-6">
            <h2 className="mb-3 text-base font-bold">Passengers</h2>
            <ul className="space-y-2">
              {booking.passengers.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-[13px]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-mid text-xs font-bold text-sky">{i + 1}</span>
                  <span className="font-semibold">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5 sm:p-6">
            <h2 className="mb-3 text-base font-bold">Payment</h2>
            {extras.length > 0 && (
              <p className="mb-2 text-xs text-muted">Extras: {extras.map((e) => e.title).join(', ')}</p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-muted">Paid via {booking.paymentMethod}</span>
              <span className="text-xl font-black text-sky">{formatBDT(booking.total)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row">
        {!cancelled && !booking.demo ? (
          <button type="button" onClick={() => setConfirmCancel(true)} className="btn px-5 py-3 text-[13px] text-danger hover:bg-danger-soft">
            <Icon name="cancel" className="text-[18px]" /> Cancel Booking
          </button>
        ) : (
          <span />
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/account" className="btn-soft px-5 py-3 text-[13px]">My Bookings</Link>
          <Link to="/charter" className="btn-primary px-5 py-3 text-[13px]">Book Another Flight</Link>
        </div>
      </div>

      <Modal
        open={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        title="Cancel this booking?"
        subtitle={booking.ref}
        icon="cancel"
        footer={
          <>
            <button type="button" onClick={() => setConfirmCancel(false)} className="btn-soft px-5 py-2.5 text-[13px]">Keep Booking</button>
            <button type="button" onClick={cancel} className="btn bg-danger px-5 py-2.5 text-[13px] text-white hover:bg-[#93000a]">Yes, Cancel</button>
          </>
        }
      >
        <p className="text-sm text-subtle">
          Refunds follow our{' '}
          <Link to="/policy/cancellation-policy" className="font-semibold text-sky hover:underline">cancellation policy</Link>. This action
          cannot be undone.
        </p>
      </Modal>
    </section>
  );
}
