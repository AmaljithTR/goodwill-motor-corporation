import { expect, test, type Page } from "@playwright/test";

const watch = (page: Page) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`http ${r.status()}: ${r.url()}`));
  return problems;
};

test("home shows every brand logo, and each loads", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("18 trusted brands");
  const logos = page.locator(".wall img.blogo");
  await expect(logos).toHaveCount(18);
  const broken = await logos.evaluateAll(async (imgs) => {
    await Promise.all((imgs as HTMLImageElement[]).map((i) => i.decode().catch(() => {})));
    return (imgs as HTMLImageElement[]).filter((i) => !i.naturalWidth).map((i) => i.alt);
  });
  expect(broken).toEqual([]);
  expect(problems).toEqual([]);
});

test("there are no categories anywhere in the site", async ({ page }) => {
  for (const path of ["/", "/brands", "/products", "/brands/gates"]) {
    await page.goto(path);
    expect(await page.locator("body").innerText(), path).not.toMatch(/categor/i);
  }
  expect((await page.request.get("/catalog")).status()).toBe(404);
});

test("a brand tile opens its page with its products", async ({ page }) => {
  await page.goto("/");
  await page.locator(".wall").getByRole("link", { name: /^Gates/ }).click();
  await expect(page).toHaveURL(/\/brands\/gates$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gates");
  await expect(page.locator(".grid .card")).toHaveCount(6);
  await expect(page.locator(".grid .card").first()).toContainText("Micro V belts");
});

test("brands page lists all 18 brands with counts", async ({ page }) => {
  await page.goto("/brands");
  await expect(page.locator(".bcard")).toHaveCount(18);
  await expect(page.getByRole("link", { name: "NBC, 3 products" })).toBeVisible();
});

test("search finds products by name, brand and alias", async ({ page }) => {
  await page.goto("/");
  await page.locator(".hsearch").getByRole("searchbox").fill("timing belts");
  await page.locator(".hsearch").getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(/\/products\?q=timing\+belts/);
  await expect(page.locator(".grid .card").first()).toContainText("Timing belts");
  await page.goto("/products?q=aepl");
  await expect(page.locator(".grid .card").first()).toContainText("Acey");
  await page.goto("/products?q=hi-q");
  await expect(page.locator(".grid .card")).toHaveCount(2);
});

test("the products page filters by brand and shows an empty state", async ({ page }) => {
  await page.goto("/products");
  const all = await page.locator(".grid .card").count();
  await page.locator(".filters").getByRole("link", { name: "SKF" }).click();
  await expect(page).toHaveURL(/brand=skf/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("SKF products");
  expect(await page.locator(".grid .card").count()).toBeLessThan(all);
  await page.goto("/products?q=zzzzqqq");
  await expect(page.getByText("No matching products")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute("href", /wa\.me\/919645765816/);
});

test("product page has enquiry links naming the product and brand", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/brands/gates/timing-belts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Timing belts");
  const wa = decodeURIComponent((await page.getByRole("link", { name: /Enquire on WhatsApp/ }).getAttribute("href"))!);
  expect(wa).toContain("Timing belts");
  expect(wa).toContain("Gates");
  await expect(page.getByRole("link", { name: /^Call/ })).toHaveAttribute("href", /^tel:\+91/);
  expect(await page.getByRole("link", { name: "Email us" }).getAttribute("href")).toMatch(/^mailto:goodwillmotorcorporation@gmail\.com\?subject=/);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  expect(ld.brand.name).toBe("Gates");
  await expect(page.locator(".related .card")).toHaveCount(4);
  expect(problems).toEqual([]);
});

test("the same product line under two brands stays separate", async ({ page }) => {
  await page.goto("/brands/gmb/water-pumps");
  await expect(page.locator(".pbrand")).toContainText("GMB");
  await page.goto("/brands/gates/water-pumps");
  await expect(page.locator(".pbrand")).toContainText("Gates");
  expect((await page.request.get("/brands/nbc/water-pumps")).status()).toBe(404);
});

test("the network shows brands, fans out products, and links on", async ({ page }) => {
  const problems = watch(page);
  await page.goto("/");
  const net = page.locator(".web");
  await net.scrollIntoViewIfNeeded();
  await expect(net.locator("button.k2")).toHaveCount(18);
  await net.locator("button.k2", { hasText: "SKF" }).dispatchEvent("click");
  await expect(page.locator(".webinfo")).toContainText("All kinds of bearings");
  await expect(page.locator(".webinfo").getByRole("link", { name: /See all products/ })).toHaveAttribute("href", "/brands/skf");
  await net.locator('[data-node="p:skf/grease"]').dispatchEvent("click");
  await expect(page.locator(".webinfo").getByRole("link", { name: /View and enquire/ })).toHaveAttribute("href", "/brands/skf/grease");
  await page.keyboard.press("Escape");
  expect(problems).toEqual([]);
});

test("the network can be used with the keyboard", async ({ page }) => {
  await page.goto("/");
  const btn = page.locator(".web button.k2", { hasText: "Gates" });
  await btn.scrollIntoViewIfNeeded();
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-pressed", "true");
});

test("about, contact, robots and sitemap respond with the right content", async ({ page, request }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "Our vision" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Our mission" })).toBeVisible();
  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Talk to us");
  await expect(page.locator("body")).toContainText("+91 94006 66765");
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("/brands/gates/timing-belts");
  expect(xml).toContain("/brands/gates<");
  expect(xml).not.toContain("/catalog");
});

test("unknown pages and brands return 404 with a way forward", async ({ page, request }) => {
  expect((await request.get("/no-such-page")).status()).toBe(404);
  expect((await request.get("/brands/nope")).status()).toBe(404);
  await page.goto("/brands/nope");
  await expect(page.getByText("We could not find that page")).toBeVisible();
});

test("light by default; the theme toggle sticks and logos stay on white tiles", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.locator(".wtile").first().evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(255, 255, 255)");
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

test("footer has address, copyright and the designer credit", async ({ page }) => {
  await page.goto("/");
  const foot = page.locator("footer");
  await expect(foot).toContainText("40/3288, PJ Antony Road, Palarivattom, Cochin 682025");
  await expect(foot).toContainText(`© ${new Date().getFullYear()} Goodwill Motor Corporation`);
  expect(await foot.getByRole("link", { name: "AJ" }).getAttribute("href")).toMatch(/^https:\/\/wa\.me\/918075444462\?text=/);
});

test("desktop navigation highlights only the current section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const nav = page.locator("nav.nav");
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Brands" })).not.toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Brands" }).click();
  await expect(page).toHaveURL(/\/brands$/);
  await expect(nav.getByRole("link", { name: "Brands" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current", "page");
  await page.goto("/brands/gates/timing-belts");
  await expect(nav.getByRole("link", { name: "Brands" })).toHaveAttribute("aria-current", "page");
});

test("mobile menu opens, closes after a tap on a link, on Escape and on an outside tap", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  const menu = page.locator("details.menu");
  await page.locator(".menu summary").click();
  await expect(menu).toHaveJSProperty("open", true);
  await menu.getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(menu).toHaveJSProperty("open", false);
  await page.locator(".menu summary").click();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveJSProperty("open", false);
  await page.locator(".menu summary").click();
  await page.mouse.click(30, 700);
  await expect(menu).toHaveJSProperty("open", false);
});

test("mobile menu has search, and the header buttons sit on the right", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/");
  const theme = await page.locator(".bar .ibtn").boundingBox();
  const menuBtn = await page.locator(".menu summary").boundingBox();
  expect(theme!.x).toBeGreaterThan(200);
  expect(menuBtn!.x).toBeGreaterThan(theme!.x);
  await page.locator(".menu summary").click();
  await page.locator(".menu-search input").fill("gates");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/products\?q=gates/);
});

