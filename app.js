/* Cub Critics campus dining directory. Sample fixtures are retained for unit tests only. */
"use strict";

const sampleVenues = [
  { id: 1, name: "Campus Kitchen", category: "American", emoji: "🍔", rating: 4.7, reviews: 43, open: true, menu: ["Smash burgers", "Crispy chicken sandwich", "Seasoned fries"], tags: ["Comfort food", "Quick lunch"], summary: "A cozy campus-style stop for classic comfort food.", colors: ["#f7d69d", "#d88b58"] },
  { id: 2, name: "Golden Wok", category: "Asian", emoji: "🍜", rating: 4.5, reviews: 35, open: true, menu: ["Build-your-own rice bowl", "Garlic noodles", "Sesame vegetables"], tags: ["Rice bowls", "Warm meals"], summary: "Colorful bowls, noodles, and a fast lunch between classes.", colors: ["#f8d5ad", "#e9a060"] },
  { id: 3, name: "The Green Table", category: "Healthy", emoji: "🥗", rating: 4.4, reviews: 27, open: false, menu: ["Harvest salad", "Grain bowl", "Garden wrap"], tags: ["Fresh", "Vegetarian options"], summary: "A bright, fresh-food concept built around easy feel-good bites.", colors: ["#d4e6bb", "#93bca0"] },
  { id: 4, name: "Tiger Pizza", category: "Pizza", emoji: "🍕", rating: 4.3, reviews: 52, open: true, menu: ["Classic cheese slice", "Pepperoni slice", "Garlic breadsticks"], tags: ["Grab a slice", "Group favorite"], summary: "An all-day slice stop imagined for busy campus days.", colors: ["#f7d3a9", "#de8d6f"] },
  { id: 5, name: "Morning Mug", category: "Cafe", emoji: "☕", rating: 4.6, reviews: 30, open: false, menu: ["Cold brew", "Toasted bagel", "Blueberry muffin"], tags: ["Coffee", "Study break"], summary: "Coffee, little treats, and an inviting spot to recharge.", colors: ["#eadac9", "#b8a18f"] },
  { id: 6, name: "Spice Street", category: "International", emoji: "🌮", rating: 4.2, reviews: 21, open: true, menu: ["Street-style tacos", "Seasoned rice plate", "Vegetarian plate"], tags: ["Bold flavors", "Made to order"], summary: "A playful mix of satisfying dishes and punchy flavors.", colors: ["#f4cea1", "#df9b60"] },
  { id: 7, name: "Noodle Lab", category: "Asian", emoji: "🍲", rating: 4.8, reviews: 24, open: true, menu: ["Spicy ramen", "Ginger broth", "Crispy tofu"], tags: ["Noodles", "Comfort bowl"], summary: "Build a warm noodle bowl for a cozy study-day reset.", colors: ["#e4d2a4", "#c9ac71"] },
  { id: 8, name: "Sweet Spot", category: "Dessert", emoji: "🧁", rating: 4.6, reviews: 19, open: false, menu: ["Vanilla cupcake", "Chocolate cookie", "Strawberry sundae"], tags: ["Desserts", "Treat yourself"], summary: "An imaginary dessert counter for the sweetest breaks.", colors: ["#f6d7de", "#dbaabc"] },
  { id: 9, name: "Wrap House", category: "Sandwiches", emoji: "🥙", rating: 4.5, reviews: 31, open: true, menu: ["Grilled chicken wrap", "Falafel wrap", "Hummus bowl"], tags: ["Handheld", "Plant-based option"], summary: "Fresh wraps and filling bowls for lunch on the move.", colors: ["#e5dfb0", "#b9c78e"] }
];

const categoryIcons = { All: "✦", American: "🍔", Asian: "🍜", Healthy: "🥬", Pizza: "🍕", Cafe: "☕", International: "🌮", Dessert: "🧁", Sandwiches: "🥙" };
const storageKey = "cub-critics-saved-venues-v1";
const initialFilters = () => ({ query: "", category: "All", sort: "rating", openOnly: false, savedOnly: false });
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);


/* Campus venue identity, matched by normalized name rather than database ID.
   External logo images are optional; names remain visible if loading fails.
   Local campus concepts use plain text, not invented official trademarks. */
