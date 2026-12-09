import { Cta } from "./Home.jsx";
import { useEffect, useState } from "react";
import SplitText from "../rb/SplitText.jsx";
import SpotlightCard from "../rb/SpotlightCard.jsx";
import { I } from "../Icons.jsx";
import { brandOf, brands, search, waLink, productMsg, generalMsg, setHash } from "../lib.js";
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
export default function Products({ q: q0, brand: b0 }) {
  const [q, setQ] = useState(q0), [brand, setBrand] = useState(b0);
  useEffect(() => { setHash("/products" + (q || brand ? "?" + new URLSearchParams({ ...(q && { q }), ...(brand && { brand }) }) : ""), true); }, [q, brand]);
  const res = search(q, brand);
  return (
    <div className="page"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/v3">Home</a> / <span>Products</span></nav>
      <SplitText text={q ? `Results for "${q}"` : "All products"} tag="h1" splitType="words" effect="rise" delay={50} textAlign="left" rootMargin="0px" />
      <form className="search" role="search" onSubmit={(e) => e.preventDefault()} style={{ maxWidth: 760, marginTop: 26 }}>
        <I.search /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a part or brand" aria-label="Search products" autoComplete="off" autoFocus={false} />
      </form>
      <div className="fbar" role="group" aria-label="Filter by brand"><button type="button" className={"chip" + (!brand ? " on" : "")} onClick={() => setBrand("")}>All brands</button>{brands.map((b) => <button type="button" key={b.slug} className={"chip" + (brand === b.slug ? " on" : "")} onClick={() => setBrand(b.slug)}>{b.name}</button>)}</div>
      <p className="count" aria-live="polite">{res.length} {res.length === 1 ? "product line" : "product lines"}</p>
      {res.length ? <div className="lgrid">{res.map((p) => { const b = brandOf(p.brand); return (
        <SpotlightCard key={p.brand + p.slug} className="card lcard" theme={theme()} spotlightSize={200} intensity={0.18}>
          <span className="meta">{b.name}</span><h3><a href={`/v3/brands/${b.slug}/${p.slug}`}>{p.name}</a></h3>
          <div className="row"><a className="mini-btn wa" href={waLink(productMsg(p.name, b.name))} target="_blank" rel="noopener"><I.chat />Enquire</a><a className="mini-btn" href={`/v3/brands/${b.slug}/${p.slug}`}>Details</a></div></SpotlightCard>); })}</div>
        : <div className="empty"><h3>No matching products</h3><p>Try fewer words or a brand name. We may still have it.</p><a className="btn wa" href={waLink(generalMsg(q))} target="_blank" rel="noopener"><I.chat />Ask on WhatsApp</a></div>}
    </div>
      <Cta />
    </div>
  );
}
