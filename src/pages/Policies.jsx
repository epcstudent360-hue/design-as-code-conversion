// Policy pages. Yellow [[FILL]] / [[CHECK]] markers must be completed or checked before going live.
import { DocPage, Fill, Check } from '../components/Layout.jsx';

const EMAIL = <Fill>support email address</Fill>;
const PHONE = <Fill>phone / WhatsApp number</Fill>;
const BUSINESS = <>RevenueOne HQ (<Fill>legal name of the business or owner, e.g. sole proprietor’s full name</Fill>)</>;
const CALL_MODE = <Check>online on Google Meet / Zoom / phone. Choose one</Check>;

function Doc({ title, children }) {
  return (
    <DocPage>
      <article className="doc">
        <h1>{title}</h1>
        <p className="updated">Last updated: <Check>26 December 2026, change to the date you publish</Check></p>
        {children}
        <a className="back" href="index.html">← Back to RevenueOne HQ</a>
      </article>
    </DocPage>
  );
}

export function Terms() {
  return (
    <Doc title="Terms & Conditions">
      <p>These terms apply when you use revenueonehq.com or pay for a strategy call. The website and service are run by {BUSINESS}, <Fill>business address</Fill> (“we”, “us”). By paying, you agree to these terms.</p>
      <h2>1. The service</h2>
      <p>For ₹49 you get one private, one-on-one Property Sales Strategy Call with Deepak, held {CALL_MODE} and lasting about <Fill>call length, e.g. 30 minutes</Fill>. On the call we discuss your inventory and pricing, your buyers, Meta Ads, creatives and how your team handles enquiries.</p>
      <h2>2. Who can book</h2>
      <p>The call is only for property developers and landowners selling their own projects. It is not for channel partners, brokers or property agents, or for people selling someone else’s project. If a booking does not meet this, we may cancel it and refund the ₹49.</p>
      <h2>3. Payment</h2>
      <p>The price is ₹49 <Check>inclusive of all taxes? Confirm, and add your GSTIN here if you have one</Check>. Payments are processed by Razorpay. We do not see or store your card, UPI or bank details.</p>
      <h2>4. Scheduling</h2>
      <p>After payment, our team will contact you within 24 hours to fix a date and time. If you need to change the time, contact us before the call. See our <a href="refund.html">Refund &amp; Cancellation Policy</a> and <a href="shipping.html">Shipping &amp; Delivery Policy</a>.</p>
      <h2>5. No guarantee of results</h2>
      <p>The call gives you advice and a suggested plan. Results vary by project. Past results shown on this website do not guarantee future sales, leads or site visits. Any decision you take after the call is yours.</p>
      <h2>6. Our content</h2>
      <p>The text, design and images on this website belong to us or are used with permission. Please don’t copy them without our written consent.</p>
      <h2>7. Limit of liability</h2>
      <p>To the extent the law allows, our total liability for the call is limited to the amount you paid for it. <Check>ask a lawyer or CA to confirm this wording is right for you</Check></p>
      <h2>8. Governing law</h2>
      <p>These terms are governed by the laws of India. Any dispute will be handled by the courts of <Fill>your city, e.g. Bengaluru</Fill>.</p>
      <h2>9. Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version.</p>
      <h2>10. Contact</h2>
      <p>Email {EMAIL} or call / WhatsApp {PHONE}. More details are on our <a href="contact.html">Contact page</a>.</p>
    </Doc>
  );
}

