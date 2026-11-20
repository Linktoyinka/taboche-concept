# Taboche Technology concept rebuild

A rebuild of ttltech.ca in plain HTML, CSS and JavaScript, keeping Taboche's colours, logo, fonts (Bebas Neue and Montserrat), photos and product catalogue.

## Folders
- `site/` is the finished website. This is the folder you deploy.
- `src/` holds the hand-written page bodies (home, services, payment integration). `build.js` adds the shared header and footer and generates inventory.html, the 8 category pages and the 9 brand pages from the product data. Run `node build.js` after any change.
- Every URL from the current ttltech.ca sitemap exists here with the same file name, title and description, and each page has a canonical link to its ttltech.ca address.
- `original/` is a copy of the current ttltech.ca pages and images, for reference only.

## What is new compared with ttltech.ca
- Home page rebuilt: hero with their tagline, brand strip, 8 service cards, "solutions by business" tabs (retail, restaurant, market, wholesale, office), photo category grid, payment integration feature, 4-step process, about section, FAQ, and a contact section with map.
- One searchable product catalogue for all 55 products instead of 8 separate pages, with category filters, quick view, brochure downloads (linked to their live PDFs) and a quote list that carries into the contact form.
- A proper services page with an anchor for each of the 8 services (the current site sends every service card to one page).
- Payment integration page rebuilt.
- Works on phones; images compressed (the whole site is about 3 MB instead of more than 10 MB of images).

## Safety built in
- A yellow bar on every page says it is a design concept by Abdullahi Afolabi and links to the official site.
- Every page has a canonical link to the matching ttltech.ca page, so search engines treat ttltech.ca as the original.
- The contact form is not connected to their inbox; it shows a message instead of sending.

## Deploy to Vercel (you run these; they need your Vercel login)
1. Open PowerShell in this folder's `site` subfolder.
2. Sign in once: `npx vercel login`
3. Deploy: `npx vercel --prod`
   - When asked, choose your account, say no to linking an existing project, and name it `taboche-concept`.
4. Vercel prints the live link, for example https://taboche-concept.vercel.app
5. Tell me the link. I will put it into the Taboche email (it has a https://taboche-concept.vercel.app placeholder) and run PageSpeed on it.
