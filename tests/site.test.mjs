import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("Google Maps URL searches for The Chop Shop Barbershop instead of bare street address", () => {
  const siteTs = fs.readFileSync(path.join(root, "src/content/site.ts"), "utf8");
  assert.doesNotMatch(siteTs, /maps\.google\.com\/\?q=501b/);
  assert.match(siteTs, /The\+Chop\+Shop\+Barbershop/);
});

test("sitemap excludes off-site /book redirect", () => {
  const sitemapTs = fs.readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
  assert.doesNotMatch(sitemapTs, /\/book/);
});

test("PageHero and NotFound wrap hero content to prevent desktop horizontal split", () => {
  const pageHero = fs.readFileSync(path.join(root, "src/components/page-hero.tsx"), "utf8");
  const notFound = fs.readFileSync(path.join(root, "src/app/not-found.tsx"), "utf8");
  assert.match(pageHero, /className="hero__content"/);
  assert.match(notFound, /className="hero__content"/);
  assert.doesNotMatch(pageHero, /className="hero reveal"/);
});

test("Homepage title includes business name and omits hero opacity reveal", () => {
  const home = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
  assert.match(home, /The Chop Shop \| Barbershop in Watsonville, CA/);
  assert.doesNotMatch(home, /className="hero reveal"/);
});

test("ReviewMarquee provides Pause toggle and hides duplicate track from screen readers", () => {
  const marquee = fs.readFileSync(path.join(root, "src/components/review-marquee.tsx"), "utf8");
  assert.match(marquee, /aria-controls="review-marquee"/);
  assert.match(marquee, /"Resume reviews" : "Pause reviews"/);
  assert.match(marquee, /aria-hidden="true"/);
});

test("BooksyButton preserves visible label in aria-label (WCAG 2.5.3)", () => {
  const btn = fs.readFileSync(path.join(root, "src/components/booksy-button.tsx"), "utf8");
  assert.doesNotMatch(btn, /Book an appointment on Booksy/);
});

test("next.config enables AVIF and WebP image optimization", () => {
  const cfg = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(cfg, /image\/avif/);
  assert.match(cfg, /image\/webp/);
});

test("the mobile header remains available below the wider desktop navigation breakpoint", () => {
  const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  assert.match(css, /\.mobile-toggle\s*\{\s*display:\s*flex/);
  assert.match(css, /@media \(min-width: 64rem\)\s*\{\s*\.desktop-only\s*\{\s*display:\s*inline-flex;\s*\}\s*\.mobile-toggle\s*\{\s*display:\s*none/);
});

test("gallery updates the announced slide from the track's scroll position", () => {
  const gallery = fs.readFileSync(path.join(root, "src/components/gallery-slider.tsx"), "utf8");
  assert.match(gallery, /onScroll=\{handleScroll\}/);
  assert.match(gallery, /track\.scrollLeft/);
  assert.match(gallery, /Photo \{activeIndex \+ 1\} of/);
});

test("Julio, Danny, and Zeke have individual Booksy profile links on their cards", () => {
  const site = fs.readFileSync(path.join(root, "src/content/site.ts"), "utf8");
  const barbers = fs.readFileSync(path.join(root, "src/app/barbers/page.tsx"), "utf8");
  assert.match(site, /name: "Julio",[^{}]*booksyUrl: "https:\/\/booksy\.com\/en-us\/476805_/);
  assert.match(site, /name: "Danny",[^{}]*booksyUrl: "https:\/\/booksy\.com\/en-us\/61792_/);
  assert.match(site, /name: "Zeke",[^{}]*booksyUrl: "https:\/\/booksy\.com\/en-us\/309148_/);
  assert.match(barbers, /href=\{barber\.booksyUrl\}/);
});
