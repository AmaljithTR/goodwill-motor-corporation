import { Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/brands";
import { generalMessage, whatsappLink } from "~/lib/enquiry";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `Brands | ${site.name}` },
  { name: "description", content: "Automotive parts brands available at Goodwill Motor Corporation, Cochin." },
];
export const headers: Route.HeadersFunction = () => publicCache();
export async function loader() { return { brands: await getCatalogue().brands() }; }

export default function Brands({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <section className="wrap page-head"><h1>Brands</h1><p>Authorised distributor in Cochin. Ask us about any brand, listed here or not.</p></section>
      <section className="wrap">
        <ul className="brand-grid">
          {loaderData.brands.map((b) => (
            <li key={b.slug}>
              <h2>{b.name}</h2>
              {b.listed ? <Link className="btn line" to={`/catalog?brand=${b.slug}`}>See {b.listed} {b.listed === 1 ? "product" : "products"}</Link>
                : <><p>Online listing coming soon.</p><a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage(`${b.name} parts`))}>Ask on WhatsApp</a></>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