test.describe("phone layout", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("brands are two to a row, so the page is short", async ({ page }) => {
    await page.goto("/brands");
    const [a, b] = await page.locator(".bcard").evaluateAll((els) => els.slice(0, 2).map((e) => e.getBoundingClientRect().top));
    expect(Math.abs(a - b)).toBeLessThan(4);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThan(3800);
  });

  test("the brand filter is one swipeable row of chips above the results", async ({ page }) => {
    await page.goto("/products");
    const ul = page.locator(".filters > details > ul");
    const box = await ul.boundingBox();
    expect(box!.height).toBeLessThan(80);
    expect(await ul.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
    const firstCard = await page.locator(".grid .card").first().boundingBox();
    expect(firstCard!.y).toBeLessThan(560);
    await page.goto("/products?brand=tata-ficosa");
    const active = page.locator(".filters a[aria-current]");
    const r = await active.boundingBox();
    expect(r!.x).toBeGreaterThanOrEqual(0);
    expect(r!.x + r!.width).toBeLessThanOrEqual(390);
  });

  test("product page keeps WhatsApp and Call fixed at the bottom, and hides the floating button", async ({ page }) => {
    await page.goto("/brands/gates/timing-belts");
    const bar = page.locator(".pbar");
    await expect(bar).toBeVisible();
    await expect(page.locator(".dock")).toBeHidden();
    const wa = decodeURIComponent((await bar.getByRole("link", { name: "WhatsApp" }).getAttribute("href"))!);
    expect(wa).toContain("Timing belts");
    await expect(bar.getByRole("link", { name: /^Call/ })).toHaveAttribute("href", /^tel:\+91/);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const b = await bar.boundingBox();
    expect(Math.round(b!.y + b!.height)).toBe(844);
    await expect(page.getByRole("link", { name: "Email us" })).toBeHidden();
  });

  test("the floating contact button stays on other pages and does not cover the footer text", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator(".dock")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const dock = await page.locator(".fab").boundingBox();
    const credit = await page.locator("footer .legal p").last().boundingBox();
    expect(credit!.x + credit!.width).toBeLessThan(dock!.x);
  });

  test("buttons and links are big enough to tap (44px)", async ({ page }) => {
    for (const path of ["/", "/brands", "/brands/gates", "/brands/gates/timing-belts", "/products", "/contact"]) {
      await page.goto(path);
      const small = await page.evaluate(() => {
        const sel = "a.btn,button,summary,footer a,.crumbs a,.menu a,.filters a,.bcard,.wtile,.card-link";
        return [...document.querySelectorAll<HTMLElement>(sel)]
          .filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && !e.closest("footer .legal") && !e.closest(".web"); })
          .filter((e) => e.getBoundingClientRect().height < 40 && !e.closest("p.legal"))
          .map((e) => `${e.tagName}:${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 24)} ${Math.round(e.getBoundingClientRect().height)}px`);
      });
      expect(small, path).toEqual([]);
    }
  });

  test("footer is compact: two columns, email button, and every link works", async ({ page }) => {
    await page.goto("/brands");
    const foot = page.locator("footer");
    await foot.scrollIntoViewIfNeeded();
    const explore = await foot.locator("nav").boundingBox();
    const talk = await foot.getByRole("heading", { name: "Talk to us" }).boundingBox();
    expect(Math.abs(explore!.y - (talk!.y - 2))).toBeLessThan(30);
    expect(talk!.x).toBeGreaterThan(150);
    const box = await foot.boundingBox();
    expect(box!.height).toBeLessThan(640);
    await expect(foot.locator(".mail-m")).toBeVisible();
    await expect(foot.locator(".mail-d")).toBeHidden();
    const hrefs = await foot.locator("nav a").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    expect(hrefs).toEqual(["/", "/brands", "/products", "/about", "/contact"]);
    await foot.locator("nav").getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });

  test("home shows the brand wall straight under the hero search, in three columns", async ({ page }) => {
    await page.goto("/");
    const tiles = page.locator(".wall li");
    const xs = await tiles.evaluateAll((els) => els.slice(0, 4).map((e) => Math.round(e.getBoundingClientRect().left)));
    expect(new Set(xs.slice(0, 3)).size).toBe(3);
    expect(xs[3]).toBe(xs[0]);
    const top = await tiles.first().boundingBox();
    expect(top!.y).toBeLessThan(520);
  });
});

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/brands", "/brands/gates", "/brands/gates/timing-belts", "/products", "/about", "/contact"]) {
      await page.goto(path);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(extra, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("pages work without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/brands/gates");
  await expect(page.locator(".grid .card").first()).toBeVisible();
  await page.goto("/brands/gates/timing-belts");
  await expect(page.getByRole("link", { name: /Enquire on WhatsApp/ })).toBeVisible();
  await ctx.close();
});

