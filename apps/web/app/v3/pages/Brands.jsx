import { Cta } from "./Home.jsx";
import SplitText from "../rb/SplitText.jsx";
import SpotlightCard from "../rb/SpotlightCard.jsx";
import AnimatedContent from "../rb/AnimatedContent.jsx";
import { I } from "../Icons.jsx";
import { brands, linesOf, logoOf } from "../lib.js";
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
export default function Brands() {
  return (
    <div className="page"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><a href="/v3">Home</a> / <span>Brands</span></nav>
      <SplitText text="Our brands" tag="h1" splitType="chars" effect="rise" delay={30} textAlign="left" rootMargin="0px" />
      <p className="sub">Eighteen authorised brands. Open one to see every product line we supply under it.</p>
      <div className="bgrid">{brands.map((b, i) => (
        <AnimatedContent key={b.slug} distance={40} delay={(i % 3) * 0.07}><a href={"/v3/brands/" + b.slug} style={{ display: "block", height: "100%" }}>
          <SpotlightCard className="card bcard" theme={theme()} spotlightSize={240} intensity={0.2}>
            <div className="logobox"><img src={logoOf(b.slug)} alt="" loading="lazy" /></div><h3>{b.name}</h3>
            <p style={{ color: "var(--soft)", fontWeight: 600, fontSize: 14 }}>{linesOf(b.slug).length} product lines</p>
            <span className="more">Open range <I.arrow /></span></SpotlightCard></a></AnimatedContent>))}</div>
    </div>
      <Cta />
    </div>
  );
}
