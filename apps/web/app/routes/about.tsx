import type { Route } from "./+types/about";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `About | ${site.name}` },
  { name: "description", content: `${site.name} is a leading automotive distribution company in Kerala, with a strong network of suppliers and authorised brands.` },
];

const mission = [
  "Provide genuine, high quality products with unmatched availability and delivery.",
  "Build long-term relationships with our customers through exceptional customer service and technical support.",
  "Empower our team to gain product knowledge, and create more experts to improve customer service.",
  "Provide extensive inventory, and keep adding diverse categories of products to our portfolio.",
];

export default function About() {
  return (
    <>
      <section className="wrap page-head"><h1>About us</h1></section>
      <section className="wrap prose">
        <p className="lead">{site.name} is a leading automotive distribution company in Kerala, dedicated to delivering exceptional service and reliability to our customers with a strong network of suppliers.</p>
        <p>We provide best quality replacement parts for various vehicle brands, so our customers receive the right parts on time. Our dedicated team has good product knowledge and is committed to providing expert advice and guidance.</p>
        <p>We prioritise customer satisfaction, quality and innovation in our services, which makes us a trusted partner of our customers and suppliers.</p>
      </section>
      <section className="wrap vm">
        <div><h2>Our vision</h2><p>To be the most trusted and reliable source of automobile spare parts in Kerala, where customers enjoy unparalleled convenience and high-speed delivery of excellent quality products.</p></div>
        <div><h2>Our mission</h2><p>To be a preferred automotive spare parts partner in Kerala. We strive to:</p><ul>{mission.map((m) => <li key={m}>{m}</li>)}</ul></div>
      </section>
    </>
  );
}
