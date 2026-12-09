import { describe, expect, it } from "vitest";
import { createSampleCatalogue, normalise } from "./index";
import { brandsByCategory, categories, products } from "./seed";

const cat = createSampleCatalogue();

describe("sample data", () => {
  it("is obviously fake", () => {
    expect(products.every((p) => p.partNumber.startsWith("SAMPLE-"))).toBe(true);
  });
  it("has unique slugs and part numbers", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.partNumber)).size).toBe(products.length);
  });
  it("only points at known categories, sub-categories and brands", () => {
    const subs = new Set(categories.flatMap((c) => c.subCategories.map((s) => s.slug)));
    const brandSlugs = new Set(Object.values(brandsByCategory).flat());
    for (const p of products) {
      expect(subs.has(p.subCategorySlug)).toBe(true);
      expect(brandSlugs.has(p.brandSlug)).toBe(true);
    }
  });
});

describe("search", () => {
  it("normalises punctuation and case", () => {
    expect(normalise("SAMPLE-1001")).toBe("sample1001");
  });
  it("finds a part number with or without the dash", async () => {
    for (const q of ["SAMPLE-1001", "sample1001", "sample 1001", "Sample1001"]) {
      const r = await cat.search({ q });
      expect(r.items[0]?.partNumber).toBe("SAMPLE-1001");
    }
  });
  it("puts an exact part number first", async () => {
    const r = await cat.search({ q: "SAMPLE-1002" });
    expect(r.items[0].partNumber).toBe("SAMPLE-1002");
  });
  it("matches words in any order", async () => {
    const r = await cat.search({ q: "belt timing" });
    expect(r.items.length).toBeGreaterThan(0);
    expect(r.items.every((p) => /belt/i.test(p.name))).toBe(true);
  });
  it("filters by category, sub-category and brand together", async () => {
    const all = await cat.search({ pageSize: 48 });
    const r = await cat.search({ category: "cooling", pageSize: 48 });
    expect(r.total).toBeGreaterThan(0);
    expect(r.total).toBeLessThan(all.total);
    expect(r.items.every((p) => p.categorySlug === "cooling")).toBe(true);
    const sub = await cat.search({ sub: "hoses" });
    expect(sub.items.every((p) => p.subCategorySlug === "hoses")).toBe(true);
    const both = await cat.search({ category: "cooling", brand: "nbc" });
    expect(both.total).toBe(0);
  });
  it("never shows drafts", async () => {
    const r = await cat.search({ pageSize: 48 });
    expect(r.items.every((p) => p.published)).toBe(true);
    expect(r.total).toBe(products.filter((p) => p.published).length);
  });
  it("returns nothing for gibberish", async () => {
    expect((await cat.search({ q: "zzzzqqq" })).total).toBe(0);
  });
  it("clamps page numbers and sizes", async () => {
    const r = await cat.search({ page: 999, pageSize: 5 });
    expect(r.page).toBe(r.pages);
    const bad = await cat.search({ page: Number.NaN, pageSize: 100000 });
    expect(bad.page).toBe(1);
    expect(bad.pageSize).toBe(48);
  });
  it("ignores overlong queries safely", async () => {
    const r = await cat.search({ q: "a".repeat(5000) });
    expect(r.total).toBe(0);
  });
});

describe("graph and related", () => {
  it("lists every category and brand, listed or not", async () => {
    const g = await cat.graph();
    expect(g.categories.length).toBe(categories.length);
    expect(g.categories.some((c) => c.listed === 0)).toBe(true);
    expect(g.brands.every((b) => b.categorySlugs.length > 0)).toBe(true);
  });
  it("suggests products from the same sub-category first", async () => {
    const p = (await cat.search({ q: "SAMPLE-1001" })).items[0];
    const rel = await cat.related(p.slug);
    expect(rel.length).toBeGreaterThan(0);
    expect(rel.find((r) => r.slug === p.slug)).toBeUndefined();
    expect(rel[0].subCategorySlug).toBe(p.subCategorySlug);
  });
  it("returns null for an unknown product", async () => {
    expect(await cat.product("nope")).toBeNull();
  });
});
