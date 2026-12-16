# Changelog

All notable changes to Her Little World. Versioning: git tags `vX.Y.Z`.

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
