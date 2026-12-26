# design-as-code-conversion

RevenueOne HQ landing page for a ₹49 property sales strategy call, built from the approved design with **React** (via Vite).
Every page is pre-rendered to plain HTML at build time, so pages show instantly before JavaScript loads. Hosted free on **Cloudflare Pages**, which builds the site from this GitHub repository on every push. Payment is an on-page booking form that opens Razorpay Checkout (UPI QR first) over the page; two small Cloudflare Pages Functions in `functions/api/` create the Razorpay order and verify the payment signature.

## Where to change things

| What | File |
|---|---|
| YouTube video ID, Deepak's photo | `src/config.js` |
| Booking form fields and options | `src/components/BookingForm.jsx` (and the same lists in `functions/_razorpay.js`) |
| Price charged | `functions/_razorpay.js` |
| Razorpay keys | **only in Cloudflare:** Workers & Pages → revenueonehq → Settings → Variables and Secrets: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (type Secret). Never in this repository. |
| Meta Pixel and Google tag (added to every page) | `tracking-tags.html` |
| Landing page text: case studies, FAQ, steps, etc. | `src/content.js` |
| Landing page layout | `src/pages/Home.jsx` |
| Thank-you page | `src/pages/ThankYou.jsx` |
| Terms, Privacy, Refund, Shipping, Contact | `src/pages/Policies.jsx` |
| Page titles and descriptions | `src/pages.js` |
| Colours and styles | `src/styles.css` |
| Images, favicon, `_headers` (caching), `robots.txt` | `public/` |

## Before going live

- In Cloudflare, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` (Secret), then redeploy.
- Each booking's form details appear in Razorpay under the order's **Notes** (Transactions → Orders).
- Paste the Meta Pixel and Google tag into `tracking-tags.html`.
- Fill in every yellow `[[FILL: ...]]` / `[[CHECK: ...]]` marker (in `src/pages/ThankYou.jsx` and `src/pages/Policies.jsx`).
- Add Deepak's photo to `public/assets/img/` and its file name in `src/config.js`.

## Cloudflare Pages settings

- Framework preset: None. Build command: `npm run build`. Build output directory: `dist`. Node version comes from `.node-version`.
- Custom domain: revenueonehq.com (nameservers pointed to Cloudflare).

## Build locally

Needs Node.js 20.19+ (or 22.12+).

```bash
npm install
```

```bash
npm run build
```

`npm run dev` starts a local preview while editing (the payment functions need `npx wrangler pages dev dist` with a `.dev.vars` file, which is git-ignored).
