import { data, Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/product";
import { BrandLogo } from "~/components/BrandLogo";
import { Icon } from "~/components/Icon";
import { PartArt, seedOf } from "~/components/PartArt";
import { ProductCard } from "~/components/ProductCard";
import { mailLink, productMessage, telLink, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export async function loader({ params }: Route.LoaderArgs) {
  const cat = getCatalogue();
  const product = await cat.product(params.brand, params.product);
  if (!product) throw data(null, { status: 404 });
  return { product, related: await cat.related(product.brandSlug, product.slug, 4) };
}

export const meta: Route.MetaFunction = ({ data: d, location }) => {
  if (!d) return [{ title: `Product not found | ${site.name}` }, { name: "robots", content: "noindex" }];
  const p = d.product;
  return [
    { title: `${p.name} | ${p.brandName} | ${site.name}` },
    { name: "description", content: `${p.name} from ${p.brandName}. Enquire on WhatsApp, phone or email for fit, price and availability.` },
    {
      "script:ld+json": {
        "@context": "https://schema.org", "@type": "Product", name: p.name, brand: { "@type": "Brand", name: p.brandName },
        description: p.summary, url: location.pathname,
      },
    },
  ];
};
export const headers: Route.HeadersFunction = () => publicCache();

export default function Product({ loaderData }: Route.ComponentProps) {
  const { product: p, related } = loaderData;
  const msg = productMessage(p.name, p.brandName);
  return (
    <>
      <section className="wrap page-head">
        <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <Link to="/brands">Brands</Link> / <Link to={`/brands/${p.brandSlug}`}>{p.brandName}</Link> / {p.name}</nav>
      </section>
      <section className="wrap pdp">
        <div className="stage big"><PartArt seed={seedOf(p.slug + p.brandSlug)} /></div>
        <div>
          <h1>{p.name}</h1>
          <p className="meta pbrand"><Link to={`/brands/${p.brandSlug}`}><span className="tile sm"><BrandLogo brand={{ name: p.brandName, logo: p.brandLogo }} eager /></span>{p.brandName}</Link></p>
          <p>{p.summary}</p>
          <p className="note">Price and availability on enquiry.</p>
          <div className="actions">
            <a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(msg)}><Icon name="chat" />Enquire on WhatsApp</a>
            <a className="btn line" href={telLink(site.phones[0].tel)}><Icon name="phone" />Call {site.phones[0].label}</a>
            <a className="btn line" href={mailLink(`Enquiry: ${p.name} (${p.brandName})`, msg)}><Icon name="mail" />Email us</a>
          </div>
        </div>
      </section>
      <div className="pbar">
        <a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(msg)}><Icon name="chat" />WhatsApp</a>
        <a className="btn line" href={telLink(site.phones[0].tel)} aria-label={`Call ${site.phones[0].label}`}><Icon name="phone" />Call</a>
      </div>
      {related.length > 0 && (
        <section className="wrap related"><h2>More from {p.brandName}</h2><ul className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} showBrand={false} />)}</ul></section>
      )}
    </>
  );
}
