import { brands, products } from "./seed";
import { score } from "./search";
import type { BrandWithCount, Catalogue, Product, ProductView, SearchQuery, SearchResult } from "./types";

const brandBySlug = new Map(brands.map((b) => [b.slug, b]));

const view = (p: Product): ProductView => {
  const b = brandBySlug.get(p.brandSlug)!;
  return { ...p, brandName: b.name, brandLogo: b.logo, path: `/brands/${p.brandSlug}/${p.slug}` };
};
const published = () => products.filter((p) => p.published).map(view);
const withCount = (): BrandWithCount[] => {
  const all = published();
  return brands.map((b) => ({ ...b, count: all.filter((p) => p.brandSlug === b.slug).length }));
};

/** Read-only catalogue held in memory. Works on any host. */
export function createSampleCatalogue(): Catalogue {
  return {
    async brands() {
      return withCount();
    },
    async brand(slug) {
      const brand = withCount().find((b) => b.slug === slug);
      if (!brand) return null;
      return { brand, products: published().filter((p) => p.brandSlug === slug) };
    },
    async search(q: SearchQuery): Promise<SearchResult> {
      const pageSize = Math.min(48, Math.max(1, q.pageSize ?? 24));
      let list = published();
      if (q.brand) list = list.filter((p) => p.brandSlug === q.brand);
      const text = (q.q ?? "").trim().slice(0, 80);
      const ranked = list
        .map((p) => ({ p, s: score(p, text, brandBySlug.get(p.brandSlug)?.aliases) }))
        .filter((x) => x.s > 0);
      ranked.sort((a, b) => b.s - a.s || a.p.brandName.localeCompare(b.p.brandName) || a.p.name.localeCompare(b.p.name));
      const total = ranked.length;
      const pages = Math.max(1, Math.ceil(total / pageSize));
      const page = Math.min(pages, Math.max(1, Math.floor(q.page ?? 1) || 1));
      return { items: ranked.slice((page - 1) * pageSize, page * pageSize).map((x) => x.p), total, page, pageSize, pages };
    },
    async product(brandSlug, slug) {
      return published().find((p) => p.brandSlug === brandSlug && p.slug === slug) ?? null;
    },
    async related(brandSlug, slug, limit = 4) {
      return published().filter((p) => p.brandSlug === brandSlug && p.slug !== slug).slice(0, limit);
    },
    async graph() {
      const all = published();
      return { brands: withCount().map((b) => ({ ...b, products: all.filter((p) => p.brandSlug === b.slug).map((p) => ({ slug: p.slug, name: p.name })) })) };
    },
    async allProductPaths() {
      return published().map((p) => p.path);
    },
  };
}
