import Home from './pages/Home.jsx';
import ThankYou from './pages/ThankYou.jsx';
import { Terms, Privacy, Refund, Shipping, Contact } from './pages/Policies.jsx';

// Every page of the site: the file it becomes, its browser-tab title and its search description.
export const pages = {
  home: {
    file: 'index.html', Component: Home,
    title: 'RevenueOne HQ: ₹49 project sales call for developers',
    description: 'A 1-on-1 ₹49 strategy call with Deepak for property developers and landowners. Meta Ads leads that convert into site visits and sales. Not for channel partners.',
    og: true,
  },
  thankyou: { file: 'thank-you.html', Component: ThankYou, title: 'Thank you | RevenueOne HQ', description: 'Payment received. Our team will contact you within 24 hours.', noindex: true },
  terms: { file: 'terms.html', Component: Terms, title: 'Terms & Conditions | RevenueOne HQ', description: 'Terms and conditions for the RevenueOne HQ ₹49 property sales strategy call.' },
  privacy: { file: 'privacy.html', Component: Privacy, title: 'Privacy Policy | RevenueOne HQ', description: 'How RevenueOne HQ collects and uses personal information.' },
  refund: { file: 'refund.html', Component: Refund, title: 'Refund & Cancellation Policy | RevenueOne HQ', description: 'Refund and cancellation policy for the RevenueOne HQ ₹49 strategy call.' },
  shipping: { file: 'shipping.html', Component: Shipping, title: 'Shipping & Delivery Policy | RevenueOne HQ', description: 'How the RevenueOne HQ strategy call is delivered.' },
  contact: { file: 'contact.html', Component: Contact, title: 'Contact | RevenueOne HQ', description: 'Contact RevenueOne HQ.' },
};
