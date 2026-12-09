import data from "./data.json";
export const { brands, products } = data;
export const logos = import.meta.glob("./brands/*.webp", { eager: true, query: "?url", import: "default" });
export const logoOf = (slug) => logos[`./brands/${slug}.webp`];
export const brandOf = (slug) => brands.find((b) => b.slug === slug);
export const linesOf = (slug) => products.filter((p) => p.brand === slug);
export const productOf = (b, p) => products.find((x) => x.brand === b && x.slug === p);
export const site = {
  name: "Goodwill Motor Corporation",
  address: "40/3288, PJ Antony Road, Palarivattom, Cochin 682025",
  phones: [{ label: "+91 484 7965816", tel: "+914847965816" }, { label: "+91 96457 65816", tel: "+919645765816" }, { label: "+91 94006 66765", tel: "+919400666765" }],
  wa: "919645765816", email: "goodwillmotorcorporation@gmail.com", designer: "918075444462",
};
export const waLink = (msg) => `https://wa.me/${site.wa}?text=${encodeURIComponent(msg)}`;
export const productMsg = (name, brand) => `Hi ${site.name}, I would like to enquire about ${name} from ${brand}. Please confirm fit, price and availability.`;
export const generalMsg = (what) => `Hi ${site.name}, I am looking for ${what || "a part"}. Please confirm fit, price and availability.`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.name + " " + site.address)}`;
export const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export function search(q, brand) {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const words = q.toLowerCase().split(/\s+/).map(norm).filter(Boolean);
  return products.filter((p) => {
    if (brand && p.brand !== brand) return false;
    const b = brandOf(p.brand); const hay = norm([p.name, b.name, b.fullName || "", ...b.aliases].join(" "));
    return words.every((w) => hay.includes(w));
  });
}

/* Routing under /v3. history.pushState can throw in sandboxed frames, so fall back to an in-memory route. */
export const BASE = "/v3";
export const mem = { hash: null };
export const currentHash = () => mem.hash ?? ((location.pathname.slice(BASE.length) || "/") + location.search);
export function setHash(to, replace) {
  const url = BASE + (to === "/" ? "" : to);
  try { replace ? history.replaceState(null, "", url) : history.pushState(null, "", url); mem.hash = null; return; } catch (e) {}
  mem.hash = to;
}

/* Columns that fill every row where possible (6 cards: 3 + 3, 8: 4 + 4). */
export const colsFor = (n) => (n <= 5 ? Math.max(n, 1) : [4, 3].find((c) => n % c === 0) || 4);
