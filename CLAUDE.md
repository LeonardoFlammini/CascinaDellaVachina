# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language

- Always talk to the user in Italian.
- Always use English for everything on GitHub: commit messages, branch names, pull requests, issues and review comments.

## Project

Website of the B&B "Cascina della Vachina": a static Vue 3 SPA (`<script setup>`, Vue Router 4, Vite 8, plain JS and CSS). All UI copy, README and docs are in Italian.

## Commands

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview   # serve the build
```

There is no linter, formatter or test suite; `npm run build` is the only automated check.

## Deploy

- A push to `main` runs `.github/workflows/deploy.yml`: build (Node 20), copy `index.html` to `404.html` for SPA routing, publish to GitHub Pages (`public/CNAME` holds the domain).
- `vercel.json` rewrites all paths to `index.html` for Vercel hosting.
- `npm run deploy` publishes manually via `gh-pages`, without the `404.html` copy.
- The contact form (`ContactsView.vue`) sends through EmailJS using `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`: `.env.local` locally, repository secrets in CI.

## Architecture

**Content.** `src/config/siteConfig.js` is the source for contacts, address, hours, policies, services, attractions and gallery category order, the legal entity data (`company`: name, registered office, VAT and tax code, used by the privacy policy and footer), plus the `tel:`/`mailto:`/WhatsApp link helpers. Room data is in `src/config/rooms.js`, which drives the room list (`RoomsView.vue`), the single detail view (`RoomView.vue`, photos shown by `components/ImageCarousel.vue`) and the `/camere/<slug>` routes. Adding a room means an entry there and a folder in `public/images/rooms/<slug>/`.

Routes set `meta.title`, which a router guard copies to `document.title`. Unknown paths redirect to `/`.

**Images.** Photos are `.webp` in `public/images/` (convert new ones with `node scripts/convert-images.mjs`: max 2000 px, quality 80, deletes the originals). Code refers to them without extension through `img('hero/cancello-aperto')` from `src/utils/images.js` (`PageHeader` takes the same key as its `image` prop); the build emits them as hashed files under `assets/`. `GalleryView.vue` has its own glob. Renaming or moving a photo breaks these keys.

- The room page shows every image in their folder, `camera-<slug>-letto` first, then by the first number in the filename.
- `RoomsView.vue` picks covers by filename suffix across all of `rooms/`.
- `GalleryView.vue` builds categories from the top-level folder name (`rooms` is shown as "Camere"), ordered by `siteConfig.galleryCategories`; it skips `hero/` and drops repeated filenames.

**Styling.** `src/style.css` imports the design tokens in `src/styles/` (`colors4.css` "Blu & Ferro" as the active palette, `typography.css`, `interactions.css`); components use scoped styles with those CSS variables. Hover "float" effects (`translateY`) are only for clickable elements.

`colors.css` (green) and `colors2.css`–`colors3.css` are alternative palettes. `components/devcomponents/ColorSwitcher.vue`, mounted in `App.vue` with a `.dev-offset` spacer, swaps them at runtime. It is a preview tool shown only in dev (`import.meta.env.DEV`), though its code stays in the production bundle. A color token added to the active palette needs to be added to the other three too.

**Consent.** `CookieBanner.vue` stores consent in `localStorage`; `LocationView.vue` loads the Google Maps iframe only after separate consent. Changes to third-party services or data collection should be reflected in `PrivacyPolicyView.vue`.

## Documentation caveats

`public/images/rooms/GALLERY-GUIDE.md` and the `src/styles/README.md` design-system doc may lag behind the code (the latter still describes the old green palette). Open work is listed in `TODO.local.md`, a git-ignored file that exists only on the developer's machine.
