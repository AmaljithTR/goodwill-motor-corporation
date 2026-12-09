import { describe, expect, it } from "vitest";
import { createSampleCatalogue, normalise, slugify } from "./index";

const cat = createSampleCatalogue();

describe("brands", () => {
  it("lists the 18 authorised brands, each with products and a logo", async () => {
    const brands = await cat.brands();
    expect(brands).toHaveLength(18);
    for (const b of brands) {
      expect(b.count).toBeGreaterThan(0);
      expect(b.logo).toBe(`/brands/${b.slug}.png`);
    }
  });

  it("returns a brand with its products, and null for an unknown brand", async () => {
    const gates = await cat.brand("gates");
    expect(gates?.brand.name).toBe("Gates");
    expect(gates?.products.map((p) => p.name)).toContain("Timing belts");
    expect(gates?.products.every((p) => p.brandSlug === "gates")).toBe(true);
    expect(await cat.brand("nope")).toBeNull();
  });

  it("has no category or sub-category concept", async () => {
    const [p] = (await cat.search({})).items;
    expect(Object.keys(p)).not.toContain("categorySlug");
    expect(Object.keys(await cat.graph())).toEqual(["brands"]);
  });
});

describe("products", () => {
  it("keeps the same product line under two brands apart", async () => {
    const a = await cat.product("gates", "water-pumps");
    const b = await cat.product("gmb", "water-pumps");
    expect(a?.brandName).toBe("Gates");
    expect(b?.brandName).toBe("GMB");
    expect(a?.path).toBe("/brands/gates/water-pumps");
  });

  it("returns null for an unknown product or a product under the wrong brand", async () => {
    expect(await cat.product("gates", "nope")).toBeNull();
    expect(await cat.product("nbc", "water-pumps")).toBeNull();
  });

  it("shows related products from the same brand only", async () => {
    const rel = await cat.related("gates", "timing-belts", 3);
    expect(rel).toHaveLength(3);
    expect(rel.every((p) => p.brandSlug === "gates" && p.slug !== "timing-belts")).toBe(true);
  });

  it("lists every product path for the sitemap", async () => {
    const paths = await cat.allProductPaths();
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/brands/skf/all-kinds-of-bearings");
  });
});

describe("search", () => {
  it("finds products by name, ignoring case and punctuation", async () => {
    const r = await cat.search({ q: "TIMING belts" });
    expect(r.total).toBeGreaterThan(0);
    expect(r.items.every((p) => normalise(p.name).includes("timing"))).toBe(true);
  });

  it("finds a brand's products by brand name, alias or spelling", async () => {
    expect((await cat.search({ q: "hi-q" })).items.map((p) => p.name)).toEqual(["Brake pads", "Brake shoes"]);
    expect((await cat.search({ q: "hiq" })).total).toBe(2);
    expect((await cat.search({ q: "AEPL" })).items[0].brandName).toBe("Acey");
    expect((await cat.search({ q: "toyo" })).items[0].brandName).toBe("Tata TRAD");
  });

  it("needs every word to match, across product and brand", async () => {
    const r = await cat.search({ q: "gates water" });
    expect(r.items.map((p) => p.path)).toEqual(["/brands/gates/water-pumps"]);
    expect((await cat.search({ q: "gates zzz" })).total).toBe(0);
  });

  it("filters by brand", async () => {
    const r = await cat.search({ brand: "nbc" });
    expect(r.total).toBe(3);
  });

  it("paginates and clamps the page", async () => {
    const r = await cat.search({ pageSize: 10, page: 999 });
    expect(r.page).toBe(r.pages);
    expect(r.items.length).toBeGreaterThan(0);
    expect((await cat.search({ pageSize: 1000 })).pageSize).toBe(48);
  });

  it("ignores over-long queries safely", async () => {
    expect((await cat.search({ q: "a".repeat(5000) })).total).toBe(0);
  });
});

describe("graph", () => {
  it("lists each brand with its products", async () => {
    const g = await cat.graph();
    expect(g.brands).toHaveLength(18);
    expect(g.brands.find((b) => b.slug === "gates")?.products.length).toBe(6);
  });
});

describe("slugify", () => {
  it("makes url-safe slugs", () => {
    expect(slugify("Clock spring (horn ribbon)")).toBe("clock-spring-horn-ribbon");
    expect(slugify("Connectors (couplers) and holders")).toBe("connectors-couplers-and-holders");
  });
});
