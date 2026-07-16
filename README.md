# Muse & Molecule

A responsive, production-oriented single-page website for Muse & Molecule, a PhD-led life science consultancy.

The site uses the supplied engraved spiral artwork as its central hero object and carries the visual language through a connected, scroll-led narrative. It is intentionally framework-free: HTML, CSS, and JavaScript only, with no build step or runtime dependency.

## Run locally

From this folder, start any static file server. For example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

For the most reliable direct preview—especially inside chat or file-preview panes—open `preview.html`. It is a completely self-contained build with the CSS, JavaScript, and hero artwork embedded.

`index.html` is the deployable multi-file version and should be opened through a static server.

After editing the deployable files, regenerate the self-contained preview with:

```bash
node scripts/build-preview.mjs
```

## Included

- Responsive desktop, tablet, and mobile layouts
- Transparent WebP and PNG versions of the supplied hero artwork
- Editorial hero composition with subtle pointer and scroll response
- Animated page progress and visual thread connecting the sections
- Reveal motion, service interactions, and process-line animation
- Accessible mobile navigation, focus states, semantic headings, and skip link
- `prefers-reduced-motion` support
- Contact form that prepares an email in the visitor’s mail application
- Social-sharing preview image and favicon
- No third-party scripts, fonts, analytics, or external asset requests

## Main files

- `preview.html` — self-contained preview-safe build

- `index.html` — content and page structure
- `styles.css` — responsive design system and motion
- `script.js` — navigation, scroll effects, reveals, and contact behavior
- `scripts/build-preview.mjs` — regenerates the self-contained preview from the deployable files
- `assets/hero-object.webp` — primary transparent hero asset
- `assets/hero-object-720.webp` — mobile-optimized hero asset
- `assets/hero-object.png` — transparent fallback/source asset
- `assets/alexis-dispensa.png` — founder portrait sourced from the original Muse & Molecule site
- `assets/social-preview.jpg` — 1200 × 630 social preview

## Before publishing

1. Confirm that `alexisndispensa@gmail.com` is the correct public address. It appears in the contact link and the form’s `data-recipient` attribute in `index.html`.
2. Decide whether the mail-app contact experience is sufficient. For server-side delivery, connect the form to the chosen CRM, form service, or application endpoint and update the submit handler in `script.js`.
3. Approve the final service language, engagement descriptions, and perspective copy.
4. Confirm commercial usage and any required credit for the supplied artwork. See `ASSET-NOTES.md`.
5. Add the production domain, canonical URL, analytics, privacy policy, cookie handling, and organization-specific social metadata where required.

## Verified layouts

The corrected package was visually and functionally checked in Chromium at 1280 × 720, 1440 × 900, and 390 × 844, including the mobile menu, anchor navigation, image loading, reveal states, reduced-motion behavior, and horizontal overflow.
