import { expect, test, type Page } from "@playwright/test";

const watch = (page: Page) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  return problems;
};

test("home page loads without errors and search works", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Every part you need");
  await page.locator(".hsearch").getByRole("searchbox").fill("sample1001");
  await page.locator(".hsearch").getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/\/catalog\?q=sample1001/);
  await expect(page.getByRole("heading", { level: 3 }).first()).toContainText("Timing belt");
  expect(problems).toEqual([]);
});

test("part numbers match with or without dashes and spaces", async ({ page }) => {
  for (const q of ["SAMPLE-1001", "sample 1001", "sample1001"]) {
    await page.goto(`/catalog?q=${encodeURIComponent(q)}`);
    await expect(page.locator(".grid .card").first()).toContainText("SAMPLE-1001");
  }
});

test("filters narrow results and keep a shareable address", async ({ page }) => {
  await page.goto("/catalog");
  const all = await page.locator(".grid .card").count();
  await page.locator(".filters").getByRole("link", { name: "Cooling" }).click();
  await expect(page).toHaveURL(/category=cooling/);
  const cooling = await page.locator(".grid .card").count();
  expect(cooling).toBeGreaterThan(0);
  expect(cooling).toBeLessThan(all);
  await page.locator(".filters").getByRole("link", { name: "Hoses" }).click();
  await expect(page).toHaveURL(/sub=hoses/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hoses");
});

test("an empty search offers WhatsApp, and an unlisted category says coming soon", async ({ page }) => {
  await page.goto("/catalog?q=zzzzqqq");
  await expect(page.getByText("No matching products")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute("href", /wa\.me\/919645765816/);
  await page.goto("/catalog?category=engine");
  await expect(page.getByText("Online listing coming soon")).toBeVisible();
});

test("product page has working enquiry links with the part number", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/product/timing-belt-kit-sample-1001");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Timing belt kit");
  const wa = await page.getByRole("link", { name: /Enquire on WhatsApp/ }).getAttribute("href");
  expect(decodeURIComponent(wa!)).toContain("SAMPLE-1001");
  await expect(page.getByRole("link", { name: /Call/ })).toHaveAttribute("href", /^tel:\+91/);
  expect(await page.getByRole("link", { name: "Email us" }).getAttribute("href")).toMatch(/^mailto:goodwillmotorcorporation@gmail\.com\?subject=/);
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(JSON.parse(ld!).sku).toBe("SAMPLE-1001");
  expect(problems).toEqual([]);
});

test("the parts network lists every category and brand and traces connections", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/");
  const net = page.locator(".web");
  await net.scrollIntoViewIfNeeded();
  await expect(net.locator("button.k2")).toHaveCount(12);
  await expect(net.locator("button.k1")).toHaveCount(11);
  await net.locator("button.k2", { hasText: "Bearings" }).dispatchEvent("click");
  await expect(page.locator(".webinfo")).toContainText("Bearings");
  await expect(page.locator(".webinfo").getByRole("link", { name: /See products/ })).toHaveAttribute("href", "/catalog?category=bearings");
  await expect(net.locator("button.k0:visible").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await net.locator("button.k1", { hasText: "Toyo" }).dispatchEvent("click");
  await expect(page.locator(".webinfo").getByRole("link", { name: /WhatsApp/ })).toBeVisible();
  expect(problems).toEqual([]);
});

test("the network can be used with the keyboard", async ({ page }) => {
  await page.goto("/");
  const btn = page.locator(".web button.k2", { hasText: "Cooling" });
  await btn.scrollIntoViewIfNeeded();
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-pressed", "true");
});

test("brands, about, contact, robots and sitemap respond", async ({ page, request }) => {
  for (const [path, text] of [["/brands", "Brands"], ["/about", "We serve differently"], ["/contact", "Talk to us"]] as const) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(text);
  }
  await page.goto("/brands");
  await expect(page.getByText("Online listing coming soon").first()).toBeVisible();
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
  const map = await request.get("/sitemap.xml");
  const xml = await map.text();
  expect(xml).toContain("/product/timing-belt-kit-sample-1001");
  expect(xml).not.toMatch(/<loc>[^<]*&(?!amp;)/);
});

test("unknown pages return 404 with a way forward", async ({ page, request }) => {
  expect((await request.get("/no-such-page")).status()).toBe(404);
  expect((await request.get("/product/nope")).status()).toBe(404);
  await page.goto("/product/nope");
  await expect(page.getByText("We could not find that page")).toBeVisible();
});

test("light by default; the theme toggle sticks", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("floating contact opens WhatsApp, call and email, and closes on Escape", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Contact us" }).click();
  const opts = page.locator(".opts");
  await expect(opts.getByRole("link", { name: "WhatsApp" })).toBeVisible();
  await expect(opts.getByRole("link", { name: "Call" })).toHaveAttribute("href", /^tel:/);
  await page.keyboard.press("Escape");
  await expect(opts).toHaveCount(0);
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/catalog", "/product/timing-belt-kit-sample-1001", "/brands", "/contact"]) {
      await page.goto(path);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(extra, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("pages work without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/catalog?category=cooling");
  await expect(page.locator(".grid .card").first()).toBeVisible();
  await page.goto("/product/timing-belt-kit-sample-1001");
  await expect(page.getByRole("link", { name: /Enquire on WhatsApp/ })).toBeVisible();
  await ctx.close();
});
