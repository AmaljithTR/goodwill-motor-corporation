import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/sitemap";

export async function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const cat = getCatalogue();
  const [paths, brands] = await Promise.all([cat.allProductPaths(), cat.brands()]);
  const urls = ["/", "/brands", "/products", "/about", "/contact", ...brands.map((b) => `/brands/${b.slug}`), ...paths];
  const esc = (s: string) => s.replace(/&/g, "&amp;");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(origin + u)}</loc></url>`).join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
