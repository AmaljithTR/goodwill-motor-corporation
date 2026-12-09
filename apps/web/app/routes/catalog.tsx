import { Form, Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/catalog";
import { Icon } from "~/components/Icon";
import { ProductCard } from "~/components/ProductCard";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

const clean = (v: string | null, max = 80) => (v ?? "").trim().slice(0, max);

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const q = clean(url.searchParams.get("q"));
  const category = clean(url.searchParams.get("category"), 60);
  const sub = clean(url.searchParams.get("sub"), 60);
  const brand = clean(url.searchParams.get("brand"), 60);
  const page = Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1;
  const cat = getCatalogue();
  const [result, categories, brands, graph] = await Promise.all([
    cat.search({ q, category, sub, brand, page }), cat.categories(), cat.brands(), cat.graph(),
  ]);
  const listedIn = new Map(graph.categories.map((c) => [c.slug, c.listed]));
  const current = { q, category, sub, brand };
  const active = categories.find((c) => c.slug === category);
  const activeSub = active?.subCategories.find((s) => s.slug === sub) ?? categories.flatMap((c) => c.subCategories).find((s) => s.slug === sub);
  const activeBrand = brands.find((b) => b.slug === brand);
  const heading = q ? `Results for "${q}"` : activeSub?.name ?? active?.name ?? (activeBrand ? `${activeBrand.name} parts` : "All products");
  return { result, categories, brands, current, heading, comingSoon: !!active && !listedIn.get(active.slug) && !q, filtered: !!(q || category || sub || brand), listedIn: Object.fromEntries(listedIn) };
}

export const meta: Route.MetaFunction = ({ data }) => [
  { title: `${data?.heading ?? "Products"} | ${site.name}` },
  { name: "description", content: "Search automotive parts by part number, category, sub-category or brand, then enquire on WhatsApp, phone or email." },
  ...(data?.filtered ? [{ name: "robots", content: "noindex, follow" }] : []),
];
export const headers: Route.HeadersFunction = () => publicCache();

type Filters = { q?: string; category?: string; sub?: string; brand?: string; page?: number };
function href(base: Filters, change: Filters) {
  const next = { ...base, ...change };
  const p = new URLSearchParams();
  (["q", "category", "sub", "brand"] as const).forEach((k) => next[k] && p.set(k, String(next[k])));
  if (next.page && next.page > 1) p.set("page", String(next.page));
  const s = p.toString();
  return s ? `/catalog?${s}` : "/catalog";
}

export default function Catalog({ loaderData }: Route.ComponentProps) {
  const { result, categories, brands, current, heading, comingSoon, listedIn } = loaderData;
  const reset = { page: 1 };
  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <Link to="/catalog">Products</Link></nav>
        <h1>{heading}</h1>
        <Form action="/catalog" className="hsearch light" role="search">
          <Icon name="search" />
          <input name="q" type="search" defaultValue={current.q} placeholder="Part number or name" aria-label="Search parts" autoComplete="off" />
          {current.category && <input type="hidden" name="category" value={current.category} />}
          {current.brand && <input type="hidden" name="brand" value={current.brand} />}
          <button className="btn">Search</button>
        </Form>
      </section>
      <section className="wrap catalog">
        <aside className="filters" aria-label="Filters">
          <details open>
            <summary>Categories</summary>
            <ul>
              <li><Link aria-current={!current.category ? "true" : undefined} to={href(current, { category: "", sub: "", ...reset })}>All categories</Link></li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link aria-current={current.category === c.slug && !current.sub ? "true" : undefined} to={href(current, { category: c.slug, sub: "", ...reset })}>{c.name}{!listedIn[c.slug] && <small> soon</small>}</Link>
                  {current.category === c.slug && (
                    <ul>{c.subCategories.map((s) => <li key={s.slug}><Link aria-current={current.sub === s.slug ? "true" : undefined} to={href(current, { category: c.slug, sub: s.slug, ...reset })}>{s.name}</Link></li>)}</ul>
                  )}
                </li>
              ))}
            </ul>
          </details>
          <details open>
            <summary>Brands</summary>
            <ul>
              <li><Link aria-current={!current.brand ? "true" : undefined} to={href(current, { brand: "", ...reset })}>All brands</Link></li>
              {brands.map((b) => <li key={b.slug}><Link aria-current={current.brand === b.slug ? "true" : undefined} to={href(current, { brand: b.slug, ...reset })}>{b.name}</Link></li>)}
            </ul>
          </details>
        </aside>
        <div>
          <p className="count" aria-live="polite">{result.total} {result.total === 1 ? "product" : "products"}</p>
          {result.items.length ? (
            <ul className="grid">{result.items.map((p) => <ProductCard key={p.slug} p={p} />)}</ul>
          ) : (
            <div className="empty">
              <h2>{comingSoon ? "Online listing coming soon" : "No matching products"}</h2>
              <p>{comingSoon ? "We stock this range. Ask us and we will confirm fit, price and availability." : "Try fewer words or a part number. We may still have it."}</p>
              <p className="row">
                <a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage(current.q || heading))}><Icon name="chat" />Ask on WhatsApp</a>
                <Link className="btn line" to="/catalog">Clear filters</Link>
              </p>
            </div>
          )}
          {result.pages > 1 && (
            <nav className="pager" aria-label="Pages">
              {result.page > 1 && <Link rel="prev" to={href(current, { page: result.page - 1 })}>Previous</Link>}
              <span>Page {result.page} of {result.pages}</span>
              {result.page < result.pages && <Link rel="next" to={href(current, { page: result.page + 1 })}>Next</Link>}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
