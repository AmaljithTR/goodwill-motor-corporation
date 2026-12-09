import type { Route } from "./+types/contact";
import { Icon } from "~/components/Icon";
import { generalMessage, mailLink, telLink, whatsappLink } from "~/lib/enquiry";
import { site } from "~/lib/site";

export const meta: Route.MetaFunction = () => [
  { title: `Contact | ${site.name}` },
  { name: "description", content: `Call, WhatsApp, email or visit ${site.name} on PJ Antony Road, Palarivattom, Cochin.` },
];

export default function Contact() {
  return (
    <>
      <section className="wrap page-head"><h1>Talk to us</h1><p>Tell us the part and the vehicle. We will confirm the fit, price and availability.</p></section>
      <section className="wrap contact">
        <div className="actions">
          <a className="btn wa" target="_blank" rel="noopener" href={whatsappLink(generalMessage())}><Icon name="chat" />WhatsApp</a>
          {site.phones.map((p) => <a key={p.tel} className="btn line" href={telLink(p.tel)}><Icon name="phone" />{p.label}</a>)}
          <a className="btn line" href={mailLink("Part enquiry", generalMessage())}><Icon name="mail" />{site.email}</a>
        </div>
        <div className="where">
          <h2>Visit</h2>
          <address>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
          <p><a className="btn line" target="_blank" rel="noopener" href={site.mapsUrl}><Icon name="pin" />Open in Maps</a></p>
          <h2>Opening hours</h2>
          <p>To be confirmed with the customer.</p>
        </div>
      </section>
    </>
  );
}
