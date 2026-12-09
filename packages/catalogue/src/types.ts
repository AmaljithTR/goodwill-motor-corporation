export type SubCategory = { slug: string; name: string };
export type Category = { slug: string; name: string; blurb: string; subCategories: SubCategory[] };
export type Brand = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  partNumber: string;
  categorySlug: string;
  subCategorySlug: string;
  brandSlug: string;
  summary: string;
  published: boolean;
};

export type ProductView = Product & {
  categoryName: string;
  subCategoryName: string;
  brandName: string;
};

export type SearchQuery = {
  q?: string;
  category?: string;
  sub?: string;
  brand?: string;
  page?: number;
  pageSize?: number;
};

export type SearchResult = {
  items: ProductView[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
};

/** Everything the parts network needs: every category and brand, listed or not. */
export type Graph = {
  categories: { slug: string; name: string; subs: (SubCategory & { listed: number })[]; brandSlugs: string[]; listed: number }[];
  brands: (Brand & { categorySlugs: string[]; listed: number })[];
};

/** The only way pages read catalogue data. A D1 version replaces the sample one later. */
export interface Catalogue {
  categories(): Promise<Category[]>;
  brands(): Promise<(Brand & { listed: number })[]>;
  search(query: SearchQuery): Promise<SearchResult>;
  product(slug: string): Promise<ProductView | null>;
  related(slug: string, limit?: number): Promise<ProductView[]>;
  graph(): Promise<Graph>;
  allProductSlugs(): Promise<string[]>;
}
