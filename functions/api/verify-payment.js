// POST /api/verify-payment: confirms the payment really came from Razorpay (signature check).
import { reply, readJson, keysReady, hmacHex, safeEqual } from '../_razorpay.js';

export async function onRequestPost({ request, env }) {
  const input = await readJson(request);
  if (!input) return reply(400, { ok: false, error: 'Invalid request.' });
  if (!keysReady(env)) return reply(503, { ok: false, error: 'Online payment is not switched on yet.' });
  const str = (k) => (typeof input[k] === 'string' ? input[k].slice(0, 200) : '');
  const order = str('order_id'), payment = str('payment_id'), signature = str('signature');
  if (!order || !payment || !signature) return reply(400, { ok: false, error: 'Missing payment details.' });
  const expected = await hmacHex(env.RAZORPAY_KEY_SECRET, `${order}|${payment}`);
  if (!safeEqual(expected, signature)) return reply(400, { ok: false, error: 'Payment could not be verified.' });
  return reply(200, { ok: true });
}

export const onRequest = () => reply(405, { ok: false, error: 'Method not allowed.' });
