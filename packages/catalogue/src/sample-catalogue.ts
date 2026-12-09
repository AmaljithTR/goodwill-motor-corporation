import { brands, brandsByCategory, categories, products } from "./seed";
import { score } from "./search";
import type { Brand, Catalogue, Category, Graph, Product, ProductView, SearchQuery, SearchResult } from "./types";

const catName = new Map(categories.map((c) => [c.slug, c.name]));
const subName = new Map(categories.flatMap((c) => c.subCategories.map((s) => [s.slug, s.name] as const)));
const brandName = new Map(brands.map((b) => [b.slug, b.name]));

const view = (p: Product): ProductView => ({
  ...p,
  categoryName: catName.get(p.categorySlug) ?? p.categorySlug,
  subCategoryName: subName.get(p.subCategorySlug) ?? p.subCategorySlug,
  brandName: brandName.get(p.brandSlug) ?? p.brandSlug,
});

const published = () => products.filter((p) => p.published).map(view);

/** Read-only catalogue held in memory. Works on any host. */
export function createSampleCatalogue(): Catalogue {
  return {
    async categories(): Promise<Category[]> {
      return categories;
    },
    async brands(): Promise<(Brand & { listed: number })[]> {
      const all = published();
      return brands.map((b) => ({ ...b, listed: all.filter((p) => p.brandSlug === b.slug).length }));
    },
    async search(q: SearchQuery): Promise<SearchResult> {
      const pageSize = Math.min(48, Math.max(1, q.pageSize ?? 12));
      let list = published();
      if (q.category) list = list.filter((p) => p.categorySlug === q.category);
      if (q.sub) list = list.filter((p) => p.subCategorySlug === q.sub);
      if (q.brand) list = list.filter((p) => p.brandSlug === q.brand);
      const text = (q.q ?? "").trim().slice(0, 80);
      const ranked = list.map((p) => ({ p, s: score(p, text) })).filter((x) => x.s > 0);
      ranked.sort((a, b) => b.s - a.s || a.p.name.localeCompare(b.p.name) || a.p.partNumber.localeCompare(b.p.partNumber));
      const total = ranked.length;
      const pages = Math.max(1, Math.ceil(total / pageSize));
      const page = Math.min(pages, Math.max(1, Math.floor(q.page ?? 1) || 1));
      return { items: ranked.slice((page - 1) * pageSize, page * pageSize).map((x) => x.p), total, page, pageSize, pages };
    },
    async product(slug) {
      return published().find((p) => p.slug === slug) ?? null;
    },
    async related(slug, limit = 4) {
      const all = published();
      const me = all.find((p) => p.slug === slug);
      if (!me) return [];
      return all
        .filter((p) => p.slug !== slug)
        .map((p) => ({ p, s: (p.subCategorySlug === me.subCategorySlug ? 2 : 0) + (p.categorySlug === me.categorySlug ? 1 : 0) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, limit)
        .map((x) => x.p);
    },
    async graph(): Promise<Graph> {
      const all = published();
      return {
        categories: categories.map((c) => ({
          slug: c.slug, name: c.name, subs: c.subCategories.map((x) => ({ ...x, listed: all.filter((p) => p.subCategorySlug === x.slug).length })), brandSlugs: brandsByCategory[c.slug] ?? [],
          listed: all.filter((p) => p.categorySlug === c.slug).length,
        })),
        brands: brands.map((b) => ({
          ...b, categorySlugs: categories.filter((c) => (brandsByCategory[c.slug] ?? []).includes(b.slug)).map((c) => c.slug),
          listed: all.filter((p) => p.brandSlug === b.slug).length,
        })),
      };
    },
    async allProductSlugs() {
      return published().map((p) => p.slug);
    },
  };
}
