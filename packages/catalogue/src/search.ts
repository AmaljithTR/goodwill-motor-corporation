import type { Product, ProductView } from "./types";

/** Lower-case and drop everything but letters and digits, so "SAMPLE-1001", "sample 1001" and "sample1001" match. */
export const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export function haystack(p: ProductView): string {
  return normalise([p.name, p.partNumber, p.brandName, p.subCategoryName, p.categoryName].join(" "));
}

/** Higher is better; 0 means no match. */
export function score(p: ProductView, q: string): number {
  const terms = q.toLowerCase().split(/\s+/).map(normalise).filter(Boolean);
  if (!terms.length) return 1;
  const whole = normalise(q);
  const part = normalise(p.partNumber);
  const name = normalise(p.name);
  const all = haystack(p);
  if (!terms.every((t) => all.includes(t))) {
    return whole && part.includes(whole) ? 50 : 0;
  }
  let s = 10;
  if (part === whole) s += 100;
  else if (part.startsWith(whole)) s += 60;
  else if (part.includes(whole)) s += 40;
  if (name.startsWith(terms[0])) s += 20;
  if (terms.every((t) => name.includes(t))) s += 10;
  return s;
}

export type { Product };
