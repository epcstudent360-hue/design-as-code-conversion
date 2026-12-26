import { useEffect } from 'react';
import { DocPage, Fill, Check } from '../components/Layout.jsx';
import { track } from '../track.js';

const EMAIL = <Fill>support email address</Fill>;
const PHONE = <Fill>phone / WhatsApp number</Fill>;

export default function ThankYou() {
  // Count the ₹49 sale in Meta Pixel / Google tag: once per payment, only if they are installed.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const payId = q.get('razorpay_payment_id') || q.get('payment_id');
    const key = 'r1_paid_' + (payId || 'visit');
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch (e) { /* private mode: still count it */ }
    track('Purchase', { value: 49, currency: 'INR', ...(payId ? { transaction_id: payId } : {}) });
  }, []);

  return (
    <DocPage cta="none">
      <section className="ty-hero">
        <div className="in">
          <div className="ty-check" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#FF8A3D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <p style={{ color: 'var(--orange)', fontWeight: 600, fontSize: 12, letterSpacing: '.18em' }}>PAYMENT RECEIVED</p>
          <h1>Thank you. Your ₹49 strategy call is confirmed.</h1>
          <p className="sub">Our team will contact you within 24 hours to fix a date and time for your call with Deepak.</p>
        </div>
      </section>
      <article className="doc">
        <h2 style={{ marginTop: 0, fontSize: 'clamp(22px,3vw,30px)' }}>What happens next</h2>
        <ol className="next">
          <li><span className="n">01</span><div><h3>Check your receipt</h3><p>Razorpay sends a payment receipt to the email or phone number you entered while paying.</p></div></li>
          <li><span className="n">02</span><div><h3>We contact you within 24 hours</h3><p>Our team will contact you on the phone number you entered while paying, to fix a date and time for your call. <Check>by phone call, WhatsApp, or both?</Check></p></div></li>
          <li><span className="n">03</span><div><h3>Speak with Deepak</h3><p>One-on-one, about your project and your buyers. Keep your inventory, pricing and current marketing details handy.</p></div></li>
          <li><span className="n">04</span><div><h3>Leave with a plan</h3><p>Clear next steps to market your project and bring in buyers.</p></div></li>
        </ol>
        <h2>Haven’t heard from us in 24 hours?</h2>
        <p>Email {EMAIL} or call / WhatsApp {PHONE}, and mention the payment ID from your Razorpay receipt.</p>
        <a className="back" href="index.html">← Back to RevenueOne HQ</a>
      </article>
    </DocPage>
  );
}
