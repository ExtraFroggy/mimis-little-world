# 🎀 Mimi's Little World — Personal Website

A whimsy, cutesy scrapbook-style personal site: intro, cats, journal, crochet & knitting projects, watched/reading lists, shopping haul, face routine, diet, photo gallery and a guestbook.

## 🚀 How to run it

Just open **`index.html`** in a browser (double-click it). No install, no build step.

To share it online for free later, you can drag this folder onto
[Netlify Drop](https://app.netlify.com/drop), GitHub Pages, or Vercel.

## ✏️ How to edit (this is the important part!)

**Only edit `data.js`.** Everything on the page — name, cats, posts,
projects, books, shopping, routine, diet, photos — is controlled
from that one file. No HTML/CSS knowledge needed.

Each section is clearly commented in `data.js`. To add something,
copy an existing block and change the text.

### Example — add a new journal post

Copy a `{ ... }` block inside the `posts: [ ... ]` list and edit:

```js
{
  date: "Dec 20, 2025",
  title: "My post title",
  mood: "happy ♡",
  excerpt: "Short preview line...",
  body: "The full text that shows when she clicks 'read more'.",
  img: "images/my-photo.jpg",   // optional — delete this line if no photo
  tags: ["life", "cats"],
},
```

### Using your own photos

1. Put photo files in a new folder called `images/` next to `index.html`
   (e.g. `images/miso.jpg`, `images/blanket.jpg`)
2. In `data.js`, set `img: "images/miso.jpg"` (replace the web URL)
3. Done! Save and refresh.

You can also paste any image URL (right-click a photo online → "Copy image address").

### Change her name

Find `profile: { name: "Mimi", ... }` at the top of `data.js` and
type her real name/nickname. The title, hero and footer update automatically.

## 📁 Files

| File | What it is | Edit it? |
|---|---|---|
| `index.html` + `cats.html`, `travels.html`, … | One page per section (v0.2+) | Rarely needed |
| `edit.html` / `edit.js` | Phone-friendly editor (password `mimi123`) | Change password here |
| `style.css` | All the cutesy styling | Only if you want new colours |
| `data.js` | **All content** (cats, posts, projects…) | **Yes — this one!** |
| `script.js` | Renders content + interactions | No need to touch |

## ♡ Features

- Sticky pill nav with scroll-spy highlighting
- Hero polaroid stack + auto stats chips (counts calculated from `data.js`)
- Cat cards → full biography modal (loves / hates / fun fact)
- Journal with "read more" expanders
- Filterable grids: projects, watching, books, shopping
- Progress bars for WIP crafts & currently-reading books; heart ratings
- AM/PM skincare routine toggle, holy grails & golden rules
- Diet page: daily meals, food philosophy, cravings list
- Photo scrapbook with lightbox (arrow keys work too!)
- Guestbook — notes are saved in the visitor's browser (localStorage)
- Sparkle mouse trail, floating deco, scroll-reveal animations
- Fully responsive (mobile menu included)

## 🎨 Customising colours

In `style.css`, the `:root` block at the top holds every colour:
`--pink`, `--lav`, `--mint`, `--butter`, `--cream`, `--ink`.
Change those hex codes and the whole site re-themes instantly.

Fonts (Google Fonts, loaded in `index.html`):
**Fredoka** (headings) · **Quicksand** (body) · **Caveat** (handwritten notes).

## 🎉 Level 2 features (added!)

- **Themes** (top-right buttons): Strawberry Milk 🌸 (pink, default) ·
  Lavender Dream 💜 (purple) — saved per visitor. Since v0.2 these are the
  only two themes; edit their colours via the `:root` block (pink) and
  `body[data-theme="lavender"]` block in `style.css`.
- **Pet-the-cat game**: pet buttons on cat cards + inside the biography modal;
  counters & ranks save in the browser.
- **Crochet tools**: row/stitch/repeat counter (per project), yarn stash
  inventory you can add/edit, pattern-notes dropdowns, progress photos,
  and a **commission form** (opens her email app; Etsy/Ko-fi links live in
  `profile.links` in data.js).
- **Skincare**: tick-off AM/PM checklist with a daily streak 🔥 and
  Opening/expiry badges on holy-grail products (`openedISO`/`monthsToUse`).
- **Journal**: live search, tag filter, full-post reader, heart likes,
  and a ♡ mood calendar.
- **Cats**: birthday countdowns, "things destroyed" log, cat-cam slot
  (`camUrl` in data.js — paste a stream embed URL when she has one).
- **Diet**: click any meal for its recipe; weekly meal planner that
  auto-builds a tick-off grocery list.
- **Gallery**: album filters + a memory map (OpenStreetMap embeds from
  `lat`/`lon` in `memoryPlaces`).
- **Shopping**: "copy my wishlist" button that formats hints ready to text.
- **Get-to-know-me**: timeline, click-to-reveal fun facts, and a quiz.
- **Forever section 💌**: birthday/anniversary/cat-birthday countdowns,
  love letters that unlock on their date (`unlockISO`), reasons jar.
- **Toys**: tip-giving mascot 🐱, cozy generated-tune player 🎵,
  draggable hero stickers, hidden-heart hunt (find all 5 ♡).
- **Share preview**: `og-image.png` shows when the link is pasted anywhere.
- **Phone editor**: open **`edit.html`** (password `mimi123`, change in
  edit.js) to add posts/cats/projects from her phone. "Save" keeps edits
  in that browser; "Download data.js" makes them permanent everywhere.

## 🏠 Level 3 sections (added!)

- **Hobbies 🛼** (`#hobbies`) — rollerskating feature with tick-off trick
  tracker, fall counter 💥, gear list & favourite spots; journaling/stickers,
  drawing and painting cards with supplies + skill bars; sticker collection
  inventory (add/customise in-browser); hobby goals.
- **Clothing 👗** (`#clothing`) — style vibe/palette, outfit mood cards,
  wardrobe grid filterable by in-rotation / wishlist / handmade.
- **Gym 💪** (`#gym`) — weekly split you can tick off, "log today's workout"
  button with day streak 🔥, milestone/PR bars you can + when she improves,
  monthly sessions chart, wins & rules.
- **Apartment 🏠** (`#apartment`) — room tabs (Kitchen 🍳, Living Room 🛋️,
  Bedroom 🌙, Loggia/Cat Room 🐱, Bathroom 🛁). Each room: current photo,
  progress %, moodboard, palette, tick-off to-do list, and wishlist
  (tap ♡ when bought). Edit rooms/photos/moodboards in `apartment.rooms`.
- **Fridge & Pantry 🧲** (`#fridge`) — fridge-door notes, fridge contents
  with expiry badges (`expiresISO`), pantry shelves by category, running-low
  list, and an add-item form.
- **Travels ✈️** (`#travels`) — visited / wishlist / dream trips with heart
  ratings; tap any card to see it on the embedded map (uses `lat`/`lon`).
  Stats chips count places & countries automatically.

All new content lives in `data.js` (`hobbies`, `travels`, `gym`, `apartment`,
`fridgePantry`, `clothing`) — she can also add trips/clothes/gym wins from
`edit.html`. Interactive bits (tricks, fall counter, gym log, room to-dos &
wishlists, running-low, stickers) save in the visitor's browser.

## 🌐 Go live: shared guestbook & likes (free Supabase, ~2 min)

Out of the box the guestbook saves in each visitor's own browser ("demo
mode" is shown under the guestbook heading). To make notes/likes shared
for everyone:

1. Create a free account at [supabase.com](https://supabase.com) → New project.
2. In the project, go to **SQL Editor** and run:

```sql
create table public.guestbook (
  id bigint generated always as identity primary key,
  name text not null,
  msg text not null,
  likes int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.guestbook enable row level security;
create policy "public read"  on public.guestbook for select using (true);
create policy "public insert" on public.guestbook for insert with check (true);
create policy "public update" on public.guestbook for update using (true);
```

3. **Settings → API**: copy the Project URL and anon key into
   `backend: { supabaseUrl, supabaseAnonKey }` at the top of `data.js`.
4. Done — the site detects the keys and switches to live mode automatically.
   (Free tier is plenty for a personal site. The anon key is designed to be
   public; the policies above are what protect the table.)

## 🆕 v0.2 — separate pages, pink/purple themes, travels & clothing boards

The site is now **multi-page**: `index.html` is an introduction (hero + about +
get-to-know-me + explore hub), and every section has its own page:

`cats.html` · `journal.html` · `crafts.html` · `hobbies.html` · `watching.html` ·
`books.html` · `shopping.html` · `clothing.html` · `routine.html` · `diet.html` ·
`gym.html` · `apartment.html` · `fridge.html` · `gallery.html` · `travels.html` ·
`forever.html` · `guestbook.html` · `edit.html`

All pages share `data.js` / `script.js` / `style.css`; `script.js` only renders
the sections that exist on the current page. Content still edits in one place:
`data.js`.

- **Themes 🌸💜** — only Strawberry Milk (pink) and Lavender Dream (purple)
  remain; the switcher lives in the nav on every page.
- **Travels ✈️** (`travels.html`) — trips now carry a `region`
  (`Europe` / `Asia` / `Africa`). Europe comes first (she's travelled there
  most: Paris, Rome, Barcelona, Amsterdam…) with Asia & Africa tabs.
  The **cutesy map** projects real lat/lon pins onto a pastel dotted map per
  region — tap a pin (or a card) to open the real map + her tip.
- **Clothing 👗** (`clothing.html`) — dedicated page with **inspo boards**
  (outfit photo + piece-by-piece breakdown with shop links and
  found/sold-out/alternative/hunting status, `clothing.inspoBoards`), a
  **mood board** collage (`clothing.moodBoard`), and the wardrobe/wishlist grid.

Version history: **v0.1.0** = single-page release (git tag `v0.1.0`),
**v0.2** = multi-page restructure + travels map + clothing boards,
**v0.3.0** = global search (Ctrl+K), reading progress/back-to-top, gym
calendar, clothing category filters, cat deep links (`cats.html#cat-miso`),
lightbox counter/download, accessibility polish, and an upgraded phone
editor (edit existing cats/posts, hero photo, shop links); **v0.3.1** =
blank-page hotfix (storage-blocked browsers can no longer break the scroll
reveal — content is visible by default); **v0.3.2** = search palette
(keyboard nav, highlighting, recent searches, pages as results), modal
focus trap, printable recipes, editor import/restore, per-page SEO meta
and a cute 404 page; **v0.3.3** = installable PWA (manifest, icons,
offline service worker), cat of the day, birthday banners, gallery caption
editing, page fade and per-page favicons. See [CHANGELOG.md](CHANGELOG.md).

## 🚀 Putting it online

Drag this folder onto [Netlify Drop](https://app.netlify.com/drop) (or Vercel /
GitHub Pages). Then optionally add a cute custom domain
(`mimi.world`, `mimis.world`, …) in the host's settings — the share preview
(`og-image.png`) already works everywhere.

## 💡 Ideas for later

- Swap placeholder Unsplash photos for her real cat/project photos
- Add real links to her Instagram / Pinterest / Etsy in the footer
- Put it online, then send her the link as a surprise 🎁
- **Astro migration** (when she outgrows one page): a page per post/project/cat,
  image optimisation, built-in search/RSS — content moves over from `data.js` as-is
- Real hosting login for `edit.html` if she ever wants phone-editing for everyone,
  not just her own browser
