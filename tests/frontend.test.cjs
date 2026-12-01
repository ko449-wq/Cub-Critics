"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { sampleVenues, filterVenues, initialFilters, escapeHtml } = require("../app.js");

const all = () => initialFilters();

test("demo venues have unique identifiers, menus, and usable artwork colors", () => {
  assert.equal(sampleVenues.length, 9);
  assert.equal(new Set(sampleVenues.map(venue => venue.id)).size, sampleVenues.length);
  for (const venue of sampleVenues) {
    assert.ok(venue.menu.length >= 3);
    assert.ok(venue.tags.length >= 1);
    assert.equal(venue.colors.length, 2);
    assert.ok(venue.colors.every(color => /^#[0-9a-f]{6}$/i.test(color)));
  }
});

test("category controls filter Asian venues without affecting other categories", () => {
  const results = filterVenues(sampleVenues, { ...all(), category: "Asian" });
  assert.deepEqual(results.map(venue => venue.name), ["Noodle Lab", "Golden Wok"]);
});

test("search matches categories, tags, and sample menu items without case sensitivity", () => {
  assert.deepEqual(filterVenues(sampleVenues, { ...all(), query: "  TOFU  " }).map(venue => venue.name), ["Noodle Lab"]);
  assert.ok(filterVenues(sampleVenues, { ...all(), query: "vegetarian" }).some(venue => venue.name === "The Green Table"));
  assert.deepEqual(filterVenues(sampleVenues, { ...all(), query: "cupcake" }).map(venue => venue.name), ["Sweet Spot"]);
});

test("multiword search requires every term and handles extra whitespace", () => {
  const results = filterVenues(sampleVenues, { ...all(), query: "rice   bowls" });
  assert.deepEqual(results.map(venue => venue.name), ["Golden Wok"]);
});

test("sample availability toggle excludes fictional closed venues", () => {
  const results = filterVenues(sampleVenues, { ...all(), openOnly: true });
  assert.ok(results.length > 0);
  assert.ok(results.every(venue => venue.open));
});

test("saved-only mode uses a supplied browser shortlist", () => {
  const results = filterVenues(sampleVenues, { ...all(), savedOnly: true }, new Set([4, 8]));
  assert.deepEqual(results.map(venue => venue.name), ["Sweet Spot", "Tiger Pizza"]);
});

test("saved-only, category and availability filters compose", () => {
  const results = filterVenues(sampleVenues,
    { ...all(), savedOnly: true, category: "Pizza", openOnly: true },
    new Set([1, 4, 8]));
  assert.deepEqual(results.map(venue => venue.name), ["Tiger Pizza"]);
});

test("sorting by rating, reviews, or name uses expected ordering", () => {
  assert.equal(filterVenues(sampleVenues, all())[0].name, "Noodle Lab");
  assert.equal(filterVenues(sampleVenues, { ...all(), sort: "reviews" })[0].name, "Tiger Pizza");
  assert.equal(filterVenues(sampleVenues, { ...all(), sort: "name" })[0].name, "Campus Kitchen");
});

test("filters do not mutate the original sample directory", () => {
  const order = sampleVenues.map(venue => venue.id);
  filterVenues(sampleVenues, { ...all(), sort: "name" });
  assert.deepEqual(sampleVenues.map(venue => venue.id), order);
});

test("rendered text is escaped rather than interpreted as HTML", () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  assert.equal(escapeHtml("fish & chips"), "fish &amp; chips");
});

test("page exposes every required interactive control", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const requiredIds = [
    "search", "sort", "categories", "open-only", "saved-only", "saved-count",
    "random-venue", "result-count", "reset-filters", "empty-reset", "venue-grid",
    "empty-state", "venue-dialog", "dialog-content", "dialog-close",
    "interaction-message", "menu-toggle", "main-nav"
  ];
  for (const id of requiredIds) {
    assert.match(html, new RegExp('id="' + id + '"'), "Missing interactive element " + id);
  }
  assert.doesNotMatch(html, /DEMO DATA ONLY/);
  assert.match(html, /id="data-mode"/);
  assert.doesNotMatch(html, /Demo student|Sample open|Deployed prototype|SPRINT 01|Loading sample venues/);
  assert.match(html, /id="empty-title"/);
  assert.match(html, /id="empty-description"/);
  assert.match(html, /id="my-reviews"/);
});

test("styles cover card components, action buttons, and responsive navigation", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
  for (const selector of [".card-art", ".card-body", ".card-top-tag", ".filter-btn",
    ".save-button", ".dialog-save", ".saved-toggle", ".surprise-button",
    ".menu-toggle", ".nav.nav-open"]) {
    assert.ok(css.includes(selector), "Missing style for " + selector);
  }
});