export function Privacy() {
  return (
    <Doc title="Privacy Policy">
      <p>This policy explains what personal information {BUSINESS} collects through revenueonehq.com and how we use it.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Details you give in the booking form:</b> whether you are a developer or landowner, your name, email address, WhatsApp number, project type and location, and your preferred call date and time. These are stored with your payment in our Razorpay account so we can contact you.</li>
        <li><b>Payment details:</b> Razorpay processes the payment and shares the transaction details with us. We never receive your full card, UPI or bank details.</li>
        <li><b>Details you share with us:</b> on the phone, WhatsApp, email or during the call, such as information about your project.</li>
        <li><b>Website usage data:</b> we use the Meta Pixel and Google tag <Check>delete this line if you do not install them</Check>. These use cookies and similar technology to measure visits and ad results, and to show our ads to people who visited this website.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To contact you, schedule your call and hold it.</li>
        <li>To send receipts, handle refunds and answer your questions.</li>
        <li>To measure and improve our website and advertising.</li>
        <li>To meet legal, tax and accounting duties.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>We do not sell your personal information. We share it only with services that help us run this business, such as Razorpay (payments), Meta and Google (advertising and measurement), our website host, and our call and messaging tools, or when the law requires it.</p>
      <h2>How long we keep it</h2>
      <p>We keep your details only as long as needed for the purposes above, or as long as the law requires (for example, for tax records).</p>
      <h2>Your choices and rights</h2>
      <p>You can ask us to show, correct or delete your personal information, or withdraw your consent, by emailing {EMAIL}. You can also block or delete cookies in your browser settings. <Check>confirm this meets the Digital Personal Data Protection Act, 2023 for your business</Check></p>
      <h2>Grievance contact</h2>
      <p><Fill>name of the person who handles privacy complaints</Fill>, {EMAIL}. We aim to reply within <Fill>number of days, e.g. 7</Fill> days.</p>
    </Doc>
  );
}

export function Refund() {
  return (
    <Doc title="Refund & Cancellation Policy">
      <p>This policy covers the ₹49 Property Sales Strategy Call sold by {BUSINESS}.</p>
      <h2>Not happy? Your ₹49 comes back</h2>
      <p>If you are not happy with the call, tell us within <Fill>number of days after the call, e.g. 7</Fill> days of the call by email at {EMAIL} or WhatsApp at {PHONE}, with your Razorpay payment ID. We will refund the full ₹49.</p>
      <h2>Cancelling before the call</h2>
      <p>You can cancel any time before your call is held and get a full refund. To cancel, contact us using the details above. <Check>are you happy to refund every cancellation before the call?</Check></p>
      <h2>If we can’t hold the call</h2>
      <p>If we are unable to schedule or hold your call, we will refund the full ₹49.</p>
      <h2>Bookings that don’t fit</h2>
      <p>The call is only for developers and landowners selling their own projects. If a channel partner, broker or agent books, we may cancel the booking and refund the ₹49.</p>
      <h2>Missed calls</h2>
      <p>If you miss the agreed time, contact us and we will try to fix a new time. <Check>your rule for no-shows, e.g. one free reschedule</Check></p>
      <h2>How refunds are paid</h2>
      <p>Approved refunds go back to the original payment method through Razorpay. We start the refund within <Fill>number of working days, e.g. 2</Fill> working days of approval. Your bank may then take <Check>5–7 working days; confirm with your Razorpay settings</Check> to show it in your account.</p>
    </Doc>
  );
}

export function Shipping() {
  return (
    <Doc title="Shipping & Delivery Policy">
      <p>{BUSINESS} sells a service, not a physical product. Nothing is shipped to you.</p>
      <h2>How the service is delivered</h2>
      <p>The ₹49 Property Sales Strategy Call is delivered as a one-on-one call with Deepak, held {CALL_MODE}.</p>
      <h2>When it is delivered</h2>
      <ul>
        <li>After your payment, our team will contact you within 24 hours on the phone number you entered while paying.</li>
        <li>Together we fix a date and time for the call. Calls are usually held within <Fill>number of days, e.g. 3–5</Fill> days of payment, depending on your availability.</li>
        <li>We send you the call details by <Check>WhatsApp / email / SMS</Check> before the call.</li>
      </ul>
      <h2>If you don’t hear from us</h2>
      <p>If no one has contacted you within 24 hours of payment, email {EMAIL} or call / WhatsApp {PHONE} with your Razorpay payment ID.</p>
    </Doc>
  );
}

export function Contact() {
  return (
    <Doc title="Contact us">
      <p>Questions about the strategy call, a payment or a refund? Reach us here.</p>
      <h2>RevenueOne HQ</h2>
      <ul>
        <li><b>Operated by:</b> <Fill>legal name of the business or owner</Fill></li>
        <li><b>Address:</b> <Fill>full business address with PIN code</Fill></li>
        <li><b>Email:</b> {EMAIL}</li>
        <li><b>Phone / WhatsApp:</b> {PHONE}</li>
        <li><b>Hours:</b> <Fill>e.g. Monday to Saturday, 10 am to 7 pm IST</Fill></li>
        <li><b>Website:</b> revenueonehq.com</li>
      </ul>
      <p>For payment questions, please mention the payment ID from your Razorpay receipt.</p>
    </Doc>
  );
}
