// Shared helpers for the payment endpoints (Cloudflare Pages Functions).
// The Razorpay keys are NOT in this code. They are set in the Cloudflare dashboard:
// Workers & Pages > this project > Settings > Variables and Secrets
//   RAZORPAY_KEY_ID      e.g. rzp_live_XXXXXXXXXXXXXX
//   RAZORPAY_KEY_SECRET  (add it as type "Secret")

export const CALL_PRICE_RUPEES = 49; // also update the "₹49" wording on the page if you change this

export const ROLES = ['Developer', 'Landowner'];
export const PROJECT_TYPES = ['Plotted development', 'Independent villa', 'Apartment', 'Commercial building', 'Other'];

export function reply(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

export async function readJson(request) {
  const text = await request.text();
  if (text.length > 20000) return null;
  try {
    const data = JSON.parse(text);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export const keysReady = (env) => Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

// Only used by local tests on a developer machine; never set it in Cloudflare.
export const apiBase = (env) => (env.TEST_RAZORPAY_API_BASE || 'https://api.razorpay.com/v1').replace(/\/$/, '');

export async function hmacHex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
