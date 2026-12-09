import type { ProductView } from "./types";

/** Lower-case and drop everything but letters and digits, so "Hi-Q", "hi q" and "hiq" match. */
export const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export function haystack(p: ProductView, aliases: string[] = []): string {
  return normalise([p.name, p.brandName, ...aliases].join(" "));
}

/** Higher is better; 0 means no match. Every word typed must appear in the product or its brand. */
export function score(p: ProductView, q: string, aliases: string[] = []): number {
  const terms = q.toLowerCase().split(/\s+/).map(normalise).filter(Boolean);
  if (!terms.length) return 1;
  const all = haystack(p, aliases);
  if (!terms.every((t) => all.includes(t))) return 0;
  const name = normalise(p.name), brand = normalise(p.brandName);
  let s = 10;
  if (terms.every((t) => name.includes(t))) s += 20;
  if (name.startsWith(terms[0])) s += 10;
  if (terms.some((t) => brand === t)) s += 15;
  return s;
}
