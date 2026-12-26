# design-as-code-conversion

RevenueOne HQ landing page for a ₹49 property sales strategy call, built from the approved design with **React** (via Vite).
Every page is pre-rendered to plain HTML at build time, so the finished site is just static files: it runs on basic Hostinger hosting with no server, and shows instantly before JavaScript loads.

## Where to change things

| What | File |
|---|---|
| Razorpay button ID, YouTube video ID, Deepak's photo | `src/config.js` |
| Meta Pixel and Google tag (added to every page) | `tracking-tags.html` |
| Landing page text: case studies, FAQ, steps, etc. | `src/content.js` |
| Landing page layout | `src/pages/Home.jsx` |
| Thank-you page | `src/pages/ThankYou.jsx` |
| Terms, Privacy, Refund, Shipping, Contact | `src/pages/Policies.jsx` |
| Page titles and descriptions | `src/pages.js` |
| Colours and styles | `src/styles.css` |
| Images, favicon, `.htaccess`, `robots.txt` | `public/` |

## Before going live

- Add the Razorpay Payment Button ID (`pl_...`) in `src/config.js`.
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
