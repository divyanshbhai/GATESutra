# GATE Sutra — website starter

A lightweight, static-first storefront front end for GATE Sutra. It is designed to deploy on Vercel without a database, server, or paid website builder.

## What's included

- `index.html`, `styles.css`, `brand.css`, `app.js`: responsive website with subject filters, search, product detail dialogs, free-resource section, approach section and FAQs.
- `assets/`: generated GATE Sutra emblem and favicon.
- `pdf-template.html` + `pdf-template.css`: reusable A4 print template using the same brand palette and typography as the website.
- `brand.css`: shared colour and font tokens for consistent web/PDF branding.

## Important before launch

This is a **design and front-end starter**, not a live checkout system. All catalogue entries are illustrative placeholders. Products are deliberately marked as in preparation. No payment is being accepted.

Before selling:
1. Replace draft product copy and indicative prices in `app.js` with the final, verified product details.
2. Finish each PDF, proofread formulas/answers, and add sample pages/previews.
3. Add the actual Instamojo payment URL for each product and implement a clear checkout action in the product dialog/card. Do not publish a Buy button until the link has been tested end-to-end.
4. Add a real contact email, privacy notice, terms, refund/correction policy and delivery information.
5. Confirm that all diagrams, examples and question content are original or used with permission. Do not imply affiliation with IITs, IISc or the official GATE organising institutes.

## Preview locally

No build step is needed. Open `index.html` in a browser. For a local server on a Mac, from this folder run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Vercel

### Option A — GitHub (recommended for ongoing edits)
1. Create a new GitHub repository, e.g. `gate-sutra-site`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In Vercel, choose **Add New → Project**, import the repository, and deploy.
4. No framework preset or build command is required for this static site. Vercel will provide a `*.vercel.app` URL.
5. Every future push to the connected branch will trigger a new deployment.

### Option B — Vercel Drop
Use Vercel's current Drop workflow if available in your account: upload this project folder or a ZIP. For repeat updates, GitHub is easier to maintain.

Official Vercel deployment guide: https://vercel.com/docs/deployments

## Edit products

Open `app.js` and edit the `products` array near the top. Each item has:
- `id`, `subject`, `number`, `title`, `description`, `level`, `status`
- `price` — currently marked as planned/indicative
- `checkoutUrl` — blank until a tested payment link exists

## Edit PDF resources

Open `pdf-template.html`, duplicate a `.page` section for additional pages, replace all bracketed guidance, and print/export to PDF using A4 paper size and 100% scale. Keep the shared colours and typography in `brand.css` to preserve the GATE Sutra identity.
