import { I } from "./Icons.jsx";
import { site } from "./lib.js";
import logoUrl from "./logo.webp";
export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="fgrid">
        <div><img src={logoUrl} alt="Goodwill Motor Corporation" width="180" height="50" /><p style={{ marginTop: 12, maxWidth: 360 }}>{site.address}</p></div>
        <div><h4>Explore</h4><a href="/v3">Home</a><a href="/v3/brands">Brands</a><a href="/v3/products">Products</a><a href="/v3/contact">Contact</a></div>
        <div><h4>Talk to us</h4>{site.phones.map((p) => <a key={p.tel} href={"tel:" + p.tel}>{p.label}</a>)}<a className="femail-d" href={"mailto:" + site.email}>{site.email}</a></div>
        <a className="femail-m" href={"mailto:" + site.email}><I.mail width="18" height="18" />{site.email}</a>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span><span>Designed by <a href={`https://wa.me/${site.designer}?text=${encodeURIComponent("Hi, I saw the Goodwill Motor Corporation website and have an enquiry.")}`} target="_blank" rel="noopener">AJ</a></span></div>
    </div></footer>
  );
}