test.describe("loaders", () => {
  test("first-load splash is gone once the page is ready, and only shows once per visit", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html.gw-ready")).toHaveCount(1);
    await expect(page.locator("#gw-splash")).toBeHidden();
    await page.goto("/brands");
    await expect(page.locator("html.gw-splash")).toHaveCount(0);
  });

  test("slow navigation shows the top bar; fast ones do not", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html.gw-ready")).toHaveCount(1);
    await page.route("**/brands.data*", async (r) => { await new Promise((x) => setTimeout(x, 900)); await r.continue(); });
    await page.locator(".top").getByRole("link", { name: "Brands" }).first().click();
    await expect(page.locator(".navbar[data-on=true]")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".navbar[data-on=false]")).toHaveCount(1);
  });

  test("filtering products shows card skeletons while loading, then the results", async ({ page }) => {
    await page.goto("/products");
    await expect(page.locator("html.gw-ready")).toHaveCount(1);
    await page.route("**/products.data*", async (r) => { await new Promise((x) => setTimeout(x, 900)); await r.continue(); });
    await page.locator(".filters a", { hasText: "Gates" }).first().click();
    await expect(page.locator(".grid.skel .card").first()).toBeVisible();
    await expect(page.locator(".grid.skel")).toHaveCount(0);
    await expect(page.locator(".grid .card").first()).toBeVisible();
  });

  test("search button shows a spinner while searching", async ({ page }) => {
    await page.goto("/products");
    await expect(page.locator("html.gw-ready")).toHaveCount(1);
    await page.route("**/products.data*", async (r) => { await new Promise((x) => setTimeout(x, 900)); await r.continue(); });
    await page.locator("form.hsearch.light input[name=q]").fill("belt");
    await page.locator("form.hsearch.light button").click();
    await expect(page.locator("form.hsearch.light button .spin")).toBeVisible();
    await expect(page.locator("form.hsearch.light button .spin")).toHaveCount(0);
  });
});