test("Christmas flight stays inside the hero and loops horizontally", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "review-experience.css"), "utf8");
  assert.match(html, /class="santa-flight-lane"/);
  assert.match(html, /<section class="hero">[\s\S]*?class="santa-flight-lane"/);
  assert.equal((html.match(/<use href="#cc-reindeer"/g) || []).length, 3);
  assert.match(html, /id="pause-holiday-motion"/);
  assert.match(css, /animation:cc-santa-cross 19s linear infinite/);
  assert.doesNotMatch(css, /cc-santa-world-route|cc-santa-direction/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /animation-play-state:paused/);
});

test("gingerbread greetings fit above or below buttons and stay inside the viewport", () => {
  const { gingerbreadPosition } = require("../app.js");
  assert.deepEqual(gingerbreadPosition({left:100,width:100,top:160,bottom:200},800,600), {left:94,top:72,above:true});
  assert.deepEqual(gingerbreadPosition({left:0,width:40,top:10,bottom:40},320,600), {left:8,top:48,above:false});
  assert.equal(gingerbreadPosition({left:310,width:20,top:100,bottom:140},320,600).left,200);
  const script = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "review-experience.css"), "utf8");
  assert.match(script, /initGingerbreadGreetings\(\);/);
  assert.match(script, /pointerover/);
  assert.match(css, /cc-cookie-pop/);
});

test("public directory never renders fixture restaurants on load or connection failure", () => {
  const script = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  assert.match(script, /let activeVenues = \[\]/);
  assert.doesNotMatch(script, /let activeVenues = sampleVenues/);
  assert.match(script, /directoryState = "error"/);
  assert.match(script, /Dining information unavailable/);
});

test("holiday hover greeters vary their character and greeting without immediate repetition", () => {
  const { pickHolidayGreeter } = require("../app.js");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const seen = new Set();
  for (let index = 0; index < 8; index++) {
    const picked = pickHolidayGreeter(-1, () => (index + .1) / 8);
    assert.match(html, new RegExp('id="' + picked.symbol + '"'));
    assert.ok(picked.greeting.length > 0);
    seen.add(picked.symbol);
    assert.notEqual(pickHolidayGreeter(index, () => 0).index, index);
  }
  assert.equal(seen.size, 8);
});

test("holiday welcome is shown once per browser and safely handles unavailable storage", () => {
  const { shouldShowHolidayWelcome } = require("../app.js");
  assert.equal(shouldShowHolidayWelcome({ getItem: () => null }), true);
  assert.equal(shouldShowHolidayWelcome({ getItem: () => "seen" }), false);
  assert.equal(shouldShowHolidayWelcome({ getItem: () => { throw Error("blocked"); } }), false);
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const script = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const review = fs.readFileSync(path.join(__dirname, "..", "review-experience.js"), "utf8");
  assert.match(html, /id="holiday-welcome"/);
  assert.match(html, /id="welcome-skip"/);
  assert.match(html, /id="cc-holiday-tiger"/);
  assert.match(script, /cub:holiday-review/);
  assert.match(review, /if \(!editing\) root.dispatchEvent/);
});

test("snow falls across the entire viewport and the wandering elf is removed", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "review-experience.css"), "utf8");
  assert.match(html, /<body class="christmas-edition">\s*<div class="christmas-snow" aria-hidden="true"><\/div>/);
  assert.equal((html.match(/class="christmas-snow"/g) || []).length, 1);
  assert.doesNotMatch(html, /class="holiday-walker"/);
  assert.doesNotMatch(css, /holiday-walker|cc-elf-walk|cc-elf-step/);
  assert.match(css, /\.christmas-edition > \.christmas-snow\s*\{\s*position:fixed; inset:0; pointer-events:none/);
  assert.match(css, /animation:cc-snow-drift 12s linear infinite/);
  assert.match(html, /id="cc-hover-elf"/);
});

test("Christmas perimeter lights stay fixed during scrolling, are decorative and pausable", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "review-experience.css"), "utf8");
  for (const side of ["top","bottom","left","right"]) {
    assert.match(html, new RegExp("border-lights-" + side));
    assert.match(css, new RegExp("border-lights-" + side));
  }
  assert.match(css, /\.christmas-edition \.site-border-lights\s*\{\s*position:fixed/);
  assert.match(css, /pointer-events:none/);
  assert.match(css, /pause-holiday-motion:checked\) \.site-border-lights i \{ animation-play-state:paused/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.equal((html.match(/class="site-border-lights"/g) || []).length, 1);
});
