# design-as-code-conversion

RevenueOne HQ landing page for a ₹49 property sales strategy call, built from the approved design as plain HTML, CSS and JavaScript (no frameworks, no server). It runs on basic Hostinger hosting.

## Folders

- `site/`: the website. Everything inside this folder goes into Hostinger's `public_html`.
  - `index.html`: landing page
  - `thank-you.html`: page buyers land on after paying (set as the Razorpay redirect)
  - `terms.html`, `privacy.html`, `refund.html`, `shipping.html`, `contact.html`: policy pages
  - `assets/`: styles, script, fonts and compressed images
- `review/`: a comparison image used while checking the design (not part of the website)

## Before going live

- Paste the Razorpay Payment Button code where `index.html` says `RAZORPAY PAYMENT BUTTON: PASTE HERE`.
- Paste the Meta Pixel and Google tag where each page says `PASTE HERE`.
- Fill in every yellow `[[FILL: ...]]` / `[[CHECK: ...]]` marker on the policy and thank-you pages.
- Add the photo of Deepak (see the comment above "Your photo" in `index.html`).

## Making the upload ZIP

Zip the contents of `site/` (not the folder itself), so `index.html` sits at the top level of the ZIP:

```bash
cd site && zip -r -X ../revenueonehq-site.zip .
```
