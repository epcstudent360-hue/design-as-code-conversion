# design-as-code-conversion

RevenueOne HQ landing page for a ₹49 property sales strategy call, built from the approved design with **React** (via Vite).
Every page is pre-rendered to plain HTML at build time, so pages show instantly before JavaScript loads. Payment is an on-page booking form that opens Razorpay Checkout (UPI QR first) over the page; two small PHP files in `public/api/` create the Razorpay order and verify the payment signature. Hostinger's standard hosting runs PHP, so no extra server is needed.

## Where to change things

| What | File |
|---|---|
| YouTube video ID, Deepak's photo | `src/config.js` |
| Booking form fields and options | `src/components/BookingForm.jsx` (and the same lists in `public/api/create-order.php`) |
| Price charged | `public/api/config.php` |
| Razorpay keys | **only on the server:** `public_html/api/keys.php`, made by copying `api/keys-example.php` (never committed) |
| Meta Pixel and Google tag (added to every page) | `tracking-tags.html` |
| Landing page text: case studies, FAQ, steps, etc. | `src/content.js` |
| Landing page layout | `src/pages/Home.jsx` |
| Thank-you page | `src/pages/ThankYou.jsx` |
| Terms, Privacy, Refund, Shipping, Contact | `src/pages/Policies.jsx` |
| Page titles and descriptions | `src/pages.js` |
| Colours and styles | `src/styles.css` |
| Images, favicon, `.htaccess`, `robots.txt` | `public/` |

## Before going live

- On Hostinger, copy `public_html/api/keys-example.php` to `keys.php` and put the Razorpay Live Key ID and Key Secret in it.
- Each booking's form details appear in Razorpay under the order's **Notes** (Transactions → Orders).
- Paste the Meta Pixel and Google tag into `tracking-tags.html`.
- Fill in every yellow `[[FILL: ...]]` / `[[CHECK: ...]]` marker (in `src/pages/ThankYou.jsx` and `src/pages/Policies.jsx`).
- Add Deepak's photo to `public/assets/img/` and its file name in `src/config.js`.

## Build

Needs Node.js 20.19+ (or 22.12+).

```bash
npm install
```

```bash
npm run zip
```

This builds the site into `dist/` and makes `revenueonehq-site.zip` with `index.html` at the top level, ready to extract into Hostinger's `public_html`.
`npm run dev` starts a local preview while editing.

## Folders

- `src/`: React code, content and styles
- `public/`: files copied as-is into the site
- `scripts/prerender.mjs`: writes each page as finished HTML after the build
- `review/`: design comparison image (not part of the website)