const venueBrandEntries = [
  [
    "7720 Café",
    "7720 Café",
    "#e9dcc7",
    "#58412c",
    ""
  ],
  [
    "Chick-fil-A",
    "Chick-fil-A",
    "#fce8e9",
    "#d31338",
    "https://www.pngfind.com/pngs/m/42-420575_chick-fil-a-logo-hd-png-download.png"
  ],
  [
    "Bento Sushi",
    "Bento Sushi",
    "#e7efdf",
    "#202420",
    "https://s3-media0.fl.yelpcdn.com/bphoto/RUv8h5W5stkIiPJyHSRI4g/1000s.jpg"
  ],
  [
    "Den by Denny's",
    "The Den by Denny’s",
    "#f5e1d8",
    "#a82e20",
    "https://platform.eater.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15268798/the-den-dennys.0.0.1506985654.jpg?crop=12.513904338154%2C0%2C74.972191323693%2C100&quality=90&strip=all"
  ],
  [
    "Dunkin' Donuts",
    "Dunkin’",
    "#fce9d5",
    "#ce5900",
    "https://toppng.com/uploads/preview/dunkin-donuts-logo-vector-11573840232nyy0ki7ons.png"
  ],
  [
    "Einstein Bros Bagels",
    "Einstein Bros. Bagels",
    "#f9e6b0",
    "#59401f",
    "https://cdn.uc.assets.prezly.com/a98b9493-b9b9-4919-9cd8-ed946164c8d9/"
  ],
  [
    "Fun-O-Kake",
    "Fun-O-Kake",
    "#f4e0ea",
    "#a12855",
    ""
  ],
  [
    "Halal Shack",
    "The Halal Shack",
    "#ffe9a5",
    "#222222",
    "https://images-prd.sodexomyway.net/web/en-us/media/halal%20shack_tcm17-34060.png"
  ],
  [
    "Panda Express",
    "Panda Express",
    "#f7dedb",
    "#a82226",
    "https://cdn.cookielaw.org/logos/fbcad385-5bbd-48ba-97d4-e5bcabcd10b9/019b5b66-69d4-7520-bb92-7fd7866b0217/f80661f7-58c6-4d4e-851e-ec056a649851/1200px-Panda_Express_logo.svg.png"
  ],
  [
    "SNAP Custom Pizza",
    "SNAP Custom Pizza",
    "#f5e0d8",
    "#a63424",
    "https://img.cdn4dd.com/cdn-cgi/image/fit%3Dcontain%2Cwidth%3D1200%2Cheight%3D672%2Cformat%3Dauto/https%3A/doordash-static.s3.amazonaws.com/media/restaurant/cover_square/dfc5ccaa-eb04-493b-ac28-c6a5fa42aabe.png"
  ],
  [
    "Village Bites",
    "Village Bites",
    "#e4eddd",
    "#335d3b",
    ""
  ]
];
const brandKey = name => String(name || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const venueBrands = new Map(venueBrandEntries.map(([name, label, bg, ink, logo]) => [brandKey(name), { label, bg, ink, logo }]));
[
  ["The Den by Denny's", "Den by Denny's"],
  ["Dunkin", "Dunkin' Donuts"],
  ["The Halal Shack", "Halal Shack"],
  ["Snap Pizza", "SNAP Custom Pizza"],
  ["Fun-O-Kakes", "Fun-O-Kake"]
].forEach(([alias, name]) => venueBrands.set(brandKey(alias), venueBrands.get(brandKey(name))));
function getVenueBrand(name) {
  return venueBrands.get(brandKey(name));
}
function brandStyle(brand) {
  return brand ? ';--venue-brand-bg:' + brand.bg + ';--venue-brand-ink:' + brand.ink : '';
}
function venueArtwork(venue, brand, fallbackClass) {
  if (!brand) return '<span' + (fallbackClass ? ' class="' + fallbackClass + '"' : '') + ' aria-hidden="true">' + escapeHtml(venue.emoji) + '</span>';
  return '<div class="venue-brand-mark" aria-hidden="true"><span class="venue-brand-name">' +
    escapeHtml(brand.label) + '</span>' +
    (brand.logo ? '<img class="venue-brand-logo" src="' + escapeHtml(brand.logo) +
      '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '') + '</div>';
}

function filterVenues(venues, filters, saved = new Set()) {
  const query = (filters.query || "").toLowerCase().trim().replace(/\s+/g, " ");
  const words = query.split(" ").filter(Boolean);
  return venues.filter(venue => {
    if (filters.category !== "All" && filters.category !== venue.category) return false;
    if (filters.openOnly && !venue.open) return false;
    if (filters.savedOnly && !saved.has(venue.id)) return false;
    const haystack = [venue.name, venue.category, venue.summary, ...venue.menu, ...venue.tags].join(" ").toLowerCase();
    return words.every(word => haystack.includes(word));
  }).sort((a, b) => {
    if (filters.sort === "name") return a.name.localeCompare(b.name);
    if (filters.sort === "reviews") return b.reviews - a.reviews || b.rating - a.rating;
    return b.rating - a.rating || b.reviews - a.reviews;
  });
}

function loadSaved() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter(id => Number.isSafeInteger(id) && id > 0) : []);
  } catch (_) {
    return new Set();
  }
}


