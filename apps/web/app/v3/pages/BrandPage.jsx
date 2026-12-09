import { OtherBrands, Cta } from "./Home.jsx";
import SplitText from "../rb/SplitText.jsx";
import SpotlightCard from "../rb/SpotlightCard.jsx";
import AnimatedContent from "../rb/AnimatedContent.jsx";
import { I } from "../Icons.jsx";
import { colsFor, brandOf, linesOf, logoOf, waLink, productMsg, site } from "../lib.js";
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
export default function BrandPage({ brand }) {
  const b = brandOf(brand);
  if (!b) return <div className="page"><div className="wrap"><h1>Brand not found</h1><p className="sub">Try our full list.</p><p style={{ marginTop: 20 }}><a className="btn" href="/v3/brands">All brands</a></p></div></div>;
  const lines = linesOf(b.slug);
  return (
    <div className="page"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/v3">Home</a> / <a href="/v3/brands">Brands</a> / <span>{b.name}</span></nav>
      <div className="bhead"><div className="logobox"><img src={logoOf(b.slug)} alt={b.name} /></div>
        <div><SplitText text={b.name} tag="h1" splitType="chars" effect="rise" delay={30} textAlign="left" rootMargin="0px" /><p className="sub" style={{ marginTop: 8 }}>{b.fullName ? b.fullName + ". " : ""}{lines.length} product lines. Ask us for sizes, fitment, price and stock.</p></div></div>
      <div className="lgrid" style={{ "--cols": colsFor(lines.length) }}>{lines.map((l, i) => (
        <AnimatedContent key={l.slug} distance={36} delay={(i % 4) * 0.06}><SpotlightCard className="card lcard" theme={theme()} spotlightSize={220} intensity={0.2}>
          <span className="meta">{b.name}</span><h3><a href={`/v3/brands/${b.slug}/${l.slug}`}>{l.name}</a></h3>
          <div className="row"><a className="mini-btn wa" href={waLink(productMsg(l.name, b.name))} target="_blank" rel="noopener"><I.chat />Enquire</a><a className="mini-btn" href={`/v3/brands/${b.slug}/${l.slug}`}>Details</a></div></SpotlightCard></AnimatedContent>))}</div>
    </div>
      <OtherBrands current={b.slug} /><Cta />
    </div>
  );
}
