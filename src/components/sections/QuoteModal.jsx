import { useState } from 'react';
import Modal from '../ui/Modal';
import { useToast } from '../../context/ToastContext';
import { isoDate } from '../../utils/pricing';

const EMPTY = { name: '', phone: '', date: isoDate(7), notes: '' };

export default function QuoteModal({ service, onClose }) {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name';
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = 'Enter a valid mobile number';
    setErrors(next);
    if (Object.keys(next).length) return;
    toast(`Thanks ${form.name.split(' ')[0]}! Our team will call you about ${service.title} within 15 minutes.`);
    onClose();
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Modal
      open={Boolean(service)}
      onClose={onClose}
      title="Request a Quote"
      subtitle={service?.title}
      icon={service?.icon}
      footer={
        <>
          <button type="button" onClick={onClose} className="px-4 py-2.5 text-[13px] font-semibold text-muted hover:text-ink">
            Cancel
          </button>
          <button type="submit" form="quote-form" className="btn-primary px-6 py-2.5 text-[13px]">
            Send Request
          </button>
        </>
      }
    >
      <form id="quote-form" onSubmit={submit} className="space-y-4 [&_.input]:bg-surface-low [&_.input]:shadow-none" noValidate>
        <div>
          <label className="label" htmlFor="q-name">Full Name *</label>
          <input id="q-name" className="input" value={form.name} onChange={set('name')} placeholder="e.g. Asif Rahman" />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="q-phone">Mobile Number *</label>
            <input id="q-phone" className="input" type="tel" value={form.phone} onChange={set('phone')} placeholder="017XXXXXXXX" />
            {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone}</p>}
          </div>
          <div>
            <label className="label" htmlFor="q-date">Preferred Date</label>
            <input id="q-date" className="input" type="date" min={isoDate(0)} value={form.date} onChange={set('date')} />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="q-notes">Details (optional)</label>
          <textarea id="q-notes" rows={3} className="input" value={form.notes} onChange={set('notes')} placeholder="Location, number of guests, special requests..." />
        </div>
      </form>
    </Modal>
  );
}
