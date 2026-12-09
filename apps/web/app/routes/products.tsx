import { useEffect } from "react";
import { Form, Link, useNavigation } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/products";
import { Icon } from "~/components/Icon";
import { ProductGridSkeleton, SearchButton, useDelayed } from "~/components/Loaders";
import { ProductCard } from "~/components/ProductCard";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

const clean = (v: string | null, max = 80) => (v ?? "").trim().slice(0, max);

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const q = clean(url.searchParams.get("q"));
  const brand = clean(url.searchParams.get("brand"), 60);
  const page = Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1;
  const cat = getCatalogue();
  const [result, brands] = await Promise.all([cat.search({ q, brand, page }), cat.brands()]);
  const activeBrand = brands.find((b) => b.slug === brand);
  const heading = q ? `Results for "${q}"` : activeBrand ? `${activeBrand.name} products` : "All products";
  return { result, brands, current: { q, brand }, heading, filtered: !!(q || brand) };
}

export const meta: Route.MetaFunction = ({ data }) => [
  { title: `${data?.heading ?? "Products"} | ${site.name}` },
  { name: "description", content: "Search every product we supply by name or brand, then enquire on WhatsApp, phone or email." },
  ...(data?.filtered ? [{ name: "robots", content: "noindex, follow" }] : []),
];
export const headers: Route.HeadersFunction = () => publicCache();

type Filters = { q?: string; brand?: string; page?: number };
function href(base: Filters, change: Filters) {
  const next = { ...base, ...change };
  const p = new URLSearchParams();
  (["q", "brand"] as const).forEach((k) => next[k] && p.set(k, String(next[k])));
  if (next.page && next.page > 1) p.set("page", String(next.page));
  const s = p.toString();
  return s ? `/products?${s}` : "/products";
}

export default function Products({ loaderData }: Route.ComponentProps) {
  const { result, brands, current, heading } = loaderData;
  const nav = useNavigation();
  const refreshing = useDelayed(nav.state === "loading" && nav.location.pathname === "/products");
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".filters a[aria-current]");
    const row = el?.closest("ul");
    if (el && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: Math.max(0, el.offsetLeft - 20), behavior: "auto" });
  }, [current.brand]);
  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <Link to="/products">Products</Link></nav>
        <h1>{heading}</h1>
        <Form action="/products" className="hsearch light" role="search">
          <Icon name="search" />
          <input name="q" type="search" defaultValue={current.q} placeholder="Product or brand" aria-label="Search products" autoComplete="off" />
          {current.brand && <input type="hidden" name="brand" value={current.brand} />}
          <SearchButton />
        </Form>
      </section>
      <section className="wrap catalog">
        <aside className="filters" aria-label="Filters">
          <details open>
            <summary>Brands</summary>
            <ul>
              <li><Link aria-current={!current.brand ? "true" : undefined} to={href(current, { brand: "", page: 1 })}>All brands</Link></li>
              {brands.map((b) => <li key={b.slug}><Link aria-current={current.brand === b.slug ? "true" : undefined} to={href(current, { brand: b.slug, page: 1 })}>{b.name}</Link></li>)}
            </ul>
          </details>
        </aside>
        <div>
          <p className="count" aria-live="polite" aria-busy={refreshing}>{result.total} {result.total === 1 ? "product" : "products"}</p>
          {refreshing ? <ProductGridSkeleton /> : result.items.length ? (
            <ul className="grid">{result.items.map((p) => <ProductCard key={p.path} p={p} />)}</ul>
          ) : (
            <div className="empty">
              <h2>No matching products</h2>
              <p>Try fewer words or a brand name. We may still have it.</p>
              <p className="row">
                <a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage(current.q || heading))}><Icon name="chat" />Ask on WhatsApp</a>
                <Link className="btn line" to="/products">Clear filters</Link>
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
