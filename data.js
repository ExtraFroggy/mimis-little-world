/* ============================================================
   ✿  HER PERSONAL SITE — EDIT EVERYTHING HERE!  ✿
   ------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   - Change text, add posts, cats, projects, books, etc.
   - For photos: upload pics to an "images/" folder next to
     this file and put the filename below, e.g. "images/miso.jpg"
     Or paste any image URL (right-click a photo -> Copy image address)
   ============================================================ */

window.SITE_DATA = {

  /* ---------- Profile / Hero ---------- */
  profile: {
    name: "Mimi",
    fullIntro: "hi hi! ✿",
    tagline: "crochet gremlin, cat mum of two, professional cozy-night-in enjoyer",
    bio: [
      "Hellooo, welcome to my little corner of the internet! I'm Mimi — I spend most of my days crocheting things nobody asked for, being bossed around by my two cats, and romanticising absolutely everything.",
      "This is my digital scrapbook: my projects, my books, what I'm watching, what I bought (oops), my skincare rituals, and all the tiny moments that make life sweet. Make yourself at home!"
    ],
    location: "somewhere cozy",
    birthday: "show me your cake",
    birthdayISO: "2026-12-28",      // countdown target (edit to her real birthday, any year)
    anniversaryISO: "2027-02-14",   // countdown target (edit to your anniversary date)
    occupation: "full-time cutie & part-time crafter",
    moodToday: "sleepy but happy ♡",
    links: { etsy: "", "ko-fi": "", instagram: "", pinterest: "" }, // paste shop/social URLs here
    heroPhoto: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    heroPhotoCaption: "me, probably, if i were a cat",
    polaroids: [
      { img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80", caption: "sunday yarn haul 🧶" },
      { img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80", caption: "current read 📚" },
      { img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80", caption: "skincare sunday ✨" },
    ],
    favorites: [
      { label: "Drink", value: "iced strawberry matcha 🍓" },
      { label: "Snack", value: "warm croissant, no notes" },
      { label: "Colour", value: "blush pink & butter yellow" },
      { label: "Song on repeat", value: "whatever makes me dance in the kitchen" },
      { label: "Craft", value: "crochet, always crochet" },
      { label: "On wheels", value: "rollerskating at golden hour 🛼" },
      { label: "Style", value: "soft girl, but make it skater 👗" },
      { label: "Perfect evening", value: "blanket + show + cat on lap" },
    ],
  },

  /* ---------- Live backend (optional — free Supabase) ----------
     Leave blank to run in "demo mode": guestbook/likes save in
     each visitor's own browser only. Fill these in (see README
     "Go live" section) and notes/likes become shared for everyone. */
  backend: {
    supabaseUrl: "",      // e.g. "https://abcdefgh.supabase.co"
    supabaseAnonKey: "",  // e.g. "eyJhbGciOi..."
  },

  /* ---------- Get-to-know-me: timeline, fun facts, quiz ---------- */
  timeline: [
    { when: "2023", emoji: "🧶", title: "First crochet project", text: "A very lopsided scarf. Still own it. Still love it." },
    { when: "2024", emoji: "🛼", title: "First rollerskates!", text: "Wobbled around the park, fell 11 times, bought pads immediately. No regrets." },
    { when: "2024", emoji: "🐱", title: "Miso moved in", text: "And immediately declared herself head of household." },
    { when: "2025", emoji: "🐈", title: "Suki joined the chaos", text: "Two cats, zero personal space, infinite joy." },
    { when: "2025", emoji: "📚", title: "Reading era began", text: "Finished 24 books and made it everyone else's problem." },
    { when: "2026", emoji: "🎀", title: "This website!", text: "Built with love. You are looking at it right now." },
  ],
  funFacts: [
    { prompt: "Click to reveal ♡", fact: "I have never once finished a cup of tea while it was still hot." },
    { prompt: "How many yarn balls?", fact: "I own 47 balls of yarn. This is a conservative estimate. I will not be counting." },
    { prompt: "Secret talent?", fact: "I can fall asleep anywhere in under 3 minutes. Buses, sofas, cinema — unstoppable." },
    { prompt: "Cats' schedule?", fact: "Breakfast is at 5am. This was not my choice. It will never be my choice." },
    { prompt: "Guilty pleasure?", fact: "Rewatching the same comfort show for the 4th time and pretending it's new." },
    { prompt: "Dream holiday?", fact: "A tiny cottage in the countryside with a wood burner, a cat flap, and no agenda." },
  ],
  quiz: [
    {
      q: "Pick a perfect Saturday:",
      options: ["Yarn shop + café", "Blanket fort + movie marathon", "Bookshop morning, nap afternoon"],
      answer: 1, why: "Blanket fort supremacy. Correct answer, obviously."
    },
    {
      q: "Ideal hot drink?",
      options: ["Iced strawberry matcha", "Hot chocolate, extra marshmallow", "Tea. Hot. No debate."],
      answer: 1, why: "Marshmallow is a food group. I don't make the rules."
    },
    {
      q: "A cat sits on your crochet. You:",
      options: ["Move the cat (rude)", "Work around the cat", "Stop crocheting, pet cat"],
      answer: 2, why: "The cat was there first. There's no other answer."
    },
  ],

  /* ---------- Romantic extras ---------- */
  loveLetters: [
    { title: "For a rainy day", unlockISO: "2026-12-24", emoji: "💌", text: "If it's raining today: make the hot chocolate, put both cats somewhere visible, and reread this. Days feel long sometimes, but you make even the grey ones feel warm. I'm so glad you're mine." },
    { title: "For Valentine's, obviously", unlockISO: "2027-02-14", emoji: "🌹", text: "Happy Valentine's Day, my favourite person. Thank you for every tiny thing — the way you laugh at your own jokes, the way the cats follow you around, the way home feels like wherever you are. I love you, today and every boring ordinary day too." },
    { title: "For whenever you doubt yourself", unlockISO: "2026-01-01", emoji: "✿", text: "This one's already open, because some letters shouldn't wait for a date: you are capable, you are loved, and the people who matter already know it. Now go make something cute. ♡" },
  ],
  reasonsILoveYou: [
    "the way you talk to the cats like they're colleagues in a meeting",
    "you make crocheting look like a personality (it is, and it's perfect)",
    "your laugh when you're actually surprised by something",
    "you always save me the last bite. always.",
    "how you hum in the kitchen without realising",
    "you believe in my little ideas before anyone else does",
    "the face you make when the tea is *just* right",
    "home stopped being a place the day you became part of it",
  ],
  memoryPlaces: [
    { place: "Our favourite café", emoji: "☕", when: "where it all started", memory: "Two nervous drinks, talked for three hours, nobody wanted to leave.", lat: 51.5074, lon: -0.1278 },
    { place: "The bookshop corner", emoji: "📚", when: "a quiet afternoon", memory: "You found a book, I found you annotating it with sticky notes. My favourite genre: you.", lat: 51.5155, lon: -0.0922 },
    { place: "That park bench sunset", emoji: "🌇", when: "golden hour, always", memory: "Chips, cold wind, warm hands. Simple maths: perfect evening.", lat: 51.5069, lon: -0.1220 },
  ],

  /* ---------- The Cats ---------- */
  cats: [
    {
      name: "Miso",
      title: "the boss",
      emoji: "🐱",
      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      breed: "Certified Menace (domestic longhair)",
      age: "3 years old",
      personality: ["chaotic", "food-motivated", "dramatic"],
      bio: "Runs the household. Screams for breakfast at 5am sharp, then sleeps 18 hours like she pays rent. Will sit on whatever you are currently using.",
      loves: ["tuna (illegally stolen)", "sunbeams", "crinkly paper balls"],
      hates: ["the vacuum", "closed doors", "being perceived before breakfast"],
      funFact: "Once stole an entire chicken breast off the counter. No remorse.",
      birthISO: "2026-12-20", // next birthday countdown — edit to real date
      camUrl: "",            // paste a cat-cam stream embed URL here when you have one
      destroyed: [
        "one (1) chicken breast, off the counter",
        "a roll of toilet paper (streamers, everywhere)",
        "the corner of a library book (sorry)",
      ],
      color: "#ffb6d9",
    },
    {
      name: "Suki",
      title: "the baby",
      emoji: "🐈",
      img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80",
      breed: "Professional Lap Warmer (tabby)",
      age: "1 year old",
      personality: ["clingy", "gentle", "sleepy"],
      bio: "A tiny shadow who follows me room to room. Her full-time job is sitting on my crochet projects mid-row. Forgiven every single time.",
      loves: ["warm laundry", "my yarn basket", "forehead kisses"],
      hates: ["loud noises", "her own reflection", "empty water bowl (the crime)"],
      funFact: "Falls asleep mid-purr. Snores. I have it on video.",
      birthISO: "2026-12-27",
      camUrl: "",
      destroyed: [
        "one crochet project, mid-row (unforgivable, forgiven)",
        "her own dignity, chasing a laser pointer spot",
        "a houseplant (repotted. she regrets nothing)",
      ],
      color: "#c3a6ff",
    },
    {
      name: "Tofu",
      title: "honorary cat (plush)",
      emoji: "🧸",
      img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80",
      breed: "Crocheted, 100% handmade",
      age: "made with love, 2025",
      personality: ["soft", "silent", "judgmental"],
      bio: "The first amigurumi I ever finished! He supervises every project from the shelf and has never once knocked anything over. Take notes, Suki.",
      loves: ["being photographed", "shelf life", "compliments"],
      hates: ["dust", "being squished in the wash"],
      funFact: "His wonky ear is a feature, not a bug.",
      color: "#ffd93d",
    },
  ],

  /* ---------- Journal / Life Posts ---------- */
  posts: [
    {
      date: "Dec 12, 2025",
      title: "I finished a blanket!! (after only 4 months)",
      mood: "proud 🥹",
      excerpt: "Four months, three frogged corners and one very unhelpful supervisor later — she's DONE. She is huge, she is wonky, she is perfect.",
      body: "She is huge, she is wonky in exactly two places, and she is perfect. Miso has already claimed her. I made the granny squares in five different pinks because obviously. Full photo tour in the projects section — go look!!",
      img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80",
      tags: ["crochet", "milestone", "cozy"],
    },
    {
      date: "Dec 05, 2025",
      title: "A very serious ranking of December drinks",
      mood: "cozy ☕",
      excerpt: "After exhaustive research (three mugs a day), I have ranked the December drinks. Hot chocolate with marshmallow has no business being this good.",
      body: "1. Hot chocolate, extra marshmallows, in the big mug. 2. Peppermint mocha. 3. Gingerbread latte. 4. Anything warm that comes with a biscuit. This is final, no discourse.",
      tags: ["food", "winter", "opinions"],
    },
    {
      date: "Nov 28, 2025",
      title: "Suki learned where I keep the treats",
      mood: "betrayed 😭",
      excerpt: "She now sits by the cupboard at 6pm daily, staring, patient as a statue. I respect the hustle but I fear what comes next.",
      body: "She sits by the cupboard at 6pm daily, staring, patient as a statue. She has never once done this for her actual dinner. I respect the hustle but I fear what comes next. Verdict: she gets one treat. She has earned it.",
      img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80",
      tags: ["cats", "suki"],
    },
    {
      date: "Nov 17, 2025",
      title: "Sunday reset: gel nails, face mask, new sheets",
      mood: "recharged 🧖‍♀️",
      excerpt: "The trifecta. Fresh sheets are a personality trait and I will not be taking questions at this time.",
      body: "The trifecta. Fresh sheets are a personality trait and I will not be taking questions at this time. Skincare routine updated below if you want to copy my exact (very extra) Sunday routine.",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      tags: ["skincare", "selfcare"],
    },
  ],

  /* ---------- Crochet & Knitting Projects ---------- */
  /* status: "finished" | "wip" (work in progress) | "idea" */
  projects: [
    {
      title: "Blush Granny-Square Blanket",
      type: "crochet",
      status: "finished",
      img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80",
      desc: "Five shades of pink, one very large couch. Took 4 months and roughly 40 episodes of comfort shows.",
      patternNotes: "Granny squares: 5 rounds, colour-change every round. Join-as-you-go method. Block every square before joining or regret it forever (speaking from experience).",
      gallery: [
        "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
      ],
      yarn: "Acrylic DK, blush multi-pack",
      time: "4 months",
      difficulty: "♡♡♡ cozy-hard",
    },
    {
      title: "Strawberry Amigurumi",
      type: "crochet",
      status: "finished",
      img: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=800&q=80",
      desc: "A tiny strawberry friend with a leaf hat. He now lives on my desk and judges my posture.",
      yarn: "Cotton DK, red & green",
      time: "1 weekend",
      difficulty: "♡ beginner",
    },
    {
      title: "Oversized Lavender Cardigan",
      type: "knitting",
      status: "wip",
      progress: 45,
      img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
      desc: "The big one. Sleeve one: done. Sleeve two: emotionally pending. The vision board says 'soft girl autumn'.",
      patternNotes: "Top-down raglan, stockinette. Sleeve islanding: cast on +12 sts at underarm. Row counter essential or chaos ensues.",
      yarn: "Merino blend, lavender",
      time: "started October...",
      difficulty: "♡♡♡♡ boss level",
    },
    {
      title: "Miso the Cat Plushie",
      type: "crochet",
      status: "wip",
      progress: 80,
      img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      desc: "A plush of Miso herself. The real Miso keeps sitting on it. Meta.",
      yarn: "Velvet chunky yarn",
      time: "almost there!",
      difficulty: "♡♡ medium",
    },
    {
      title: "Weekly Market Tote",
      type: "knitting",
      status: "idea",
      img: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      desc: "For farmers markets & hauling an unreasonable amount of books. Pattern saved, yarn not yet purchased (restraint!).",
      yarn: "Chunky cotton (to buy)",
      time: "future project",
      difficulty: "♡♡ medium",
    },
    {
      title: "Bunny Ears Headband",
      type: "crochet",
      status: "finished",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      desc: "Made three. Kept one, gifted two. Currently accepting tribute in the form of yarn.",
      yarn: "Baby wool, cream",
      time: "1 evening",
      difficulty: "♡ beginner",
    },
  ],

  /* ---------- Yarn stash (editable on the site too!) ---------- */
  yarnStash: [
    { name: "Blush multi-pack", color: "🌸 pinks", weight: "DK", skeins: 6, qty: 3 },
    { name: "Lavender merino", color: "💜 lavender", weight: "Aran", skeins: 8, qty: 5 },
    { name: "Cream baby wool", color: "🤍 cream", weight: "DK", skeins: 4, qty: 2 },
    { name: "Chunky velvet", color: "🩷 rose velvet", weight: "Chunky", skeins: 3, qty: 1 },
  ],

  /* ---------- Watching / Watched ---------- */
  /* status: "watching" | "watched" | "want" • rating: 1-5 hearts */
  watching: [
    {
      title: "A comfort-drama rewatch",
      type: "Show",
      status: "watching",
      rating: 5,
      note: "Round 3. I know every line. I will cry anyway. No thoughts, just vibes.",
      emoji: "📺",
    },
    {
      title: "That new fantasy epic everyone talks about",
      type: "Show",
      status: "watching",
      rating: 4,
      note: "Episode 4 and the plot armour is showing but I'm having fun. Dragons help.",
      emoji: "🐉",
    },
    {
      title: "Slow cinema Sunday pick",
      type: "Movie",
      status: "watched",
      rating: 5,
      note: "Beautiful, quiet, made me want to move to a cottage and bake bread.",
      emoji: "🎬",
    },
    {
      title: "Cozy anime: a cat café series",
      type: "Anime",
      status: "watched",
      rating: 5,
      note: "Obviously about cats. Watched with both cats on me. Perfect evening, 10/10.",
      emoji: "🍵",
    },
    {
      title: "The horror movie I keep being recommended",
      type: "Movie",
      status: "want",
      rating: 0,
      note: "Saved for a braver day. Or Ralphie's... I mean, a less scared-y day.",
      emoji: "🍿",
    },
    {
      title: "Baking competition show",
      type: "Show",
      status: "watched",
      rating: 4,
      note: "Shout at the TV about soggy bottoms. My cats think I've lost it.",
      emoji: "🧁",
    },
  ],

  /* ---------- Bookshelf ---------- */
  /* status: "reading" | "read" | "want" • progress 0-100 for currently reading */
  books: [
    {
      title: "The Midnight Library (re-read)",
      author: "example author — replace me!",
      status: "reading",
      progress: 62,
      rating: 5,
      note: "Halfway through my re-read and still underlining everything. A book that feels like a hug and a pep talk.",
      quote: "Replace this with your favourite line from the book — the one you'd tattoo on a bookmark.",
      emoji: "🌙",
      color: "#c3a6ff",
    },
    {
      title: "A cozy fantasy novel",
      author: "replace with a real book",
      status: "read",
      rating: 5,
      note: "Teacups, spells, a grumpy cat familiar. Everything I want in fiction, honestly.",
      quote: "A grumpy cat familiar who is secretly the warmest character in the book. Relatable king.",
      emoji: "📖",
      color: "#ffb6d9",
    },
    {
      title: "That poetry collection with the pink cover",
      author: "replace me too",
      status: "read",
      rating: 4,
      note: "One poem with morning coffee. Some hit like a ton of bricks, kindly.",
      emoji: "🌸",
      color: "#ffd93d",
    },
    {
      title: "The big hyped romance",
      author: "you know the one",
      status: "want",
      rating: 0,
      note: "On the wishlist. Will purchase the moment I finish one (1) book from the pile.",
      emoji: "💌",
      color: "#9be7c4",
    },
    {
      title: "A field guide to clouds",
      author: "non-fiction era?",
      status: "want",
      rating: 0,
      note: "I want to dramatically point at the sky and say 'altocumulus' at people.",
      emoji: "☁️",
      color: "#a8d8ff",
    },
    {
      title: "Comfort classic, read yearly",
      author: "an old favourite",
      status: "read",
      rating: 5,
      note: "Dog-eared, annotated, emotionally supportive. The book equivalent of a weighted blanket.",
      emoji: "🧸",
      color: "#ffb38a",
    },
  ],

  /* ---------- Shopping / Haul / Things she bought ---------- */
  /* status: "bought" | "wishlist" */
  shopping: [
    {
      name: "The perfect pink mug (big, for hot chocolate)",
      shop: "local homeware shop",
      price: "£12",
      status: "bought",
      emoji: "☕",
      img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80",
      note: "Holds exactly one episode-length amount of hot chocolate. Science.",
      tags: ["home", "cozy"],
    },
    {
      name: "Yarn bundle — pastel dream",
      shop: "craft store (oops again)",
      price: "£24",
      status: "bought",
      emoji: "🧶",
      img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80",
      note: "Five skeins. Zero regrets. The cardigan will be lavender, it is decided.",
      tags: ["crochet", "haul"],
    },
    {
      name: "Fuzzy socks, strawberry print",
      shop: "online haul — don't judge me",
      price: "£8",
      status: "bought",
      emoji: "🧦",
      note: "Suki has already tried to steal them twice. A quality indicator.",
      tags: ["fashion", "cozy"],
    },
    {
      name: "A very fancy candle that smells like cake",
      shop: "wishlist",
      price: "~£18",
      status: "wishlist",
      emoji: "🕯️",
      note: "Waiting for a 'good reason'. Spoiler: there will be no good reason needed.",
      tags: ["home", "wishlist"],
    },
    {
      name: "Silk scrunchies — set of 6",
      shop: "beauty shop",
      price: "£10",
      status: "bought",
      emoji: "🎀",
      note: "For the ballet bun era. Also doubles as emergency cat toys, apparently.",
      tags: ["beauty"],
    },
    {
      name: "The skirt from that one Pinterest board",
      shop: "wishlist",
      price: "~£35",
      status: "wishlist",
      emoji: "👗",
      note: "Manifesting. If anyone sees it on sale, this is your sign to tell me.",
      tags: ["fashion", "wishlist"],
    },
  ],

  /* ---------- Face Routine / Skincare ---------- */
  routine: {
    intro: "My current AM/PM lineup! I change products when the moon is in retrograde (approx. monthly). Patch-test everything, be nice to your skin barrier, drink your water.",
    am: [
      { step: "Splash & cleanse", detail: "Gentle gel cleanser, lukewarm water only. Hot water is the enemy." },
      { step: "Toner mist", detail: "A hydrating mist while skin is still damp — sandwich method forever." },
      { step: "Vitamin C serum", detail: "3 drops, pat pat pat. The glow is real." },
      { step: "Moisturiser", detail: "A pea-size blob, massaged in upward circles like I'm in every facial tutorial ever." },
      { step: "SPF 50 — non-negotiable", detail: "Two finger lengths. Yes, even when it's cloudy. Especially then." },
    ],
    pm: [
      { step: "Double cleanse", detail: "Oil cleanser first (melts makeup + SPF), then the gentle gel." },
      { step: "Exfoliate (2×/week)", detail: "Lactic acid nights. Other nights, retinol. Never both, we are not brave." },
      { step: "Treatment serum", detail: "Whatever my skin is dramatic about this week. Currently: niacinamide." },
      { step: "Rich night cream", detail: "Slugging on Sundays. Wake up like a glazed donut, zero regrets." },
      { step: "Lip mask + hand cream", detail: "The final boss of self-care. Then: bed, book, cat." },
    ],
    holyGrails: [
      { name: "Gentle gel cleanser", why: "Removed everything, stung nothing. A miracle in a tube.", openedISO: "2026-10-01", monthsToUse: 6 },
      { name: "Hydrating toner mist", why: "The 'damp skin' step that changed my whole routine.", openedISO: "2026-11-15", monthsToUse: 4 },
      { name: "SPF 50, the comfy one", why: "No white cast, no sting — the only SPF I've ever finished.", openedISO: "2026-11-01", monthsToUse: 3 },
      { name: "Overnight lip mask", why: "Wake up with lips like a movie protagonist.", openedISO: "2026-09-20", monthsToUse: 12 },
    ],
    rules: [
      "SPF every single day ☀️",
      "One new product at a time",
      "Hydrate > exfoliate",
      "48h patch test, always",
      "When in doubt: moisturiser",
    ],
  },

  /* ---------- Diet / Food / Daily Eats ---------- */
  diet: {
    intro: "What I actually eat (80% cosily-nourishing, 20% cake). Not a nutritionist — just a girl who loves breakfast more than most people.",
    philosophy: [
      { label: "The rule", value: "Eat the cake. Then drink some water like a functioning adult." },
      { label: "Breakfast loyalty", value: "Oats, berries & honey — until further notice." },
      { label: "Snack doctrine", value: "Fruit bowl on the counter = I will, in fact, eat fruit." },
      { label: "Drink of choice", value: "Iced strawberry matcha (see favourites above)." },
    ],
    meals: [
      { when: "Morning", emoji: "🌅", title: "Berry oat bowl + honey", note: "Steady energy, happy tummy, very photogenic.", serves: "1", time: "5 min", ingredients: ["50g oats", "150ml milk of choice", "Handful frozen berries", "1 tsp honey", "Pinch of cinnamon"], steps: ["Warm oats + milk for 3 minutes, stirring.", "Fold in berries, sweeten with honey.", "Cinnamon on top. Eat warm, feel unstoppable."] },
      { when: "Lunch", emoji: "🥗", title: "Pasta salad era", note: "Whatever is in the fridge + feta + lemon. Unbeatable combo.", serves: "2", time: "15 min", ingredients: ["200g pasta", "Feta, crumbled", "Cherry tomatoes", "Cucumber + sweetcorn", "Lemon juice + olive oil"], steps: ["Cook pasta, rinse cold.", "Chop fridge contents with confidence.", "Toss with lemon + oil. Feta last. Chef's kiss."] },
      { when: "Snack", emoji: "🍓", title: "Berries & yoghurt", note: "Or a croissant. Balance.", serves: "1", time: "2 min", ingredients: ["Greek yoghurt", "Fresh berries", "Small drizzle of honey"], steps: ["Yoghurt in bowl. Berries on top. Honey drizzle.", "Or: croissant. Balance."] },
      { when: "Dinner", emoji: "🍲", title: "Soup season, forever", note: "Red lentil soup with crusty bread, on repeat.", serves: "4 (freezes well)", time: "30 min", ingredients: ["200g red lentils", "1 onion + 2 garlic cloves", "1 carrot, diced", "1 tsp cumin + smoked paprika", "800ml stock"], steps: ["Soften onion, garlic, carrot 5 min.", "Add spices, lentils, stock. Simmer 20 min.", "Blend half, season, serve with crusty bread."] },
      { when: "Treat", emoji: "🍰", title: "Cake o'clock", note: "Non-negotiable daily appointment at 4pm.", serves: "1 slice (or more)", time: "0 min — buy it", ingredients: ["Your favourite cake", "Optional: a plate (fancy)"], steps: ["Plate cake. Optional fork.", "Eat slowly. You earned it at 4pm sharp."] },
    ],
    cravings: [
      "warm sourdough with butter",
      "iced matcha, extra strawberry",
      "instant noodles, jazzed up with egg",
      "chocolate croissant (illegally good)",
      "miso soup with tofu (named after the cat, naturally)",
    ],
  },

  /* ---------- Photo Gallery / Scrapbook ---------- */
  gallery: [
    { img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80", caption: "head of security 🐱", album: "cats", place: "home, the good chair" },
    { img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80", caption: "yarn shopping therapy 🧶", album: "crafts", place: "the yarn shop (again)" },
    { img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", caption: "to-be-read pile (growing 📚)", album: "books", place: "bedside table tower" },
    { img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80", caption: "shelfie, skincare edition ✨", album: "daily life", place: "bathroom shelf" },
    { img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80", caption: "breakfast club 🫐", album: "daily life", place: "kitchen, morning light" },
    { img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80", caption: "tiny supervisor at work", album: "cats", place: "under the desk" },
    { img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80", caption: "library daydream 💭", album: "books", place: "the old library" },
    { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80", caption: "sunday reset 🧖‍♀️", album: "daily life", place: "home spa headquarters" },
  ],

  /* ============================================================
     LEVEL 3 — hobbies universe, travels, gym, apartment,
     fridge & pantry, clothing
     ============================================================ */

  hobbies: {
    intro: "The full roster of things I rotate through depending on the weather, my mood, and how many unfinished projects I can emotionally support at once.",
    rollerskating: {
      emoji: "🛼",
      since: "summer 2024",
      level: "confident cruiser, baby trickster",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80",
      desc: "There is nothing quite like wheels on warm pavement, wind in your hair, and a playlist in one earbud. I skate for the gliding feeling, the tiny victories, and occasionally for the dramatic fall (caught on camera, obviously).",
      stats: [
        { label: "Skating since", value: "summer 2024" },
        { label: "Current level", value: "cruiser + baby tricks" },
        { label: "Longest route", value: "12 km along the river" },
        { label: "Falls survived", value: "too many to count (all fine!)" },
        { label: "Helmet rule", value: "always. no debate." },
        { label: "Best time", value: "golden hour, empty paths" },
      ],
      tricks: [
        { name: "Forward cruising & stopping", status: "done", note: "T-stop: locked in. Plow stop: emergency only." },
        { name: "Backward skating", status: "done", note: "Slow, wobbly, but functional. Progress!" },
        { name: "Crossovers on gentle curves", status: "learning", note: "Getting there — left side braver than right side." },
        { name: "Transitions (front-to-back turns)", status: "learning", note: "The dream skill. Practising weekly." },
        { name: "Small jumps & manuals", status: "dream", note: "One day. Helmet firmly on." },
        { name: "Skating backwards while filming the cats", status: "dream", note: "Content + chaos. Coming soon." },
      ],
      gear: [
        { item: "Quad skates, adjustable", note: "My trusty pair — wheels swapped twice already" },
        { item: "Helmet + pads (knees, elbows, wrists)", note: "Wrist guards are the real MVPs. Wear them." },
        { item: "Skate tool & spare laces", note: "Lives in the tote bag permanently" },
        { item: "Fanny pack essentials", note: "Water, snacks, plasters, optimism" },
      ],
      spots: [
        { name: "River path loop", note: "Smooth, flat, golden-hour perfection. My happy place." },
        { name: "The park rink", note: "Where the regulars do tricks I merely dream about." },
        { name: "Quiet streets near home", note: "Sunday morning laps before the world wakes up." },
      ],
    },
    creative: [
      {
        id: "journaling",
        emoji: "📓",
        title: "Journaling — stickers & stuff",
        img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
        since: "forever, but serious since 2023",
        progress: 85,
        level: "spread artist, sticker archivist",
        desc: "Every week gets a themed spread: washi tape borders, sticker clusters, tiny drawings, ticket stubs, pressed flowers. If it is flat and cute, it goes in the journal. Bullet lists, mood trackers, memory keeping — the whole scrapbook religion.",
        current: "December spread: pink winter wonderland with cat stamps",
        supplies: ["Weekly planner journal", "Washi tape collection (don't ask how many)", "Sticker books — cats, flowers, food", "Gel pens in every colour", "Glue tape + washi cutter", "Ticket stubs & polaroids to paste in"],
      },
      {
        id: "drawing",
        emoji: "✏️",
        title: "Drawing",
        img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
        since: "childhood doodles → proper sketchbook now",
        progress: 55,
        level: "cute illustration era",
        desc: "Sketchbook sessions, mostly cute things: cats in outfits, plants with faces, outfit ideas. Watercolour pencils are my current obsession. Imperfect lines are part of the charm — that's the rule.",
        current: "A series of cats wearing my crochet makes (meta art)",
        supplies: ["Mixed-media sketchbook", "Watercolour pencils", "Fineliners 0.3 & 0.5", "Procreate (sometimes)", "Reference photos of the cats 'helping'"],
      },
      {
        id: "painting",
        emoji: "🎨",
        title: "Painting",
        img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80",
        since: "2024 — post-lockdown paint by numbers graduate",
        progress: 45,
        level: "happy accident enthusiast",
        desc: "Acrylics mostly: little canvases for the apartment walls, painted tote bags, and customised stuff. Bob Ross voice on in the background is mandatory. Half the fun is the mess.",
        current: "A set of mini canvases for the bedroom wall (see apartment section!)",
        supplies: ["Acrylic set (all the pinks)", "Canvas boards in odd sizes", "Fabric paint for totes & shoes", "Apron with mysterious paint history", "Easel — mostly decorative, occasionally used"],
      },
    ],
    stickerCollections: [
      { name: "Cat stickers", count: 140, note: "the biggest collection. obviously." },
      { name: "Flower & garden", count: 95, note: "for journal borders" },
      { name: "Food & bakery", count: 70, note: "mini cakes everywhere" },
      { name: "Vintage / paper ephemera", count: 55, note: "for grown-up spreads" },
      { name: "Stars, moons & magic", count: 48, note: "gold foil supremacy" },
    ],
    goals: [
      "Fill one whole journal start-to-finish (in progress!)",
      "Skate a full loop backwards without holding a railing",
      "Paint the apartment gallery wall — all originals",
      "Finish the December spread before December ends (bold)",
    ],
  },

  /* ---------- Travels & places she's been ---------- */
  travels: {
    intro: "Everywhere I've wandered, fallen in love with the pastry, and taken 400 photos of the same sunset. Plus the dreaming list — places currently haunting my Pinterest.",
    trips: [
      /* ---- EUROPE ♡ (most travelled!) ---- */
      {
        place: "Paris", country: "France", when: "Spring 2025", emoji: "🗼", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        rating: 5, highlight: "Croissants on a park bench at 8am, zero regrets, flaky perfection. Bookshops everywhere. I understood the hype immediately.",
        tags: ["foodie", "bookshops", "romantic"], wouldReturn: true, lat: 48.8566, lon: 2.3522,
        tip: "Bakery run at 8am sharp, then the Marais bookshops before the crowds.",
      },
      {
        place: "The Lake District", country: "England", when: "Autumn 2024", emoji: "🏞️", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
        rating: 5, highlight: "Mist, woolly jumpers, a cottage with a wood burner. The exact vibe of my dreams, delivered early.",
        tags: ["cottagecore", "hiking-lite"], wouldReturn: true, lat: 54.4609, lon: -3.0886,
        tip: "Book the cottage with the wood burner. Trust.",
      },
      {
        place: "Edinburgh", country: "Scotland", when: "Winter 2024", emoji: "🏰", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
        rating: 4, highlight: "Christmas markets, a castle, and hot chocolate weather the entire trip. Books with thrones in the windows.",
        tags: ["winter", "markets"], wouldReturn: true, lat: 55.9533, lon: -3.1883,
        tip: "Royal Mile at dusk, then the Christmas market for mulled everything.",
      },
      {
        place: "Rome", country: "Italy", when: "Summer 2025", emoji: "🍝", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
        rating: 5, highlight: "Gelato for breakfast (judge me), the Colosseum at golden hour, and pasta that ruined all other pasta for me.",
        tags: ["foodie", "history", "gelato"], wouldReturn: true, lat: 41.9028, lon: 12.4964,
        tip: "Trastevere for dinner, away from the tourist menus.",
      },
      {
        place: "Barcelona", country: "Spain", when: "Spring 2024", emoji: "🌞", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80",
        rating: 4, highlight: "Gaudí colours, beach sunsets, and tapas tallied on a little counter card. Sagrada Família left me speechless.",
        tags: ["sun", "art", "tapas"], wouldReturn: true, lat: 41.3874, lon: 2.1686,
        tip: "Park Güell at opening time — magical and empty.",
      },
      {
        place: "Amsterdam", country: "Netherlands", when: "Autumn 2023", emoji: "🚲", status: "visited", region: "Europe",
        img: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=800&q=80",
        rating: 4, highlight: "Canal walks, vintage shops, stroopwafels still warm. I left with two tote bags of secondhand treasures.",
        tags: ["canals", "vintage"], wouldReturn: true, lat: 52.3676, lon: 4.9041,
        tip: "Rent a bike early, then the Jordaan vintage streets.",
      },
      {
        place: "Lisbon", country: "Portugal", when: "on the list", emoji: "🚋", status: "wishlist", region: "Europe",
        img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Trams, custard tarts, tiled streets, golden light. The pastel architecture is calling my name.", tags: ["sun", "pastéis de nata"], wouldReturn: true, lat: 38.7223, lon: -9.1393,
        tip: "Pastéis warm from the oven in Belém. Non-negotiable.",
      },
      {
        place: "Copenhagen", country: "Denmark", when: "someday soon", emoji: "🧜‍♀️", status: "wishlist", region: "Europe",
        img: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Hygge headquarters: candlelit cafés, colourful houses, world-class cinnamon buns. Basically my personality in a city.", tags: ["hygge", "bakeries"], wouldReturn: true, lat: 55.6761, lon: 12.5683,
        tip: "Nyhavn at golden hour, cinnamon bun in hand.",
      },
      {
        place: "Prague", country: "Czechia", when: "dream trip", emoji: "🏰", status: "dream", region: "Europe",
        img: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "A fairytale skyline, trdelník steam in cold air, and the prettiest astronomical clock. Storybook Europe.", tags: ["fairytale", "winter"], wouldReturn: true, lat: 50.0755, lon: 14.4378,
        tip: "Charles Bridge at sunrise, before everyone else.",
      },
      {
        place: "Vienna", country: "Austria", when: "Christmas market era", emoji: "🎻", status: "wishlist", region: "Europe",
        img: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Imperial cafés, sachertorte, and Christmas markets that look like a film set. Ballerina energy, European edition.", tags: ["cafes", "christmas"], wouldReturn: true, lat: 48.2082, lon: 16.3738,
        tip: "Historic café, slice of Sachertorte, window seat.",
      },
      /* ---- ASIA 🌸 ---- */
      {
        place: "Tokyo", country: "Japan", when: "Spring 2026", emoji: "🌸", status: "visited", region: "Asia",
        img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
        rating: 5, highlight: "Cherry blossom picnics, tiny cafés, stationery heaven. My camera roll has never been happier.",
        tags: ["sakura", "stationery", "cafes"], wouldReturn: true, lat: 35.6762, lon: 139.6503,
        tip: "Ueno park under the blossom, then a kissaten for toast.",
      },
      {
        place: "Kyoto", country: "Japan", when: "dream trip", emoji: "⛩️", status: "dream", region: "Asia",
        img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Cherry blossom season, temple gardens, stationery shops, and a cat café. Saving every coin.", tags: ["dream", "stationery heaven"], wouldReturn: true, lat: 35.0116, lon: 135.7681,
        tip: "Fushimi Inari at dawn. Quiet, misty, perfect.",
      },
      {
        place: "Seoul", country: "South Korea", when: "on the list", emoji: "🏮", status: "wishlist", region: "Asia",
        img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Palaces next to neon, the cutest cafés in the world, and skincare shopping districts. Dangerous for my wallet.", tags: ["cafes", "shopping"], wouldReturn: true, lat: 37.5665, lon: 126.9780,
        tip: "Bukchon hanok village + a themed café crawl.",
      },
      {
        place: "Bali", country: "Indonesia", when: "dream trip", emoji: "🌴", status: "dream", region: "Asia",
        img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Rice terraces, slow mornings, waterfall swims. The reset-button trip.", tags: ["slow travel", "nature"], wouldReturn: true, lat: -8.4095, lon: 115.1889,
        tip: "Ubud mornings, then a waterfall dip.",
      },
      /* ---- AFRICA 🦒 ---- */
      {
        place: "Marrakech", country: "Morocco", when: "on the list", emoji: "🧡", status: "wishlist", region: "Africa",
        img: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Spice colours, mosaic courtyards, mint tea pouring from a great height. A feast for every sense.", tags: ["markets", "colours"], wouldReturn: true, lat: 31.6295, lon: -7.9811,
        tip: "Get happily lost in the medina, then a rooftop mint tea.",
      },
      {
        place: "Cape Town", country: "South Africa", when: "dream trip", emoji: "🦒", status: "dream", region: "Africa",
        img: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Table Mountain views, penguin beaches, and the prettiest coastal drives. Safari side-quest included.", tags: ["nature", "road trip"], wouldReturn: true, lat: -33.9249, lon: 18.4241,
        tip: "Cable car up Table Mountain on a clear morning.",
      },
      {
        place: "Cairo", country: "Egypt", when: "someday", emoji: "🔺", status: "wishlist", region: "Africa",
        img: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80",
        rating: 0, highlight: "Pyramids at sunrise, millennia of history, and the best people-watching in the oldest city on earth.", tags: ["history", "pyramids"], wouldReturn: true, lat: 30.0444, lon: 31.2357,
        tip: "Giza at opening, Grand Egyptian Museum after.",
      },
    ],
  },

  /* ---------- Gym & progress ---------- */
  gym: {
    intro: "Getting strong, one gloriously unglamorous session at a time. Progress over perfection — the goal is feeling powerful, energised, and like I could carry all the shopping bags in ONE trip.",
    goal: "Strong girl era: consistent 3×/week, first unassisted pull-up, and carrying every grocery bag in one trip like a champion.",
    schedule: [
      { day: "Mon", focus: "Push — chest, shoulders, triceps", emoji: "🏋️" },
      { day: "Tue", focus: "Legs — squats, hinges, glute day 🍑", emoji: "🦵" },
      { day: "Wed", focus: "Rest / walk / rollerskate 🛼", emoji: "🌿" },
      { day: "Thu", focus: "Pull — back, biceps, posture", emoji: "💪" },
      { day: "Fri", focus: "Full body +conditioning", emoji: "🔥" },
      { day: "Sat", focus: "Active fun — skate, hike, swim", emoji: "🎉" },
      { day: "Sun", focus: "Rest, stretch, meal prep", emoji: "🧖‍♀️" },
    ],
    milestones: [
      { name: "Back squat", current: 40, goal: 60, unit: "kg" },
      { name: "Deadlift", current: 55, goal: 80, unit: "kg" },
      { name: "Push-ups (full form)", current: 12, goal: 20, unit: "reps" },
      { name: "Plank hold", current: 90, goal: 180, unit: "sec" },
      { name: "Pull-up (unassisted)", current: 0, goal: 1, unit: "reps" },
      { name: "5K run (comfortable)", current: 32, goal: 25, unit: "min" },
    ],
    monthlyProgress: [
      { label: "Jan", sessions: 6 }, { label: "Mar", sessions: 9 }, { label: "May", sessions: 11 },
      { label: "Jul", sessions: 10 }, { label: "Sep", sessions: 12 }, { label: "Nov", sessions: 13 },
    ],
    rules: [
      "Form first, ego last",
      "Show up even when it's a bad day (especially then)",
      "Protein + sleep = progress",
      "Stretch like you mean it",
      "Rest days are training days too",
    ],
    wins: [
      "First proper push-up streak: 12 in a row!",
      "Carried ALL the shopping in one trip. Two flights of stairs. Heroic.",
      "Deadlift belt finally fits the plan (and the outfit)",
    ],
  },

  /* ---------- Her apartment ---------- */
  apartment: {
    intro: "Home tour & work in progress! Every room is slowly becoming the Pinterest board it was destined to be. Spot the cat furniture disguised as furniture.",
    movedIn: "moved in 2025",
    rooms: [
      {
        id: "kitchen", name: "Kitchen", emoji: "🍳", status: "wip", progress: 55,
        photo: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
        desc: "The heart of the home and scene of many snack crimes. Baking era in full swing; the pink mixer earns its counter space daily. Still hunting the perfect open shelves.",
        moodboard: [
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=500&q=80",
        ],
        palette: ["cream", "sage", "blush pink", "warm wood"],
        todo: ["Install open shelves above the counter", "Hang the little herb pots", "Find a cute kettle (the dream)", "Under-cabinet fairy lights"],
        wishlist: [
          { item: "Pink stand mixer (the one)", price: "£££", got: false },
          { item: "Open wooden shelves ×2", price: "~£40", got: false },
          { item: "Checkered tea towels", price: "~£12", got: true },
        ],
      },
      {
        id: "living", name: "Living Room", emoji: "🛋️", status: "wip", progress: 70,
        photo: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
        desc: "Blanket-fort headquarters. The pink crochet blanket lives here permanently. Movie nights, craft circles (me, alone, thriving), and the cats' sunbeam throne by the window.",
        moodboard: [
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=500&q=80",
        ],
        palette: ["blush", "cream", "lavender", "gold"],
        todo: ["Gallery wall with my paintings", "Floor lamp (the cosy one)", "Bookshelf reorganisation — rainbow order", "Cat tree that doesn't look like a cat tree"],
        wishlist: [
          { item: "Velvet blush armchair", price: "~£180", got: false },
          { item: "Fairy-light curtain", price: "~£22", got: true },
          { item: "Big soft rug (cat-approved)", price: "~£60", got: false },
        ],
      },
      {
        id: "bedroom", name: "Bedroom", emoji: "🌙", status: "dream", progress: 40,
        photo: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
        desc: "Sleep sanctuary & reading cave. Fairy lights, too many pillows, and a bedside TBR tower that defies physics. The plan: a wall of my own mini paintings above the bed.",
        moodboard: [
          "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=500&q=80",
        ],
        palette: ["lavender", "cream", "dusty rose"],
        todo: ["Paint & hang mini canvas set", "Blackout curtains (cat-wake-up prevention)", "Bedside lamp with warm bulb", "Lavender bedding refresh"],
        wishlist: [
          { item: "Lavender waffle bedding set", price: "~£45", got: false },
          { item: "Star projector lamp", price: "~£25", got: false },
          { item: "Weighted blanket", price: "~£55", got: false },
        ],
      },
      {
        id: "loggia", name: "Loggia / Cat Room", emoji: "🐱", status: "wip", progress: 65,
        photo: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
        desc: "Sunbeam central and official cat headquarters. Plants (cat-safe ones only!), the scratching post palace, and my morning coffee spot. Miso has claimed the best chair; negotiations ongoing.",
        moodboard: [
          "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80",
        ],
        palette: ["sage green", "terracotta", "cream"],
        todo: ["Cat-safe plant shelf (high, unreachable, judgemental-free)", "Window hammock for the cats", "Weatherproof cosy chair cushions", "Tiny herb garden (cat grass, obviously)"],
        wishlist: [
          { item: "Window cat hammock", price: "~£20", got: false },
          { item: "Cat grass growing kit", price: "~£8", got: true },
          { item: "Outdoor fairy lights", price: "~£15", got: false },
        ],
      },
      {
        id: "bathroom", name: "Bathroom", emoji: "🛁", status: "dream", progress: 25,
        photo: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80",
        desc: "Home spa headquarters. Skincare shelfie game strong, bath-time rituals sacred. The vision: spa hotel energy, but make it pink, with candles that smell like cake.",
        moodboard: [
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=500&q=80",
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80",
        ],
        palette: ["white", "blush", "gold", "eucalyptus green"],
        todo: ["Floating shelves for the skincare shelfie", "Bath tray (book + candle + snack station)", "Eucalyptus shower bunch", "Pink waffle towels, obviously"],
        wishlist: [
          { item: "Bamboo bath tray", price: "~£18", got: false },
          { item: "Pink waffle towel set", price: "~£28", got: false },
          { item: "That cake candle (see shopping!)", price: "~£18", got: false },
        ],
      },
    ],
  },

  /* ---------- Fridge & pantry ---------- */
  fridgePantry: {
    intro: "A nosy little tour of the fridge door and pantry shelves — what's stocked, what's expiring, and what's definitely on the shopping list.",
    fridgeNotes: [
      { text: "buy more eggs!! (so sorry, again) 🥚", from: "past me, sighing" },
      { text: "hot chocolate emergency stash: top shelf, do not touch ☕", from: "the management" },
      { text: "Miso: 0 treats without asking a human 🐱", from: "house rules" },
      { text: "cake o'clock is sacred. 4pm. daily. 🍰", from: "everyone" },
      { text: "gym meal prep: sunday, don't skip!! 💪", from: "strong era me" },
    ],
    fridge: [
      { name: "Eggs (free-range, the good ones)", qty: "10 left", expiresISO: "2026-12-24", note: "for breakfast & baking" },
      { name: "Greek yoghurt", qty: "2 pots", expiresISO: "2026-12-20", note: "berry bowl essential" },
      { name: "Feta block", qty: "1 (half used)", expiresISO: "2027-01-05", note: "pasta salad era" },
      { name: "Oat milk", qty: "1 carton", expiresISO: "2026-12-29", note: "matcha & coffee" },
      { name: "Berries (frozen stash)", qty: "2 bags", expiresISO: "2027-03-01", note: "oat bowl + smoothies" },
      { name: "Sourdough loaf", qty: "1", expiresISO: "2026-12-18", note: "freeze half!" },
    ],
    pantry: [
      { category: "Pasta & grains", emoji: "🍝", items: [
        { name: "Spaghetti", qty: "2 packs" }, { name: "Penne", qty: "1 pack" },
        { name: "Oats (big bag)", qty: "half" }, { name: "Red lentils", qty: "1 big jar" }, { name: "Rice", qty: "plenty" },
      ]},
      { category: "Baking corner", emoji: "🧁", items: [
        { name: "Flour + baking powder", qty: "stocked" }, { name: "Cocoa powder", qty: "1 tin" },
        { name: "Honey", qty: "the big jar" }, { name: "Sprinkles (many)", qty: "a collection" }, { name: "Vanilla extract", qty: "low!" },
      ]},
      { category: "Tea & cosy drinks", emoji: "🫖", items: [
        { name: "Strawberry matcha powder", qty: "1 tin" }, { name: "Peppermint tea", qty: "full box" },
        { name: "Hot chocolate flakes", qty: "emergency reserve" }, { name: "Gingerbread latte sachets", qty: "seasonal, precious" },
      ]},
      { category: "Cat supplies (important!)", emoji: "🐱", items: [
        { name: "Tuna treats — Miso's currency", qty: "restock soon" }, { name: "Cat grass seeds", qty: "1 packet" },
        { name: "Dreamies (Suki's bribe fund)", qty: "half bag" },
      ]},
    ],
    runningLow: ["Vanilla extract", "Eggs (always)", "Cat treats (bribery fund)", "Dishwasher tabs", "That good olive oil"],
  },

  /* ---------- Clothing & style ---------- */
  clothing: {
    intro: "My wardrobe philosophy: soft, playful, mostly pink, with at least one handmade piece in rotation at all times. Skater-chic on wheels, ballerina at brunch.",
    vibe: "soft girl × skater × handmade enthusiast",
    palette: ["blush pink", "cream", "lavender", "butter yellow", "sage"],
    preferences: [
      { label: "Loves", value: "flowy dresses, oversized knits, pleated skirts, bows everywhere" },
      { label: "Handmade staples", value: "my crochet cardigans & granny-square tops (see crafts!)" },
      { label: "Skate-day fit", value: "leggings, oversized tee, knee pads worn like armour, fanny pack" },
      { label: "Avoids", value: "itchy fabrics, anything I can't sit cross-legged in" },
      { label: "Fit motto", value: "if I can't crochet in it, it's not coming home" },
    ],
    wardrobe: [
      { name: "The pink pleated skirt", category: "skirts", emoji: "👗", status: "wishlist", price: "~£35", note: "the Pinterest one. still manifesting.", tags: ["fashion"] },
      { name: "Butter-yellow cardigan", category: "knitwear", emoji: "💛", status: "in rotation", price: "handmade-ish", note: "goes with literally everything I own", tags: ["fashion"] },
      { name: "Fuzzy strawberry socks", category: "cosy basics", emoji: "🧦", status: "in rotation", price: "£8", note: "stolen by Suki on sight. buy multiples.", tags: ["fashion"] },
      { name: "Lavender crochet cardigan", category: "handmade", emoji: "🧶", status: "making", price: "priceless", note: "sleeve two: emotionally pending (see crafts!)", tags: ["handmade"] },
      { name: "Denim jacket with pins", category: "outerwear", emoji: "🧷", status: "in rotation", price: "£30", note: "pin collection grows weekly. cat pins only.", tags: ["fashion"] },
      { name: "The perfect white sundress", category: "dresses", emoji: "🤍", status: "wishlist", price: "~£45", note: "for golden-hour skating photos, obviously", tags: ["fashion"] },
      { name: "Rollerskate-ready leggings", category: "activewear", emoji: "🛼", status: "in rotation", price: "£18", note: "pockets. actual pockets. revolutionary.", tags: ["active"] },
      { name: "Ballet flats, blush", category: "shoes", emoji: "🩰", status: "in rotation", price: "£24", note: "the ballet bun era requires them", tags: ["fashion"] },
    ],
    outfits: [
      { name: "Sunday market fit", img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80", note: "tote bag full of books & yarn. a lifestyle." },
      { name: "Skate park casual", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80", note: "helmet hair don't care" },
      { name: "Handmade layering", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80", note: "crochet over everything, always" },
      { name: "Café reading outfit", img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80", note: "cardigan pockets = secret script reserves" },
    ],
    /* Outfit inspo boards — like the screenshots: look photo + piece-by-piece
       breakdown with shop links. status: "found" | "soldout" | "alternative" | "hunting" */
    inspoBoards: [
      {
        title: "Autumn street look 🍂",
        img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
        vibe: "oversized knit × pleated skirt × platform docs",
        pieces: [
          { role: "Shirt", name: "Olive/brown cosy knit top", shop: "Depop", url: "https://www.depop.com", status: "found", note: "oversized is the whole point" },
          { role: "Skirt", name: "Olive-green corduroy pleated mini", shop: "Depop", url: "https://www.depop.com", status: "found", note: "search: corduroy pleated mini" },
          { role: "Top alt", name: "Star-graphic baby tee with tipping detail", shop: "ASOS (Miss Selfridge)", url: "https://www.asos.com", status: "alternative", note: "if the knit is impossible to find" },
          { role: "Socks & tights", name: "Sheer tights + cute socks", shop: "YesStyle Hosiery", url: "https://www.yesstyle.com", status: "hunting", note: "layer socks over tights = the look" },
          { role: "Shoes", name: "Doc Martens 8053 Platform", shop: "Poshmark", url: "https://poshmark.com", status: "found", note: "secondhand wins again" },
        ],
      },
      {
        title: "Pink floral dress day 🌸",
        img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
        vibe: "romantic mini dress × docs × frilly socks",
        pieces: [
          { role: "Dress", name: "The original pink floral dress", shop: "official site", url: "", status: "soldout", note: "sold out (tragic, iconic)" },
          { role: "Dress alt", name: "Pink & Green Floral Corset Dress", shop: "BohoPink", url: "https://bohopink.com", status: "alternative", note: "the closest match — bustier version" },
          { role: "Shoes", name: "Doc Martens 8053 Platform", shop: "Poshmark", url: "https://poshmark.com", status: "found", note: "goes with literally every dress" },
          { role: "Cute socks", name: "Frilly ankle socks", shop: "YesStyle", url: "https://www.yesstyle.com", status: "found", note: "the frill is non-negotiable" },
        ],
      },
      {
        title: "Cream jacket flatlay sets 🤍",
        img: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
        vibe: "cream teddy jacket × everything (the uniform)",
        pieces: [
          { role: "Jacket", name: "Cream fluffy teddy jacket", shop: "wishlist hunt", url: "", status: "hunting", note: "appears in half my saved boards" },
          { role: "Base", name: "Burgundy long-sleeve top", shop: "Depop / ASOS", url: "https://www.asos.com", status: "found", note: "the colour of the season" },
          { role: "Bottoms", name: "Wide-leg jeans or brown trousers", shop: "thrifted", url: "", status: "found", note: "swap by mood: denim or chocolate" },
          { role: "Shoes", name: "Cream sneakers / tan boots", shop: "Poshmark", url: "https://poshmark.com", status: "alternative", note: "either works, commit to neither forever" },
          { role: "Bag", name: "Little shoulder bag (pastel)", shop: "YesStyle", url: "https://www.yesstyle.com", status: "hunting", note: "tiny bag, maximum essentials" },
        ],
      },
    ],
    moodBoard: [
      { img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=500&q=80", note: "colour clashing, on purpose 🎨" },
      { img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80", note: "shopping bag joy 🛍️" },
      { img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80", note: "street style layers 🧥" },
      { img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=80", note: "dress twirl climate 🌸" },
      { img: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=500&q=80", note: "autumn palette 🍂" },
      { img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=500&q=80", note: "soft whites & texture 🤍" },
    ],
  },
};
