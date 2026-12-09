import { Form, Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/home";
import { BrandLogo } from "~/components/BrandLogo";
import { Icon } from "~/components/Icon";
import { SearchButton } from "~/components/Loaders";
import { PartsNetwork } from "~/components/PartsNetwork";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `${site.name} | Authorised automotive parts distributor, Cochin` },
  { name: "description", content: "Authorised distributor of Gates, NBC, SKF, GMB, Hilux, Sheller and more in Palarivattom, Cochin. Choose a brand, see its products, then enquire on WhatsApp, phone or email." },
  {
    "script:ld+json": {
      "@context": "https://schema.org", "@type": "AutoPartsStore", name: site.name, slogan: site.tagline, telephone: site.phones[0].tel, email: site.email,
      address: { "@type": "PostalAddress", streetAddress: site.address[0], addressLocality: "Cochin", postalCode: "682025", addressCountry: "IN" },
    },
  },
];
export const headers: Route.HeadersFunction = () => publicCache();

export async function loader() {
  const cat = getCatalogue();
  const [graph, brands] = await Promise.all([cat.graph(), cat.brands()]);
  return { graph, brands };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { graph, brands } = loaderData;
  return (
    <>
      <section className="hero">
        <h1>Authorised distributor for {brands.length} trusted brands</h1>
        <p>Belts, bearings, electricals, lamps, suspension and more from one counter in Palarivattom, Cochin.</p>
        <Form action="/products" className="hsearch" role="search">
          <Icon name="search" />
          <input name="q" type="search" placeholder="Product or brand" aria-label="Search products" autoComplete="off" />
          <SearchButton />
        </Form>
      </section>

      <section className="wrap wallwrap" aria-label="Brands we distribute">
        <ul className="wall">
          {brands.map((b, i) => (
            <li key={b.slug}>
              <Link to={`/brands/${b.slug}`} className="wtile" aria-label={`${b.name}, ${b.count} products`}>
                <BrandLogo brand={b} eager={i < 6} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="rule"><h2>See what each brand supplies</h2><p>Tap a brand to open its range.</p></div>
        <PartsNetwork graph={graph} />
      </section>

      <section className="section wrap">
        <div className="rule"><h2>Why customers choose us</h2><p>The right part, on time, with advice from people who know it.</p></div>
        <div className="trio">
          <div><h3>Genuine and trusted</h3><p>Authorised distributor for every brand we list, with a strong network of suppliers behind us.</p></div>
          <div><h3>Fast delivery</h3><p>Wide availability and quick dispatch, so your vehicle spends less time waiting.</p></div>
          <div><h3>Expert advice</h3><p>Our team knows the products and helps you choose the right one.</p></div>
        </div>
        <p className="more"><Link className="btn line" to="/about">About us <Icon name="arrow" /></Link></p>
      </section>

      <section className="wrap cta">
        <h2>Looking for something specific?</h2>
        <p>Tell us the part and the vehicle and we will confirm fit, price and availability.</p>
        <p className="row">
          <a className="btn light" target="_blank" rel="noopener" href={whatsappLink(generalMessage())}><Icon name="chat" />Ask on WhatsApp</a>
          <Link className="btn ghost" to="/contact">Visit or call us</Link>
        </p>
      </section>
    </>
  );
}
