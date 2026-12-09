/** A brand we distribute. Products belong to exactly one brand. There are no categories. */
export type Brand = {
  slug: string;
  name: string;
  /** Registered company name when it differs from the name customers know. */
  fullName?: string;
  /** Other names customers use for the brand, so search finds it. */
  aliases?: string[];
  /** Path to the logo image. */
  logo: string;
};

export type Product = {
  /** Unique within its brand. The full address is /brands/<brandSlug>/<slug>. */
  slug: string;
  brandSlug: string;
  name: string;
  summary: string;
  published: boolean;
};

export type ProductView = Product & { brandName: string; brandLogo: string; path: string };

export type SearchQuery = { q?: string; brand?: string; page?: number; pageSize?: number };

export type SearchResult = { items: ProductView[]; total: number; page: number; pageSize: number; pages: number };

export type BrandWithCount = Brand & { count: number };

/** Everything the parts network needs: every brand and the products under it. */
export type Graph = { brands: (BrandWithCount & { products: { slug: string; name: string }[] })[] };

/** The only way pages read catalogue data. A D1 version replaces the sample one later. */
export interface Catalogue {
  brands(): Promise<BrandWithCount[]>;
  brand(slug: string): Promise<{ brand: BrandWithCount; products: ProductView[] } | null>;
  search(query: SearchQuery): Promise<SearchResult>;
  product(brandSlug: string, slug: string): Promise<ProductView | null>;
  related(brandSlug: string, slug: string, limit?: number): Promise<ProductView[]>;
  graph(): Promise<Graph>;
  allProductPaths(): Promise<string[]>;
}