test.describe("New design preview (/v3) and the design switch", () => {
  test("classic header offers the new design and keeps the page", async ({ page }) => {
    await page.goto("/brands");
    await page.locator("header .try-new").first().click();
    await expect(page).toHaveURL(/\/v3\/brands$/);
    await expect(page.getByRole("heading", { name: "Our brands" })).toBeVisible({ timeout: 15000 });
  });

  test("new design navigates between pages and links back to classic", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/v3");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 15000 });
    for (const [label, url, h1] of [["Brands", /\/v3\/brands$/, "Our brands"], ["Products", /\/v3\/products$/, "All products"], ["Contact", /\/v3\/contact$/, "Contact"]] as const) {
      await page.locator("header nav").getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(url);
      await expect(page.getByRole("heading", { name: h1 })).toBeVisible({ timeout: 10000 });
    }
    await page.locator("header .switch").click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page).not.toHaveURL(/v3/);
    expect(errors).toEqual([]);
  });

  test("a direct visit to a new-design product page works and is not indexed", async ({ page, request }) => {
    await page.goto("/v3/brands/gates");
    await expect(page.getByRole("heading", { name: "Gates" }).first()).toBeVisible({ timeout: 15000 });
    expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /v3");
  });
});

test.describe("New design on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("nothing sits invisibly over the page: every visible button and link receives the tap", async ({ page }) => {
    for (const path of ["/v3/brands", "/v3/products", "/v3/brands/gates", "/v3/contact"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 15000 });
      await page.waitForTimeout(1200);
      const blocked = await page.evaluate(() => {
        const bad: string[] = [];
        for (const e of Array.from(document.querySelectorAll<HTMLElement>("main a[href], main button"))) {
          const r0 = e.getBoundingClientRect();
          window.scrollTo(0, scrollY + r0.top - innerHeight / 2);
          const r = e.getBoundingClientRect();
          if (r.width < 2 || r.top < 0 || r.bottom > innerHeight) continue;
          const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          if (hit && !(e === hit || e.contains(hit) || hit.contains(e))) bad.push((e.innerText || e.getAttribute("href") || "").slice(0, 24) + " <- " + hit.className);
        }
        return bad;
      });
      expect(blocked, path).toEqual([]);
    }
  });

  test("tapping a brand, a product and the menu works", async ({ page }) => {
    await page.goto("/v3/brands");
    await page.getByRole("link", { name: /Gates/ }).first().tap();
    await expect(page).toHaveURL(/\/v3\/brands\/gates$/);
    await page.getByRole("link", { name: "Details" }).first().tap();
    await expect(page).toHaveURL(/\/v3\/brands\/gates\/[a-z0-9-]+$/);
    await page.locator(".sm-toggle").tap();
    await page.locator(".sm-panel-item", { hasText: "Products" }).tap();
    await expect(page).toHaveURL(/\/v3\/products$/);
    await expect(page.locator(".staggered-menu-wrapper[data-open]")).toHaveCount(0);
  });

  test("no sideways scroll on the new design at phone and tablet widths", async ({ page }) => {
    for (const w of [320, 360, 390, 768]) {
      await page.setViewportSize({ width: w, height: 800 });
      for (const path of ["/v3", "/v3/brands", "/v3/products", "/v3/contact"]) {
        await page.goto(path);
        await page.waitForTimeout(600);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} @${w}`).toBe(true);
      }
    }
  });
});
