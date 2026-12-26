import { useEffect, useState } from 'react';
import { PayLink } from './Pay.jsx';

export function Header({ cta = 'pay' }) {
  return (
    <header className="site-header">
      <div className="wrap">
        {cta === 'pay'
          ? <a className="logo" href="#top" aria-label="RevenueOne HQ, back to top">REVENUE<span>ONE</span> HQ</a>
          : <a className="logo" href="index.html" aria-label="RevenueOne HQ home">REVENUE<span>ONE</span> HQ</a>}
        {cta === 'pay' && <PayLink className="btn btn-o btn-head">Get Strategy • ₹49</PayLink>}
        {cta === 'link' && <a className="btn btn-o btn-head" href="index.html#cta">Get Strategy • ₹49</a>}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p><b>RevenueOne HQ</b> · revenueonehq.com</p>
      <p>
        <a href="privacy.html">Privacy Policy</a> · <a href="terms.html">Terms</a> · <a href="refund.html">Refund &amp; Cancellation</a> ·{' '}
        <a href="shipping.html">Shipping &amp; Delivery</a> · <a href="contact.html">Contact</a>
      </p>
      <p>Results vary by project. Past results do not guarantee future sales.</p>
    </footer>
  );
}

export function StickyBar() {
  // Hidden while the booking form is on screen, so it never covers a field being filled in.
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const form = document.getElementById('cta');
    if (!form || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting));
    io.observe(form);
    return () => io.disconnect();
  }, []);
  return (
    <div className={hide ? 'sticky-bar is-hidden' : 'sticky-bar'} aria-hidden={hide || undefined}>
      <div className="wrap">
        <p><b>Strategy call · ₹49</b><br />Developers only</p>
        <PayLink className="btn btn-o">Get Strategy • ₹49</PayLink>
      </div>
    </div>
  );
}

// Yellow markers for details that must be filled in or checked before going live.
export const Fill = ({ children }) => <span className="fill">[[FILL: {children}]]</span>;
export const Check = ({ children }) => <span className="fill">[[CHECK: {children}]]</span>;

/** Inner pages (thank-you and policies) share this frame. */
export function DocPage({ children, cta = 'link' }) {
  return (
    <div className="page">
      <Header cta={cta} />
      <main style={{ flex: 1, background: 'var(--cream)' }}>{children}</main>
      <Footer />
    </div>
  );
}
