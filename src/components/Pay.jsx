import { useEffect, useRef } from 'react';
import { RAZORPAY_PAYMENT_BUTTON_ID } from '../config.js';
import { track } from '../track.js';

const SLOT_ID = 'rzp-slot';

// The real Razorpay button, once Razorpay's script has drawn it.
function findRazorpayButton() {
  const slot = document.getElementById(SLOT_ID);
  if (!slot || !RAZORPAY_PAYMENT_BUTTON_ID) return null;
  return slot.querySelector('form button, form input[type="submit"], form a, .razorpay-payment-button');
}

/** Every "₹49" button on the page: opens Razorpay directly, or scrolls to the payment section. */
export function PayLink({ className, children }) {
  function onClick(e) {
    const rzp = findRazorpayButton();
    if (rzp) {
      e.preventDefault();
      track('InitiateCheckout');
      rzp.click();
    }
  }
  return <a className={`${className} js-pay`} href="#cta" onClick={onClick}>{children}</a>;
}

/** The payment spot in the final section. */
export function RazorpayButton() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!RAZORPAY_PAYMENT_BUTTON_ID || !el) return undefined;
    // Same as Razorpay's embed code: <form><script src=... data-payment_button_id=... async></script></form>
    const form = document.createElement('form');
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    script.async = true;
    script.setAttribute('data-payment_button_id', RAZORPAY_PAYMENT_BUTTON_ID);
    form.appendChild(script);
    el.appendChild(form);
    return () => { el.innerHTML = ''; };
  }, []);

  if (!RAZORPAY_PAYMENT_BUTTON_ID) {
    // Placeholder until the Razorpay button ID is added in src/config.js
    return (
      <div className="pay-slot" id={SLOT_ID}>
        <a className="btn btn-o btn-final" id="pay-placeholder" href="#cta">
          Unlock My Property Sales <span className="nowrap">Strategy • ₹49</span>
        </a>
      </div>
    );
  }
  return (
    <div
      className="pay-slot" id={SLOT_ID} ref={ref}
      onClickCapture={(e) => { if (e.nativeEvent.isTrusted) track('InitiateCheckout'); }}
    />
  );
}
