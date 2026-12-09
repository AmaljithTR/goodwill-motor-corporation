import type { Route } from "./+types/about";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `About | ${site.name}` },
  { name: "description", content: `${site.name} distributes automotive parts from Palarivattom, Cochin.` },
];

export default function About() {
  return (
    <>
      <section className="wrap page-head"><h1>{site.tagline}</h1><p>{site.name} distributes automotive parts from Palarivattom, Cochin.</p></section>
      <section className="wrap trio">
        <div><h2>Authorised brands</h2><p>Parts sourced as an authorised distributor.</p></div>
        <div><h2>Direct answers</h2><p>Call or message and speak with our team.</p></div>
        <div><h2>Our story</h2><p>Company history, year founded and service area go here, in the customer's own words.</p></div>
      </section>
    </>
  );
}