/* A single decorative helper follows hovered controls, including dynamically
   rendered cards and modal buttons. It never intercepts clicks or focus. */
function gingerbreadPosition(rect, viewportWidth, viewportHeight, width = 112, height = 80) {
  const gap = 8;
  const left = Math.max(gap, Math.min(rect.left + rect.width / 2 - width / 2, viewportWidth - width - gap));
  const above = rect.top >= height + gap * 2;
  const top = above ? rect.top - height - gap : Math.min(rect.bottom + gap, viewportHeight - height - gap);
  return { left, top: Math.max(gap, top), above };
}
const holidayGreeters = [
  { symbol: 'cc-gingerbread', greetings: ['Hi!', 'Hiya!', 'Hey, sweetie!'] },
  { symbol: 'cc-hover-elf', greetings: ['Hello!', 'Hey there!', 'Elf hello!'] },
  { symbol: 'cc-hover-snowman', greetings: ['Hi there!', 'Stay cool!', 'Snow much fun!'] },
  { symbol: 'cc-hover-santa', greetings: ['Ho ho ho!', 'Hello!', 'Happy holidays!'] },
  { symbol: 'cc-reindeer', greetings: ['Hi, Tiger!', 'Hey there!', 'Oh, deer!'] },
  { symbol: 'cc-hover-penguin', greetings: ['Hiya!', 'Hello!', 'Hey, friend!'] },
  { symbol: 'cc-hover-present', greetings: ['Surprise!', 'Hi!', 'Just for you!'] },
  { symbol: 'cc-hover-tree', greetings: ['Hey there!', 'Merry!', 'Hello!'] }
];
function pickHolidayGreeter(previous = -1, random = Math.random) {
  const count = holidayGreeters.length;
  const validPrevious = Number.isInteger(previous) && previous >= 0 && previous < count;
  let index = Math.floor(random() * (validPrevious ? count - 1 : count));
  if (validPrevious && index >= previous) index++;
  const character = holidayGreeters[index];
  return { index, symbol: character.symbol, greeting: character.greetings[Math.floor(random() * character.greetings.length)] };
}
function initGingerbreadGreetings() {
  if (!document.body.classList.contains('christmas-edition')) return;
  const selector = 'button:not(:disabled), a.btn, a.header-cta, [role="button"]:not([aria-disabled="true"]), input[type="button"]:not(:disabled), input[type="submit"]:not(:disabled)';
  const pause = document.getElementById('pause-holiday-motion');
  const mascot = document.createElement('div');
  mascot.className = 'gingerbread-hover';
  mascot.setAttribute('aria-hidden', 'true');
  mascot.hidden = true;
  const supportsPopover = typeof mascot.showPopover === 'function';
  if (supportsPopover) mascot.setAttribute('popover', 'manual');
  mascot.innerHTML = '<svg class="gingerbread-hover-cookie" viewBox="0 0 80 94" aria-hidden="true" focusable="false"><use href="#cc-gingerbread" width="80" height="94"></use></svg><span class="gingerbread-hi"><span class="holiday-greeting-text">Hi!</span> <span aria-hidden="true">✦</span></span>';
  document.body.appendChild(mascot);
  const character = mascot.querySelector("use");
  const greeting = mascot.querySelector(".holiday-greeting-text");
  let previousGreeter = -1;
  let active = null;
  function hide() {
    active = null;
    if (supportsPopover && mascot.matches(':popover-open')) mascot.hidePopover();
    mascot.hidden = true;
    mascot.classList.remove('is-visible');
  }
  function show(control) {
    if (pause?.checked || active === control || !control.isConnected) return;
    hide();
    active = control;
    // A manual popover sits above native dialogs; older browsers use a
    // non-interactive fixed element inside the current dialog instead.
    if (!supportsPopover) (control.closest('dialog') || document.body).appendChild(mascot);
    const next = pickHolidayGreeter(previousGreeter);
    previousGreeter = next.index;
    character.setAttribute('href', '#' + next.symbol);
    greeting.textContent = next.greeting;
    const pos = gingerbreadPosition(control.getBoundingClientRect(), window.innerWidth, window.innerHeight, 154, 84);
    mascot.style.left = pos.left + 'px';
    mascot.style.top = pos.top + 'px';
    mascot.classList.toggle('is-below', !pos.above);
    mascot.hidden = false;
    if (supportsPopover) mascot.showPopover();
    mascot.classList.add('is-visible');
  }
  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const control = event.target.closest?.(selector);
    if (control && !control.contains(event.relatedTarget)) show(control);
  });
  document.addEventListener('pointerout', event => {
    if (active && active.contains(event.target) && !active.contains(event.relatedTarget)) hide();
  });
  // A new card render, click, scroll or resize must not leave a stale mascot.
  document.addEventListener('click', hide, true);
  document.addEventListener('scroll', hide, { capture: true, passive: true });
  window.addEventListener('resize', hide);
  window.addEventListener('blur', hide);
  pause?.addEventListener('change', hide);
}


