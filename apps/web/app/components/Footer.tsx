import { Link } from "react-router";
import { site } from "~/lib/site";

// Designer credit: opens WhatsApp to the designer (number has no leading + or spaces, country code first).
const designerWhatsapp = "918075444462";
const designerLink = `https://wa.me/${designerWhatsapp}?text=${encodeURIComponent("Hi, I saw the Goodwill Motor Corporation website and would like to enquire about a website for my business.")}`;

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <img src="/logo.png" width="180" height="50" alt={site.name} loading="lazy" />
          <p>{site.address.join(", ")}</p>
        </div>
        <nav aria-label="Footer"><h2>Explore</h2><Link to="/">Home</Link><Link to="/brands">Brands</Link><Link to="/products">Products</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav>
        <div><h2>Talk to us</h2>{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}<a className="mail-d" href={`mailto:${site.email}`}>{site.email}</a></div>
        <a className="mail-m" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div className="wrap legal"><p><span>© {new Date().getFullYear()} {site.name}.</span> <span>All rights reserved.</span></p><p>Designed by <a href={designerLink} target="_blank" rel="noopener">AJ</a></p></div>
    </footer>
  );
}
