# SmartReview

One website, many businesses. Each gets its own page (`/royal-restaurant`), QR code and A5 standee.

## Architecture
```
src/data/businesses.js  (published, everyone sees it)
        +
localStorage            (your unpublished changes, this browser only)
        =
useBusinesses()  ->  /:slug feedback page, /admin, QR, standee
```
No server, no database. Customer feedback is not stored or sent anywhere.

## Folder structure
```
src/
  config.js        live URL, contact details, prices  <- edit first
  data/            businesses.js
  components/      Standee, BusinessLogo, Modal, PhoneMockup, Brand, Loader
  pages/           Landing, Feedback, NotFound
  pages/admin/     AdminLayout, Dashboard, BusinessForm, QrGenerator, StandeePage
  hooks/           useBusinesses, useSeo
  utils/           business, draft, browser, site
  styles/          base, landing, feedback, admin, print
  App.jsx  main.jsx
```

## Dependencies and local run
Needs Node.js 20 or 22 (LTS). Dependencies: react, react-dom, react-router-dom, framer-motion,
lucide-react, qrcode.react, vite, @vitejs/plugin-react.

```bash
npm install
npm run dev      # http://localhost:5173  (admin at /admin)
npm run build    # production build in dist/
npm run preview
```

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New > Project**, import it, framework **Vite**, then **Deploy**.
3. Copy your production address and put it in `src/config.js`:
   `export const SITE_URL = 'https://your-project.vercel.app';`
4. Commit and push. QR download and printing are now unlocked.
5. Open `/royal-restaurant` and refresh. `vercel.json` prevents the 404.

Vercel's free Hobby plan is for **non-commercial use only**. Move to Pro before selling.
If you want a custom domain, set it up **before** printing any standee.

## Add a restaurant
1. Open `/admin` (do this on your live site or locally) > **Add business**.
2. Fill the form. The slug becomes the page address and cannot be changed later.
3. **Google Review URL:** the owner opens their Google Business Profile, chooses
   **Ask for reviews** and sends you the link. Paste it.
4. Click **Publish: download businesses.js**.
5. Replace `src/data/businesses.js` with the downloaded file (check it is not saved as
   `businesses (1).js`), commit and push.
6. Wait for Vercel to redeploy, then refresh `/admin`. The status shows **Published**.

Editing and deleting follow the same publish steps. A new QR is not needed after editing,
because the QR only holds the page address.

## QR and standee
1. `/admin` > **Generate QR Code** next to the business.
2. **Download QR PNG** for your own designs.
3. **Print QR standee** > **Print Standee**. Choose A5, margins None, scale 100%,
   Background graphics on. "Save as PDF" gives a file for a print shop.
4. Scan the **printed** sample with two phones before handing it over.

## Stay within Google's rules
[Google's policy](https://support.google.com/contributionpolicy/answer/7400114) does not allow:
rewards for reviews, asking only happy customers, pressuring people to review while on the
premises, or requesting specific content.
- Keep the standee optional. Tell staff not to push or watch customers while they write.
- Never offer a discount or free item for a review.
- A ready-made draft could be seen as shaping content. You can untick
  **Offer customers a review draft** for any business.

## Pitching to owners
Show the demo on your phone with **their** name and logo already added.

> "Sir, happy customers often mean to leave a review and then forget. This standee lets
> anyone open your review page in one scan. Every customer gets the same button, so it stays
> honest and within Google's rules. Can I keep one on your counter for a week?"

Promise only what it does: an easier way to ask. Do not promise more stars, a number of
reviews, private complaint collection or analytics.

## Limits of this version
- `/admin` has no password. Anyone who knows the address can open it and see your client list;
  their changes stay in their own browser and do not affect your site.
- Admin changes do not sync between devices.
- Contact form opens WhatsApp or email; set `CONTACT` in `src/config.js`.
- Prices in `PLANS` are placeholders.