const HOLIDAY_WELCOME_KEY = 'cub-critics-welcome-v1';
function shouldShowHolidayWelcome(storage) {
  try { return storage.getItem(HOLIDAY_WELCOME_KEY) !== 'seen'; }
  catch (_) { return false; }
}
function holidayMotionEnabled() {
  return document.body.classList.contains('christmas-edition') &&
    !document.getElementById('pause-holiday-motion')?.checked &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function holidayBurst(kind, origin) {
  if (!holidayMotionEnabled()) return;
  const dialog = [...document.querySelectorAll('dialog[open]')].pop();
  const host = dialog || document.body;
  const rect = origin?.getBoundingClientRect ? origin.getBoundingClientRect() : null;
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight * .42;
  const icons = { review: ['✦','★','❄','◆'], favorite: ['♥','✦','♡'], star: ['★','✦'], snow: ['❄','❅','✧'], welcome: ['✦','★','❄','◆'], mystery: ['✦','★','◆'] };
  const palette = ['#e94d64','#f5c75a','#2b9c69','#86cef4','#fff4d3'];
  const count = kind === 'review' || kind === 'welcome' ? 32 : kind === 'snow' ? 26 : 10;
  const layer = document.createElement('div');
  layer.className = 'holiday-particle-layer';
  layer.setAttribute('aria-hidden','true');
  layer.style.left = x + 'px';
  layer.style.top = y + 'px';
  const list = icons[kind] || icons.star;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'holiday-particle';
    p.textContent = list[i % list.length];
    const angle = (i / count) * Math.PI * 2;
    const radius = (kind === 'review' || kind === 'welcome' || kind === 'snow' ? 90 : 35) + Math.random() * 65;
    p.style.setProperty('--dx', Math.round(Math.cos(angle) * radius) + 'px');
    p.style.setProperty('--dy', Math.round(Math.sin(angle) * radius - 35) + 'px');
    p.style.setProperty('--spin', Math.round(Math.random() * 420 - 210) + 'deg');
    p.style.setProperty('--delay', Math.round(Math.random() * 90) + 'ms');
    p.style.color = kind === 'snow' ? '#bdeaff' : palette[i % palette.length];
    layer.appendChild(p);
  }
  host.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1200);
}
function initHolidayShowcase() {
  if (!document.body.classList.contains('christmas-edition')) return;
  const welcome = document.getElementById('holiday-welcome');
  const pause = document.getElementById('pause-holiday-motion');
  const welcomePause = document.getElementById('welcome-pause');
  if (!welcome || !pause || !welcomePause) return;
  welcomePause.checked = pause.checked;
  welcomePause.addEventListener('change', () => {
    pause.checked = welcomePause.checked;
    pause.dispatchEvent(new Event('change'));
  });
  pause.addEventListener('change', () => {
    welcomePause.checked = pause.checked;
    document.querySelectorAll('.holiday-particle-layer').forEach(el => el.remove());
  });
  function markSeen() {
    try { window.localStorage.setItem(HOLIDAY_WELCOME_KEY, 'seen'); } catch (_) {}
  }
  function closeWelcome(celebrate) {
    markSeen();
    if (welcome.open) welcome.close();
    document.querySelector('.hero-actions .btn-gold')?.focus({ preventScroll: true });
    if (celebrate) holidayBurst('welcome');
  }
  document.getElementById('welcome-enter')?.addEventListener('click', () => closeWelcome(true));
  document.getElementById('welcome-close')?.addEventListener('click', () => closeWelcome(false));
  document.getElementById('welcome-skip')?.addEventListener('click', () => closeWelcome(false));
  welcome.addEventListener('cancel', event => { event.preventDefault(); closeWelcome(false); });
  welcome.addEventListener('click', event => { if (event.target === welcome) closeWelcome(false); });
  const globe = document.getElementById('holiday-snow-globe');
  globe?.addEventListener('click', () => {
    if (!holidayMotionEnabled()) return;
    globe.classList.remove('is-shaken');
    void globe.offsetWidth;
    globe.classList.add('is-shaken');
    holidayBurst('snow', globe);
  });
  globe?.addEventListener('animationend', () => globe.classList.remove('is-shaken'));
  window.addEventListener('cub:holiday-review', () => holidayBurst('review', document.getElementById('review-submit')));
  document.addEventListener('click', event => {
    const star = event.target.closest?.('[data-star]');
    if (star) holidayBurst('star', star);
  });
  document.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight'].includes(event.key) && event.target.closest?.('[data-star]')) holidayBurst('star', document.activeElement);
  });
  let first = false;
  try { first = shouldShowHolidayWelcome(window.localStorage); } catch (_) {}
  if (first && typeof welcome.showModal === 'function' && !document.querySelector('dialog[open]')) welcome.showModal();
}

