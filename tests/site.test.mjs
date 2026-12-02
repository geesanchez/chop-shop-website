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
  assert.match(marquee, /aria-pressed=/);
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
