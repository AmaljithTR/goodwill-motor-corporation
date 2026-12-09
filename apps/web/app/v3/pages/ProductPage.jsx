import { OtherBrands, Cta } from "./Home.jsx";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitText from "../rb/SplitText.jsx";
import Magnet from "../rb/Magnet.jsx";
import SpotlightCard from "../rb/SpotlightCard.jsx";
import { I } from "../Icons.jsx";
import { colsFor, brandOf, linesOf, logoOf, productOf, waLink, productMsg, site, reduced } from "../lib.js";
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
function Art() {
  const g = useRef(null);
  useEffect(() => { if (reduced()) return; const t = gsap.to(g.current.querySelectorAll(".r"), { rotation: (i) => (i % 2 ? -360 : 360), transformOrigin: "50% 50%", duration: (i) => 26 + i * 8, repeat: -1, ease: "none" }); return () => t.kill(); }, []);
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" ref={g}>
      {[[84, 3.2, 0.1], [66, 2.8, 0.1], [48, 2.4, 0.1]].map(([r, w, d], i) => <circle key={r} className="r" cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeDasharray={`${d} ${7 + i * 2}`} opacity={1 - i * 0.2} />)}
      <circle cx="100" cy="100" r="22" fill="none" stroke="currentColor" strokeWidth="3" opacity=".8" /><circle cx="100" cy="100" r="6" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1="100" y1="78" x2="100" y2="64" stroke="currentColor" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 100 100)`} opacity=".7" />)}
    </svg>
  );
}
export default function ProductPage({ brand, slug }) {
  const b = brandOf(brand), p = b && productOf(brand, slug);
  if (!p) return <div className="page"><div className="wrap"><h1>Product not found</h1><p style={{ marginTop: 20 }}><a className="btn" href="/v3/products">Search products</a></p></div></div>;
  const wa = waLink(productMsg(p.name, b.name));
  const related = linesOf(b.slug).filter((x) => x.slug !== p.slug).slice(0, 4);
  return (
    <div className="page"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/v3">Home</a> / <a href="/v3/brands">Brands</a> / <a href={"/v3/brands/" + b.slug}>{b.name}</a> / <span>{p.name}</span></nav>
      <div className="pgrid">
        <div className="art"><Art /><small>Photo coming soon</small></div>
        <div className="pinfo">
          <a className="bpill" href={"/v3/brands/" + b.slug}><span><img src={logoOf(b.slug)} alt="" /></span>{b.name}</a>
          <SplitText text={p.name} tag="h1" splitType="words" effect="rise" delay={60} textAlign="left" rootMargin="0px" />
          <p className="sub">{p.name} from {b.name}. Ask us for sizes, fitment, price and stock.</p>
          <ul className="facts"><li><I.check />Genuine parts from an authorised distributor</li><li><I.check />Tell us the vehicle and we confirm the right fit</li><li><I.check />Price and stock confirmed on WhatsApp</li></ul>
          <div className="cta-row"><Magnet padding={50}><a className="btn wa" href={wa} target="_blank" rel="noopener"><I.chat />Enquire on WhatsApp</a></Magnet><a className="btn line" href={"tel:" + site.phones[0].tel}><I.phone />Call</a><a className="btn line" href={`mailto:${site.email}?subject=${encodeURIComponent("Enquiry: " + p.name)}&body=${encodeURIComponent(productMsg(p.name, b.name))}`}><I.mail />Email</a></div>
        </div>
      </div>
      {related.length > 0 && <><h2 style={{ fontSize: 34, marginTop: 80 }}>More from {b.name}</h2><div className="lgrid" style={{ "--cols": colsFor(related.length) }}>{related.map((l) => <SpotlightCard key={l.slug} className="card lcard" theme={theme()} spotlightSize={200} intensity={0.18}><span className="meta">{b.name}</span><h3><a href={`/v3/brands/${b.slug}/${l.slug}`}>{l.name}</a></h3><div className="row"><a className="mini-btn wa" href={waLink(productMsg(l.name, b.name))} target="_blank" rel="noopener"><I.chat />Enquire</a></div></SpotlightCard>)}</div></>}
    </div>
    <OtherBrands current={b.slug} /><Cta />
    <div className="pbar"><a className="btn wa" href={wa} target="_blank" rel="noopener"><I.chat />Enquire</a><a className="btn line" href={"tel:" + site.phones[0].tel}><I.phone />Call</a></div></div>
  );
}
