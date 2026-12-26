import { useEffect, useState } from 'react';
import { track } from '../track.js';

// Options shown in the form. The same lists are checked again in public/api/create-order.php,
// so if you change one here, change it there too.
export const ROLES = ['Developer', 'Landowner'];
export const PROJECT_TYPES = ['Plotted development', 'Independent villa', 'Apartment', 'Commercial building', 'Other'];
export const TIME_WINDOWS = ['Morning (10 AM – 1 PM)', 'Afternoon (2 PM – 5 PM)', 'Evening (5 PM – 7 PM)'];

const EMPTY = { role: 'Developer', name: '', email: '', phone: '', projectType: '', location: '', date: '', time: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  const digits = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Please enter a valid 10-digit WhatsApp number.';
  if (!f.projectType) e.projectType = 'Please choose your project type.';
  if (f.location.trim().length < 2) e.location = 'Please enter your project location.';
  if (!f.date) e.date = 'Please choose a date.';
  if (!f.time) e.time = 'Please choose a time window.';
  return e;
}

let checkoutScript;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  checkoutScript ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = resolve;
    s.onerror = () => { checkoutScript = undefined; reject(new Error('load')); };
    document.head.appendChild(s);
  });
  return checkoutScript;
}

async function postJSON(url, data) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  let body = {};
  try { body = await res.json(); } catch (e) { /* not JSON */ }
  return { ok: res.ok, body };
}

const localDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The booking form that opens Razorpay's payment window on this page. */
export function BookingForm() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | starting | paying | verifying
  const [message, setMessage] = useState('');
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    setMinDate(localDate(new Date()));
    loadCheckout().catch(() => {}); // warm up, so the payment window opens quickly
  }, []);

  const set = (k) => (e) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status !== 'idle') return;
    setMessage('');
    const errs = validate(f);
    setErrors(errs);
    const firstBad = Object.keys(errs)[0];
    if (firstBad) {
      document.getElementById(`bf-${firstBad}`)?.focus();
      return;
    }

    setStatus('starting');
    try {
      const [{ ok, body }] = await Promise.all([postJSON('api/create-order.php', f), loadCheckout()]);
      if (!ok) {
        if (body.fields) setErrors(body.fields);
        setMessage(body.error || 'Could not start the payment. Please try again.');
        setStatus('idle');
        return;
      }
      const phone = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
      const rzp = new window.Razorpay({
        key: body.key,
        order_id: body.order_id,
        amount: body.amount,
        currency: body.currency,
        name: 'RevenueOne HQ',
        description: 'Property Sales Strategy Call',
        prefill: { name: f.name.trim(), email: f.email.trim(), contact: `+91${phone}` },
        theme: { color: '#FF8A3D' },
        // Show UPI first: a scannable QR code on computers, UPI apps on phones.
        config: {
          display: {
            blocks: { upi: { name: 'Pay using UPI', instruments: [{ method: 'upi' }] } },
            sequence: ['block.upi'],
            preferences: { show_default_blocks: true },
          },
        },
        modal: {
          ondismiss: () => {
            setStatus((s) => (s === 'verifying' ? s : 'idle'));
            setMessage((m) => m || 'Payment was not completed. You can try again whenever you’re ready.');
          },
        },
        handler: async (r) => {
          setStatus('verifying');
          const v = await postJSON('api/verify-payment.php', {
            order_id: r.razorpay_order_id, payment_id: r.razorpay_payment_id, signature: r.razorpay_signature,
          }).catch(() => ({ ok: false, body: {} }));
          if (v.ok && v.body.ok) {
            window.location.href = `thank-you.html?razorpay_payment_id=${encodeURIComponent(r.razorpay_payment_id)}`;
          } else {
            setStatus('idle');
            setMessage(`We received a payment but could not confirm it here. Please keep your payment ID (${r.razorpay_payment_id}) and contact us.`);
          }
        },
      });
      rzp.on('payment.failed', (r) => {
        setMessage(`Payment failed: ${r?.error?.description || 'please try again.'}`);
      });
      setStatus('paying');
      track('InitiateCheckout', { value: body.amount / 100, currency: body.currency });
      rzp.open();
    } catch (err) {
      setStatus('idle');
      setMessage('Could not reach the payment service. Please check your internet connection and try again.');
    }
  }

  const busy = status !== 'idle';
  const label = { idle: null, starting: 'Starting secure checkout…', paying: 'Complete payment in the Razorpay window…', verifying: 'Confirming your payment…' }[status];
  const err = (k) => errors[k] && <span className="bf-err" id={`bf-${k}-err`}>{errors[k]}</span>;
  const aria = (k) => ({ id: `bf-${k}`, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `bf-${k}-err` : undefined });

  return (
    <form className="bf" onSubmit={onSubmit} noValidate>
      <div className="bf-seg" role="radiogroup" aria-label="I am the">
        {ROLES.map((r) => (
          <button type="button" key={r} role="radio" aria-checked={f.role === r} className={f.role === r ? 'on' : undefined}
            onClick={() => setF((p) => ({ ...p, role: r }))}>{r}</button>
        ))}
      </div>

      <label className="bf-f"><span>Full name</span>
        <input {...aria('name')} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your full name" />{err('name')}</label>
      <label className="bf-f"><span>Email</span>
        <input {...aria('email')} type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />{err('email')}</label>
      <label className="bf-f"><span>WhatsApp number</span>
        <span className="bf-tel"><b aria-hidden="true">+91</b>
          <input {...aria('phone')} type="tel" inputMode="numeric" value={f.phone} onChange={set('phone')} autoComplete="tel-national" placeholder="10-digit number" /></span>{err('phone')}</label>

      <div className="bf-row">
        <label className="bf-f"><span>Project type</span>
          <select {...aria('projectType')} value={f.projectType} onChange={set('projectType')}>
            <option value="">Select</option>{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>{err('projectType')}</label>
        <label className="bf-f"><span>Project location</span>
          <input {...aria('location')} value={f.location} onChange={set('location')} placeholder="Area, city" />{err('location')}</label>
      </div>
      <div className="bf-row">
        <label className="bf-f"><span>Preferred call date</span>
          <input {...aria('date')} type="date" min={minDate || undefined} value={f.date} onChange={set('date')} />{err('date')}</label>
        <label className="bf-f"><span>Preferred time</span>
          <select {...aria('time')} value={f.time} onChange={set('time')}>
            <option value="">Select a time window</option>{TIME_WINDOWS.map((t) => <option key={t}>{t}</option>)}
          </select>{err('time')}</label>
      </div>

      <button className="btn btn-o btn-final" type="submit" disabled={busy} aria-busy={busy}>
        {label || <>Unlock My Property Sales <span className="nowrap">Strategy • ₹49</span></>}
      </button>
      <p className="bf-msg" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
