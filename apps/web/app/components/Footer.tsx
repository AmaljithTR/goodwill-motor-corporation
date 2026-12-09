import { Link } from "react-router";
import { site } from "~/lib/site";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <img src="/logo.png" width="180" height="50" alt={site.name} loading="lazy" />
          <p>{site.tagline}</p>
        </div>
        <nav aria-label="Footer"><h2>Explore</h2><Link to="/catalog">Products</Link><Link to="/brands">Brands</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav>
        <div><h2>Talk to us</h2>{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}<a href={`mailto:${site.email}`}>{site.email}</a></div>
      </div>
      <div className="wrap legal"><p>{site.address.join(", ")}</p><p>Brand names belong to their owners.</p></div>
    </footer>
  );
}
