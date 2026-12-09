import { data, Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/brand";
import { BrandLogo } from "~/components/BrandLogo";
import { Icon } from "~/components/Icon";
import { ProductCard } from "~/components/ProductCard";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export async function loader({ params }: Route.LoaderArgs) {
  const found = await getCatalogue().brand(params.brand);
  if (!found) throw data(null, { status: 404 });
  return found;
}

export const meta: Route.MetaFunction = ({ data: d }) => {
  if (!d) return [{ title: `Brand not found | ${site.name}` }, { name: "robots", content: "noindex" }];
  return [
    { title: `${d.brand.name} | ${site.name}` },
    { name: "description", content: `${d.brand.name} products at ${site.name}, Cochin: ${d.products.slice(0, 4).map((p) => p.name).join(", ")}. Enquire on WhatsApp, phone or email.` },
  ];
};
export const headers: Route.HeadersFunction = () => publicCache();

export default function BrandPage({ loaderData }: Route.ComponentProps) {
  const { brand, products } = loaderData;
  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <Link to="/brands">Brands</Link> / {brand.name}</nav>
        <div className="bhead">
          <span className="tile big"><BrandLogo brand={brand} eager /></span>
          <div>
            <h1>{brand.name}</h1>
            <p className="meta">{brand.fullName ? `${brand.fullName}. ` : ""}Authorised distributor. {brand.count} {brand.count === 1 ? "product" : "products"}.</p>
            <p className="row"><a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage(`${brand.name} parts`))}><Icon name="chat" />Ask about {brand.name}</a></p>
          </div>
        </div>
      </section>
      <section className="wrap brandlist">
        <ul className="grid">{products.map((p) => <ProductCard key={p.slug} p={p} showBrand={false} />)}</ul>
      </section>
    </>
  );
}
