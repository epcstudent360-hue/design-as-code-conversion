// Sends an event to the Meta Pixel / Google tag, only if they have been installed.
export function track(name, params) {
  if (typeof window === 'undefined') return;
  try { if (typeof window.fbq === 'function') window.fbq('track', name, params); } catch (e) { /* ignore */ }
  try {
    if (typeof window.gtag === 'function') {
      const g = { InitiateCheckout: 'begin_checkout', Purchase: 'purchase', ViewContent: 'view_item' }[name] || name;
      window.gtag('event', g, params);
    }
  } catch (e) { /* ignore */ }
}
