// POST /api/create-order: checks the booking form and creates a Razorpay order with the details attached.
import { CALL_PRICE_RUPEES, ROLES, PROJECT_TYPES, reply, readJson, keysReady, apiBase } from '../_razorpay.js';

const field = (o, k, max) => (typeof o[k] === 'string' ? o[k].trim().replace(/[\u0000-\u001f\u007f]/g, ' ').slice(0, max) : '');

export async function onRequestPost({ request, env }) {
  const input = await readJson(request);
  if (!input) return reply(400, { error: 'Invalid request.' });
  if (!keysReady(env)) return reply(503, { error: 'Online payment is not switched on yet. Please try again later.' });

  const role = field(input, 'role', 20);
  const name = field(input, 'name', 80);
  const email = field(input, 'email', 120);
  let phone = field(input, 'phone', 20).replace(/\D/g, '');
  const projectType = field(input, 'projectType', 40);
  const location = field(input, 'location', 120);
  const date = field(input, 'date', 10);
  if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);

  const errors = {};
  if (!ROLES.includes(role)) errors.role = 'Please choose developer or landowner.';
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Please enter a valid 10-digit WhatsApp number.';
  if (!PROJECT_TYPES.includes(projectType)) errors.projectType = 'Please choose your project type.';
  if (location.length < 2) errors.location = 'Please enter your project location.';
  const d = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!d || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) errors.date = 'Please choose a date.';
  if (Object.keys(errors).length) return reply(422, { error: 'Please check the highlighted fields.', fields: errors });

  const amount = Math.round(CALL_PRICE_RUPEES * 100);
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(2, 14);
  const rand = [...crypto.getRandomValues(new Uint8Array(3))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const payload = {
    amount,
    currency: 'INR',
    receipt: `r1_${stamp}_${rand}`,
    notes: {
      booking_for: 'Property Sales Strategy Call',
      role, name, email,
      whatsapp: `+91${phone}`,
      project_type: projectType,
      project_location: location,
      preferred_date: date,
    },
  };

  let res, order;
  try {
    res = await fetch(`${apiBase(env)}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Basic ${btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`)}` },
      body: JSON.stringify(payload),
    });
    order = await res.json().catch(() => null);
  } catch (e) {
    res = null;
  }
  if (!res || res.status !== 200 || !order || !order.id) {
    console.log('Razorpay order failed', res && res.status, order && JSON.stringify(order).slice(0, 300));
    return reply(502, { error: 'Could not start the payment. Please try again in a minute.' });
  }
  return reply(200, { key: env.RAZORPAY_KEY_ID, order_id: order.id, amount, currency: 'INR' });
}

export const onRequest = () => reply(405, { error: 'Method not allowed.' });
