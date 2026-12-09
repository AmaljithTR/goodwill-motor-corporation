import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/sitemap";

export async function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const cat = getCatalogue();
  const [slugs, categories, brands] = await Promise.all([cat.allProductSlugs(), cat.categories(), cat.brands()]);
  const urls = [
    "/", "/catalog", "/brands", "/about", "/contact",
    ...categories.map((c) => `/catalog?category=${c.slug}`),
    ...brands.map((b) => `/catalog?brand=${b.slug}`),
    ...slugs.map((s) => `/product/${s}`),
  ];
  const esc = (s: string) => s.replace(/&/g, "&amp;");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(origin + u)}</loc></url>`).join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
