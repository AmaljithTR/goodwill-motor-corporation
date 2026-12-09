import { data } from "react-router";
import { Link } from "react-router";
import type { Route } from "./+types/not-found";
import { generalMessage, whatsappLink } from "~/lib/enquiry";

export const meta: Route.MetaFunction = () => [{ title: "Page not found | Goodwill Motor Corporation" }, { name: "robots", content: "noindex" }];
export function loader() { throw data(null, { status: 404 }); }
export default function NotFound() {
  return (
    <section className="wrap page-head">
      <h1>We could not find that page</h1>
      <p>The link may be old. Browse our brands or ask us directly.</p>
      <p className="row"><Link className="btn" to="/products">Search products</Link><a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage())}>Ask on WhatsApp</a></p>
    </section>
  );
}