function init() {
  const $ = id => document.getElementById(id);
  const grid = $("venue-grid");
  if (!grid) return;
  initGingerbreadGreetings();
  initHolidayShowcase();
  // Capture image load events before rendering; failed images stay transparent.
  document.addEventListener('load', event => {
    if (event.target.classList?.contains('venue-brand-logo') && event.target.naturalWidth > 0) {
      event.target.classList.add('is-loaded');
    }
  }, true);
  const filters = initialFilters();
  const saved = loadSaved();
  let activeVenues = [];
  let liveSource = false;
  let directoryState = "loading";
  let searchTimer;
  let searchSeq = 0;
  const categoryContainer = $("categories");
  const dialog = $("venue-dialog");
  let lastDialogTrigger = null;

  const announce = message => { $("interaction-message").textContent = message; };
  const saveToBrowser = () => {
    try { window.localStorage.setItem(storageKey, JSON.stringify([...saved])); }
    catch (_) { announce("Saved venues cannot be stored in this browser session."); }
  };

  function renderCategories() {
    const categories = ["All", ...new Set(activeVenues.map(venue => venue.category))];
    categoryContainer.innerHTML = categories.map(category => {
    const count = category === "All" ? activeVenues.length : activeVenues.filter(venue => venue.category === category).length;
    return '<button class="filter-btn" type="button" data-category="' + escapeHtml(category) + '" aria-pressed="false"><span aria-hidden="true">' +
      escapeHtml(categoryIcons[category] || "✦") + '</span> ' + escapeHtml(category) + ' <span class="chip-count">' + count + '</span></button>';
  }).join("");
  }
  renderCategories();

  function render() {
    const matches = filterVenues(activeVenues, liveSource ? { ...filters, query: "" } : filters, saved);
    categoryContainer.querySelectorAll("[data-category]").forEach(button => {
      const active = button.dataset.category === filters.category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const openLabel = $("open-filter-label");
    if (openLabel) openLabel.textContent = "Open now";
    $("saved-only").classList.toggle("active", filters.savedOnly);
    $("saved-only").setAttribute("aria-pressed", String(filters.savedOnly));
    $("saved-count").textContent = String(saved.size);
    $("result-count").textContent = directoryState === "loading" ? "Loading venues…" : directoryState === "error" ? "Venues unavailable" : matches.length + " of " + activeVenues.length + " campus venues";
    $("random-venue").disabled = matches.length === 0;
    grid.hidden = matches.length === 0;
    $("empty-state").hidden = directoryState === "loading" || matches.length > 0;
    $("empty-title").textContent = directoryState === "error" ? "Dining information unavailable" : "No matching venues";
    $("empty-description").textContent = directoryState === "error" ? "Please try again in a moment." : "Try another keyword or clear your filters.";
    $("empty-reset").textContent = directoryState === "error" ? "Try again" : "Show all venues";
    grid.innerHTML = matches.map(venue => {
      const isSaved = saved.has(venue.id);
      const countLabel = venue.reviews === 1 ? 'review' : 'reviews';
      const brand = liveSource ? getVenueBrand(venue.name) : null;
      const info = liveSource ? venue.diningInfo : null;
      return '<article class="venue-card" style="--card-light:' + venue.colors[0] + ';--card-dark:' + venue.colors[1] + brandStyle(brand) + '">' +
        '<div class="card-art' + (brand ? ' venue-brand-art' : '') + '"><span class="card-top-tag">' + '✦ CAMPUS VENUE' + '</span>' +
        venueArtwork(venue, brand, 'food-emoji') +
        '<button class="save-button' + (isSaved ? ' is-saved' : '') + '" type="button" data-save="' + venue.id + '" aria-pressed="' + isSaved + '" aria-label="' + (isSaved ? 'Remove ' : 'Save ') + escapeHtml(venue.name) + (isSaved ? ' from saved venues' : ' to saved venues') + '">' +
        (isSaved ? '♥' : '♡') + '</button></div>' +
        '<div class="card-body"><div class="card-topline"><span class="card-category">' + escapeHtml(venue.category) + '</span>' +
        '<span class="hours-status' + (venue.open ? ' open' : '') + '"><span class="status-dot"></span>' + (venue.hoursKnown === false ? 'Check hours' : (venue.open ? 'Open now' : 'Closed now')) + '</span></div>' +
        '<h3>' + escapeHtml(venue.name) + '</h3><p class="card-desc">' + escapeHtml(venue.summary) + '</p>' +
        '<div class="card-tags">' + venue.tags.map(tag => '<span>' + escapeHtml(tag) + '</span>').join("") + '</div>' +
        (info ? '<div class="venue-quick-hours"><span aria-hidden="true">◷</span><a href="' + escapeHtml(info.officialUrl) + '" target="_blank" rel="noopener noreferrer">Official hours ↗</a>' +
          '</div>' : '') +
        '<div class="card-bottom"><button type="button" class="card-rating" data-venue="' + venue.id + '" data-tab="reviews" aria-label="Read reviews for ' + escapeHtml(venue.name) + '"><span class="star" aria-hidden="true">★</span><strong>' + (venue.reviews ? venue.rating.toFixed(1) : 'New') + '</strong><span> (' + venue.reviews + ' ' + countLabel + ')</span></button>' +
        '<div class="card-actions"><button type="button" class="details-button" data-venue="' + venue.id + '" data-tab="menu" aria-label="View menu for ' + escapeHtml(venue.name) + '">Menu ↗</button>' +
        '<button type="button" class="card-review-button" data-venue="' + venue.id + '" data-tab="write" aria-label="Write a review for ' + escapeHtml(venue.name) + '">★ Write review</button></div></div></div></article>';
    }).join("");
  }

  function showVenue(venue, trigger, tab = "reviews", mystery = false) {
    if (!venue) return;
    lastDialogTrigger = trigger || document.activeElement;
    const isSaved = saved.has(venue.id);
    const brand = liveSource ? getVenueBrand(venue.name) : null;
    $("dialog-content").innerHTML =
      '<div class="dialog-art' + (brand ? ' venue-brand-art' : '') + '" style="--card-light:' + venue.colors[0] + ';--card-dark:' + venue.colors[1] + brandStyle(brand) + '">' +
      venueArtwork(venue, brand, '') + '<span class="dialog-art-label">' + 'CAMPUS DINING' + '</span></div>' +
      '<div class="dialog-inner"><span class="section-kicker">' + 'TOWSON DINING' + '</span><h2 id="dialog-title">' + escapeHtml(venue.name) + '</h2>' +
      '<p>' + escapeHtml(venue.summary) + '</p><div class="dialog-stats">' +
      '<span>★ ' + (venue.reviews ? venue.rating.toFixed(1) : 'Not yet rated') + '</span><span>' + venue.reviews + (venue.reviews === 1 ? ' review' : ' reviews') + '</span><span>' + (venue.hoursKnown === false ? 'Check hours' : (venue.open ? 'Open now' : 'Closed now')) + '</span></div>' +
      '<div class="dialog-heading-row"><button class="dialog-save' + (isSaved ? ' is-saved' : '') + '" data-save="' + venue.id + '" type="button" aria-pressed="' + isSaved + '">' + (isSaved ? '♥ Saved' : '♡ Save venue') + '</button></div></div>';
    dialog.classList.toggle("holiday-mystery-reveal", mystery && holidayMotionEnabled());
    if (!dialog.open) dialog.showModal();
    if (mystery && holidayMotionEnabled()) {
      const artwork = dialog.querySelector('.dialog-art');
      if (artwork) {
        const gift = document.createElement('div');
        gift.className = 'mystery-opening-gift';
        gift.setAttribute('aria-hidden', 'true');
        gift.innerHTML = '<span class="mystery-box-lid"></span><span class="mystery-box-base"></span><span class="mystery-box-sparkle">✦</span>';
        artwork.appendChild(gift);
        window.setTimeout(() => gift.remove(), 850);
      }
      holidayBurst("mystery", $("dialog-title"));
    }
    $("dialog-close").focus({ preventScroll: true });
    dialog.scrollTop = 0;
    if (window.CubReviewExperience) window.CubReviewExperience.show(venue, tab);
  }

  function toggleSave(id, origin) {
    const venue = activeVenues.find(item => item.id === id);
    if (!venue) return;
    const wasSaved = saved.has(id);
    if (wasSaved) saved.delete(id);
    else saved.add(id);
    const fromGrid = Boolean(origin && grid.contains(origin));
    if (!wasSaved) holidayBurst("favorite", origin);
    saveToBrowser();
    render();
    const dialogButton = $("dialog-content").querySelector("[data-save]");
    if (dialog.open && dialogButton && Number(dialogButton.dataset.save) === id) {
      dialogButton.classList.toggle("is-saved", !wasSaved);
      dialogButton.setAttribute("aria-pressed", String(!wasSaved));
      dialogButton.textContent = wasSaved ? "♡ Save venue" : "♥ Saved";
    }
    if (fromGrid) {
      const replacement = grid.querySelector('[data-save="' + id + '"]');
      if (replacement) replacement.focus();
      else $("saved-only").focus();
    }
    announce(venue.name + (wasSaved ? " removed from saved venues." : " saved to this browser."));
  }

  function reset() {
    Object.assign(filters, initialFilters());
    $("search").value = "";
    $("sort").value = "rating";
    $("open-only").checked = false;
    if (liveSource) { ++searchSeq; clearTimeout(searchTimer); refreshLive(); }
    render();
    announce("Filters cleared. Your saved venues were kept.");
  }

  $("search").addEventListener("input", event => {
    filters.query = event.target.value;
    if (!liveSource) { render(); return; }
    clearTimeout(searchTimer);
    const seq = ++searchSeq;
    searchTimer = setTimeout(async () => {
      try {
        const results = await window.CubReviewExperience.searchDirectory(filters.query);
        if (seq !== searchSeq) return;
        activeVenues = results;
        renderCategories();
        render();
      } catch (error) { window.CubReviewExperience.message('Unable to search right now. Please try again.', true); }
    }, 230);
  });
  $("sort").addEventListener("change", event => { filters.sort = event.target.value; render(); });
  $("open-only").addEventListener("change", event => { filters.openOnly = event.target.checked; render(); });
  $("saved-only").addEventListener("click", () => { filters.savedOnly = !filters.savedOnly; render(); });
  categoryContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    filters.category = button.dataset.category;
    render();
    button.focus();
  });
  $("reset-filters").addEventListener("click", reset);
  $("empty-reset").addEventListener("click", () => { if (directoryState === "error") { connectDirectory(); return; } reset(); $("search").focus(); });
  $("random-venue").addEventListener("click", event => {
    const matches = filterVenues(activeVenues, liveSource ? { ...filters, query: "" } : filters, saved);
    if (matches.length) showVenue(matches[Math.floor(Math.random() * matches.length)], event.currentTarget, "reviews", true);
  });
  grid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) { toggleSave(Number(saveButton.dataset.save), saveButton); return; }
    const detailsButton = event.target.closest("[data-venue]");
    if (detailsButton) showVenue(activeVenues.find(venue => venue.id === Number(detailsButton.dataset.venue)), detailsButton, detailsButton.dataset.tab || "reviews");
  });
  $("dialog-content").addEventListener("click", event => {
    const button = event.target.closest("[data-save]");
    if (button) toggleSave(Number(button.dataset.save), button);
  });
  $("dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    dialog.classList.remove("holiday-mystery-reveal");
    if (lastDialogTrigger && lastDialogTrigger.isConnected) lastDialogTrigger.focus();
    else $("search").focus();
  });
  document.addEventListener("keydown", event => {
    const tag = document.activeElement?.tagName;
    if (event.key === "/" && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(tag) && !document.activeElement?.isContentEditable && !dialog.open) {
      event.preventDefault();
      $("search").focus();
    }
  });

  const menuButton = $("menu-toggle");
  const nav = $("main-nav");
  if (menuButton && nav) {
    const closeMenu = () => { menuButton.setAttribute("aria-expanded", "false"); nav.classList.remove("nav-open"); };
    menuButton.addEventListener("click", () => {
      const opening = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(opening));
      nav.classList.toggle("nav-open", opening);
    });
    nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("nav-open")) { closeMenu(); menuButton.focus(); } });
    document.addEventListener("click", event => { if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  }
  async function refreshLive() {
    if (!liveSource) { render(); return; }
    try {
      activeVenues = await window.CubReviewExperience.searchDirectory(filters.query);
      renderCategories();
      render();
    } catch (error) { window.CubReviewExperience.message('Unable to refresh venues. Please try again.', true); }
  }
  window.addEventListener('cub:open-venue', event => {
    const target = activeVenues.find(item => item.id === event.detail?.id);
    if (target) showVenue(target, $('my-reviews'), event.detail?.tab || 'reviews');
  });
  if (window.CubReviewExperience) {
    window.CubReviewExperience.init();
    window.CubReviewExperience.onDataChanged = refreshLive;
  }
  async function connectDirectory() {
    directoryState = "loading";
    render();
    try {
      if (!window.CubReviewExperience?.configured) throw new Error("Dining service unavailable");
      const venues = await window.CubReviewExperience.connect();
      if (!Array.isArray(venues)) throw new Error("Dining service unavailable");
      liveSource = true;
      directoryState = "ready";
      activeVenues = venues;
      renderCategories();
    } catch (error) {
      liveSource = false;
      directoryState = "error";
      activeVenues = [];
      window.CubReviewExperience?.updateMode(error);
    }
    render();
  }
  connectDirectory();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { sampleVenues, filterVenues, initialFilters, escapeHtml, getVenueBrand, venueArtwork, gingerbreadPosition, pickHolidayGreeter, shouldShowHolidayWelcome };
}