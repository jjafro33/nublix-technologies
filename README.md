# Nublix Tech website

Vite site with GSAP, ScrollTrigger and Three.js, plus a Vercel serverless function for the enquiry form.

## Run
    npm install
    npm run dev      # local development
    npm run build    # output in dist/
    npm test         # tests for the enquiry API

## Add your real content (src/data/site.js)
- `company.email` is set; add `company.phone` when you have a number to show.
- `projects`: real projects only (name, category, description, image, url). Screenshots go in `public/projects/`. JJ Moviez, Nuble Gamez and JJ Muzix have no link yet; add `url` when you have it.
- Services, prices, team, process and form options are all in the same file.

## Deploy on Vercel
1. Push this folder to GitHub and import it in Vercel (framework: Vite).
2. Add environment variables (Settings > Environment Variables):
   - `RESEND_API_KEY`: from resend.com
   - `ENQUIRY_TO_EMAIL`: the inbox that receives enquiries
   - `ENQUIRY_FROM_EMAIL` (optional): needs a domain verified in Resend
3. `public/og.png` (link preview) is already generated from your banner.

Until the variables are set, the form tells visitors honestly that the enquiry was not sent.

## Payments
No payment gateway is included, on purpose. When you add one (for example Razorpay), create orders and verify payment signatures in a new `api/` function using server-side secrets, and never trust the browser's "paid" status.

## Motion
- Smooth scrolling: Lenis (`src/scripts/motion.js`). Disabled when the visitor prefers reduced motion.
- Intro curtain: shown once per visit (`src/scripts/preloader.js`, flag set by `public/preload.js`).
- Showreel scene ("Watch an idea become a product") is an SVG scrubbed by scroll; its markup is `filmScene()` in `src/templates/page.js`.

## Hero rendering
`src/scripts/hero3d.js` renders the logo as 3D blocks with bloom, a moving light sweep, depth-of-field dust and a shader backdrop. The block layout comes from `src/scripts/logo-mask.js` (a bitmap of the logo). If bloom cannot start on a device, it falls back to a plain render.
