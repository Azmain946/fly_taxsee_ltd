import { useState } from 'react';
import Icon from '../components/ui/Icon';
import PageBanner from '../components/sections/PageBanner';
import { CONTACT } from '../data/content';
import { useToast } from '../context/ToastContext';

const EMPTY = { name: '', email: '', phone: '', subject: 'Charter enquiry', message: '' };

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) next.message = 'Please write at least 10 characters';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm(EMPTY);
      toast('Message sent! We usually reply within 1 hour.');
    }, 900);
  };

  const cards = [
    ['call', 'Call 24/7', CONTACT.phone, CONTACT.phoneHref],
    ['mail', 'Email', CONTACT.email, `mailto:${CONTACT.email}`],
    ['location_on', 'Visit', CONTACT.address, 'https://maps.google.com/?q=Hazrat+Shahjalal+International+Airport'],
  ];

  return (
    <>
      <PageBanner crumbs={['Contact']} title="Contact Us" text="Questions, custom routes or corporate plans — our flight desk is here 24/7." />
      <section className="container-site grid grid-cols-1 gap-8 py-12 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          {cards.map(([icon, label, value, href]) => (
            <a key={label} href={href} target={icon === 'location_on' ? '_blank' : undefined} rel="noreferrer" className="card flex items-start gap-4 p-5 transition hover:shadow-lift">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-light text-sky">
                <Icon name={icon} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-muted">{label}</div>
                <div className="text-sm font-bold">{value}</div>
              </div>
            </a>
          ))}
        </div>

        <form onSubmit={submit} noValidate className="card flex flex-col gap-4 p-6 sm:p-8 lg:col-span-2 [&_.input]:bg-surface-low [&_.input]:shadow-none">
          <h2 className="text-xl font-bold">Send us a message</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="c-name">Full Name *</label>
              <input id="c-name" className="input" value={form.name} onChange={set('name')} placeholder="Your name" />
              {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
            </div>
            <div>
              <label className="label" htmlFor="c-email">Email *</label>
              <input id="c-email" type="email" className="input" value={form.email} onChange={set('email')} placeholder="name@domain.com" />
              {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
            </div>
            <div>
              <label className="label" htmlFor="c-phone">Phone</label>
              <input id="c-phone" type="tel" className="input" value={form.phone} onChange={set('phone')} placeholder="017XXXXXXXX" />
            </div>
            <div>
              <label className="label" htmlFor="c-subject">Subject</label>
              <select id="c-subject" className="input cursor-pointer" value={form.subject} onChange={set('subject')}>
                <option>Charter enquiry</option>
                <option>Corporate plan</option>
                <option>Wedding / event</option>
                <option>Existing booking</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label" htmlFor="c-msg">Message *</label>
            <textarea id="c-msg" rows={5} className="input" value={form.message} onChange={set('message')} placeholder="How can we help?" />
            {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
          </div>
          <button type="submit" disabled={sending} className="btn-primary self-start px-6 py-3 text-sm">
            {sending ? 'Sending…' : 'Send Message'} <Icon name="send" className="text-[18px]" />
          </button>
        </form>
      </section>
    </>
  );
}
