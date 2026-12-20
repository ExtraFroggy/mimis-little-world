# Changelog

All notable changes to Her Little World. Versioning: git tags `vX.Y.Z`.

## v0.3.3 — installable app, cat of the day & birthday banners

- **Installable on her phone** 📱: `manifest.webmanifest`, app icons
  (192/512/maskable/apple-touch), iOS meta tags, and an offline service
  worker (`sw.js`). Pages are network-first (always fresh) with a cached
  fallback; assets are cache-first and refresh in the background. She can
  "add to home screen" and the site opens like an app, even offline.
- **Cat of the day** ⭐ on the cats page: a deterministic daily pick with
  photo, fun fact and a link to that cat's card.
- **Birthday banner** 🎂 on every page when it's her or a cat's birthday,
  with confetti and a dismiss button that remembers for the day.
- **Photo caption editing** 📸 in the phone editor: caption, place and
  album for every gallery photo.
- **Soft page fade** between pages (disabled for reduced-motion users).
- **Per-page emoji favicons** (🐱 on cats, 🧶 on crochet, 💪 on gym…).

## v0.3.2 — search palette, focus trap & finishing touches

- **Search palette upgrades** 🔍:
  - every page of the site is now a result too (typing "travels" or
    "gym" jumps straight to that page, and exact page names come first)
  - matches are highlighted inside results
  - ↑/↓ moves through results, Enter opens the selected one
  - recent searches (last 5) are remembered and shown as chips when
    the box is empty
- **Focus trap** for every modal, lightbox and the search palette: Tab
  cycles inside the open overlay instead of escaping behind it.
- Modal close helpers now only act when that modal is actually open (so
  Escape can't clear the scroll lock of a different overlay).
- **Print your recipe** 🖨: the recipe modal has a print button and a
  dedicated print stylesheet that prints just the recipe card.
- **Editor import/restore** 📥: paste an exported `data.js` (or plain
  JSON) or pick the file, and replace everything in one go — with
  validation so a bad paste can't wipe the site data.
- **Per-page SEO meta**: every page now has its own title, description,
  `og:title`/`og:description`/`og:site_name` and Twitter card tags
  instead of sharing the home page's.
- **Cute 404 page** (`404.html`) with a way back home, plus `noindex`.

## v0.3.1 — hotfix: never a blank page again

- **Fixed the blank-page bug** 🔧. On days when a birthday countdown reaches 0
  (like Miso's on Dec 20), an unprotected `sessionStorage` read in
  `tickCountdowns()` threw a `SecurityError` in browsers/previews that block
  site storage. That aborted the rest of the boot sequence *before* the
  scroll-reveal observer was set up — so every `.reveal` section stayed at
  `opacity: 0` and pages looked empty (only the marquee, hard-coded cards and
  floating buttons remained).
  - Every storage access (including `sessionStorage`) is now wrapped safely,
    and saved data falls back to an in-memory store when storage is blocked —
    gym logs, guestbook notes, hearts, routines and the rest keep working
    for the visit instead of silently failing.
  - Scroll-reveal is now progressive enhancement: content is **visible by
    default** and is only hidden for the animation after JS has armed the
    observer (`html.js-reveal`). Reduced motion, a missing
    `IntersectionObserver`, a silent observer or an uncaught script error all
    reveal everything instead of leaving it hidden.
  - The boot sequence is isolated per feature (`boot()`): if one feature
    fails, the rest of the site still renders.
  - A corrupt/partial editor override now falls back to `data.js` instead of
    breaking the script; editor `sessionStorage` calls are guarded too.
  - Regression-tested across all 19 pages with storage blocked, without
    `IntersectionObserver`, with reduced motion, and with an intentionally
    sabotaged boot feature.

## v0.3.0 — search, polish & editor upgrade

- **Global search** 🔍 — nav button (or Ctrl/⌘+K) searches every section:
  cats, journal, projects, hobbies, watching, books, shopping, clothing,
  meals, gym milestones, apartment rooms, trips, photos and love letters.
- Reading progress bar, back-to-top button, footer "share this page" button
  (Web Share API with clipboard fallback), and a skip-to-content link.
- Version stamp in the footer (`v0.3.0 ♡`).
- **Gym calendar** — current month view with logged workout days ♡.
- **Clothing category filters** — second filter row by category
  (dresses, knitwear, handmade…) on top of the status filter.
- **Cat deep links** — `cats.html#cat-miso` opens that cat's biography.
- Lightbox shows "photo X of Y" and a "save this photo" link.
- Modals now move focus inside when opened and restore it on close;
  sparkle/confetti animations respect `prefers-reduced-motion`.
- Every page gets a proper `<h1>` (visually hidden on subpages), modal
  images have meaningful alt text, Unsplash preconnect added, and a
  `<noscript>` note explains the JS requirement.
- **Editor upgrade** (`edit.html`) — set the hero photo/caption and
  Etsy/Ko-fi/Instagram/Pinterest links, edit existing cats (name, title,
  fun fact, bio, delete), and delete journal posts.
- Added `robots.txt`.

## v0.2.1 — fix & tidy pass

- Fixed stray duplicate `</main>` on `guestbook.html` (invalid HTML from the v0.2 page split).
- Fixed broken Prague travel photo (404 → valid Charles Bridge photo).
- Fixed pantry "add item" form being bound once per re-render, which added duplicates after using the running-low list.
- Gym: logging a workout now ticks today's weekday on the weekly split, and ticking split days updates the weekly session counter — the two always agree now.
- Journal reader modal now sets proper image alt text.
- Map pins get `aria-label`s; quiz score line resets on retake.
- Removed invalid CSS rule (`.quiz-opts button{q:none}`), dead code (unused shopping hash handler, unused `currentRoom`), and a redundant music-button toggle.
- Apartment header chips now have a single shared renderer (no duplicated code), fixing a latent bug where the wishlist-remaining count referenced an out-of-scope room variable.
- Mobile nav: theme switcher + hamburger no longer fight for the same margin.
- Editor page: themed to match the site's pink/purple choice, plus a "back to the site" link on the lock screen.
- Footers on all pages now link the full sitemap (hobbies, clothes, gym, home, travels, guestbook).
- README updated for the v0.2 two-theme reality; added this changelog.

## v0.2.0 — multi-page, travels map, clothing boards

- Split the single page into separate pages per section; home (`index.html`) is introduction-only (hero, about, get-to-know-me, explore hub).
- Themes reduced to pink (Strawberry Milk) and purple (Lavender Dream) only.
- Travels: Europe-first with Asia & Africa tabs, region filter, and a cutesy pastel pins map projected from real lat/lon; 17 trips with tips.
- Clothing: dedicated page with outfit inspo boards (photo + piece breakdowns with shop links), mood board, wardrobe & wishlist.
- Branch: `v0.2-pages-themes-travels-clothing`.

## v0.1.0 — first release

- Single-page whimsy scrapbook: hero, about, cats (with petting game), journal, crochet/knitting (row counter, yarn stash, commissions), hobbies (rollerskating, journaling, drawing, painting), watching, books, shopping, skincare routine, diet & meal planner, gym progress, apartment tour, fridge & pantry, gallery, travels, romantic extras (countdowns, love letters, reasons jar), guestbook, phone editor.
- Branch: `main`.
