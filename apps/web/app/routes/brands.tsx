import { Link } from "react-router";
import { getCatalogue } from "@goodwill/catalogue";
import type { Route } from "./+types/brands";
import { BrandLogo } from "~/components/BrandLogo";
import { publicCache } from "~/lib/headers";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `Brands | ${site.name}` },
  { name: "description", content: "Authorised distributor of Gates, NBC, SKF, GMB, Hilux, Sheller and more. See every brand and the products we supply, Cochin." },
];
export const headers: Route.HeadersFunction = () => publicCache();
export async function loader() { return { brands: await getCatalogue().brands() }; }

export default function Brands({ loaderData }: Route.ComponentProps) {
  const { brands } = loaderData;
  return (
    <>
      <section className="wrap page-head"><h1>Our brands</h1><p>We are an authorised distributor for {brands.length} brands. Choose one to see the products we supply.</p></section>
      <section className="wrap">
        <ul className="brand-grid">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link to={`/brands/${b.slug}`} className="bcard" aria-label={`${b.name}, ${b.count} products`}>
                <span className="tile"><BrandLogo brand={b} /></span>
                <span className="bname">{b.name}</span>
                <span className="bcount">{b.count} {b.count === 1 ? "product" : "products"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
