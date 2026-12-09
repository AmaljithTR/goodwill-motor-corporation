import { Form, Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/home";
import { Icon, type IconName } from "~/components/Icon";
import { PartsNetwork } from "~/components/PartsNetwork";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `${site.name} | Automotive parts distributor, Cochin` },
  { name: "description", content: "Search automotive parts by part number, category or brand, then enquire on WhatsApp, phone or email. Authorised distributor in Palarivattom, Cochin." },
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
  const [graph, categories] = await Promise.all([cat.graph(), cat.categories()]);
  return { graph, categories };
}

const steps: [IconName, string, string][] = [
  ["search", "Find your part", "Search by part number, name or brand."],
  ["chat", "Send your list", "One tap on WhatsApp or email, or just call."],
  ["check", "We confirm", "Fit, price and availability, from our team."],
];

export default function Home({ loaderData }: Route.ComponentProps) {
  const { graph, categories } = loaderData;
  return (
    <>
      <section className="hero">
        <h1>Every part you need from brands you already trust</h1>
        <p>Search our catalogue, then talk to us directly on WhatsApp, phone or email.</p>
        <Form action="/catalog" className="hsearch" role="search">
          <Icon name="search" />
          <input name="q" type="search" placeholder="Part number or name" aria-label="Search parts" autoComplete="off" />
          <button className="btn">Search</button>
        </Form>
        <ul className="quick">
          {categories.slice(0, 4).map((c) => <li key={c.slug}><Link to={`/catalog?category=${c.slug}`}><Icon name="box" /><span>{c.name}</span></Link></li>)}
        </ul>
        <p className="pop">Popular{[["Timing belts", "timing-belts"], ["Wheel bearings", "wheel-bearings"], ["Water pumps", "water-pumps"]].map(([n, s]) => <Link key={s} to={`/catalog?sub=${s}`}>{n}</Link>)}</p>
      </section>

      <section className="section">
        <div className="rule"><h2>Based in Palarivattom</h2><p>One counter, many brands, all connected.</p></div>
        <PartsNetwork graph={graph} />
      </section>

      <section className="section wrap">
        <div className="rule"><h2>Find the part that fits</h2><p>Choose a category, then drill down.</p></div>
        <ul className="cats">
          {categories.map((c) => (
            <li key={c.slug}>
              <h3><Link to={`/catalog?category=${c.slug}`}>{c.name}</Link></h3>
              <p>{c.blurb}</p>
              <p className="chips">{c.subCategories.map((s) => <Link key={s.slug} to={`/catalog?category=${c.slug}&sub=${s.slug}`}>{s.name}</Link>)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <div className="rule"><h2>We serve differently</h2><p>Three steps from search to counter.</p></div>
        <ol className="trio steps">{steps.map(([i, t, p]) => <li key={t}><Icon name={i} /><h3>{t}</h3><p>{p}</p></li>)}</ol>
      </section>

      <section className="wrap cta">
        <h2>Cannot find your part?</h2>
        <p>Send us the number or a photo and we will check.</p>
        <p className="row">
          <a className="btn light" target="_blank" rel="noopener" href={whatsappLink(generalMessage())}><Icon name="chat" />Ask on WhatsApp</a>
          <Link className="btn ghost" to="/contact">Visit or call us</Link>
        </p>
      </section>
    </>
  );
}
