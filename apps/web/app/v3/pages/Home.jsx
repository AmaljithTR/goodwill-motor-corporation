import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitText from "../rb/SplitText.jsx";
import CountUp from "../rb/CountUp.jsx";
import TextType from "../rb/TextType.jsx";
import Magnet from "../rb/Magnet.jsx";
import { LogoLoop } from "../rb/LogoLoop.jsx";
import SpotlightCard from "../rb/SpotlightCard.jsx";
import AnimatedContent from "../rb/AnimatedContent.jsx";
import VantaNet from "../Vanta.jsx";
import { I } from "../Icons.jsx";
import { brands, linesOf, logoOf, products, reduced, site, waLink, generalMsg, productMsg, mapsLink } from "../lib.js";
import logoUrl from "../logo.webp";
gsap.registerPlugin(ScrollTrigger);

const QUICK = ["Timing belts", "Starter assembly", "Brake pads", "Radiators for all vehicles", "Water pumps", "Strut mounts"];
const theme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function Hero() {
  const [q, setQ] = useState("");
  const submit = (e) => { e.preventDefault(); dispatchEvent(new CustomEvent("gw-go", { detail: "/products?q=" + encodeURIComponent(q.trim()) })); };
  return (
    <section className="hero"><VantaNet />
      <div className="wrap">
        <span className="pill"><i />Authorised distributor · Palarivattom, Cochin</span>
        <h1>
          <SplitText text="We serve" tag="span" splitType="chars" effect="rise" delay={28} duration={1.1} textAlign="left" rootMargin="0px" />
          <SplitText text="differently." tag="span" splitType="chars" effect="rise" delay={28} duration={1.2} className="accent" textAlign="left" rootMargin="0px" />
        </h1>
        <p className="lead">Genuine auto parts from 18 trusted brands. Search for a part, send it on WhatsApp, and we confirm fit, price and availability.</p>
        <div className="find">
          <form className="search" role="search" onSubmit={submit}>
            <I.search /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a part or brand" aria-label="Search a part or brand" enterKeyHint="search" autoComplete="off" />
            <button className="btn" type="submit">Search</button>
          </form>
          <div className="chips" aria-label="Quick search">{QUICK.slice(0, 5).map((t) => <a key={t} className="chip" href={"/v3/products?q=" + encodeURIComponent(t)}>{t}</a>)}</div>
        </div>
        <div className="cta-row">
          <Magnet padding={60} magnetStrength={3}><a className="btn wa" href={waLink(generalMsg())} target="_blank" rel="noopener"><I.chat />Ask on WhatsApp</a></Magnet>
          <a className="btn line" href={"tel:" + site.phones[0].tel}><I.phone />Call the counter</a>
        </div>
        <ul className="trust" aria-label="Why customers choose us"><li><I.shield />Authorised distributor for every brand</li><li><I.bolt />Fit and stock confirmed before you travel</li><li><I.phone />Three phone lines, WhatsApp and email</li></ul>
        <p className="typed">Try searching for <b><TextType text={QUICK} typingSpeed={55} pauseDuration={1500} deletingSpeed={30} showCursor cursorCharacter="|" startOnVisible={false} /></b></p>
      </div>
      <div className="scroll" aria-hidden="true" />
    </section>
  );
}

function Stats() {
  const items = [[brands.length, "brands, all from one counter"], [products.length, "product lines, from belts to bearings to lamps"], [site.phones.length, "phone lines, plus WhatsApp and email"]];
  return (
    <section className="wrap"><div className="stats">{items.map(([n, l], i) => (
      <div className="stat" key={l}><span className="n"><CountUp to={n} duration={1.8} delay={i * 0.12} /></span><span className="l">{l}</span></div>))}</div></section>
  );
}

const FIND = [
  ["Engine and timing", ["Timing belts", "Water pumps", "Tensioners", "Timing chain kits"]],
  ["Brakes", ["Brake pads", "Brake shoes", "Parking brake cables"]],
  ["Electrical", ["Starter assembly", "Alternator assembly", "Ignition coil", "Switches"]],
  ["Suspension and steering", ["Strut mounts", "Bushes", "Tie rod end", "UJ cross"]],
  ["Lighting", ["LED fog lamps", "Tail lamps", "Halogen bulbs", "Work lights"]],
  ["Bearings and seals", ["Automotive bearings", "Oil seals", "Grease"]],
  ["Cooling", ["Radiators", "Radiator caps", "Radiator fan motor"]],
  ["Cables", ["Clutch cables", "Accelerator cables", "Speedo cables"]],
];
function Find() {
  return (
    <section className="sec"><div className="wrap"><span className="eyebrow">Know the part?</span><SplitText text="Search by what you need." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" />
      <p className="sub">Every part below is a real product line we supply. Tap one and we show which brands carry it.</p>
      <div className="find-grid">{FIND.map(([t, items], i) => (
        <AnimatedContent key={t} distance={40} delay={(i % 4) * 0.06}><SpotlightCard className="card fcard" theme={theme()} spotlightSize={240} intensity={0.18}>
          <h3>{t}</h3><div className="chips">{items.map((x) => <a key={x} className="chip" href={"/v3/products?q=" + encodeURIComponent(x)}>{x}</a>)}</div></SpotlightCard></AnimatedContent>))}</div></div></section>
  );
}

function Wall() {
  const logos = brands.map((b) => ({ node: <span className="lt"><img src={logoOf(b.slug)} alt={b.name} loading="lazy" /></span>, href: "/v3/brands/" + b.slug, ariaLabel: b.name, title: b.name }));
  return (
    <section className="sec"><div className="wrap"><SplitText text="Brands you already trust." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" /><p className="sub">Tap a brand to see everything we supply under it. Drag or hover to pause.</p></div>
      <div className="loop wrap" style={{ width: "100%" }}><LogoLoop logos={logos} speed={70} direction="left" logoHeight={104} gap={16} pauseOnHover fadeOut scaleOnHover={false} draggable ariaLabel="Brands we distribute" />
        <div style={{ height: 16 }} /><LogoLoop logos={[...logos].reverse()} speed={60} direction="right" logoHeight={104} gap={16} pauseOnHover fadeOut draggable ariaLabel="Brands we distribute, second row" /></div></section>
  );
}

/* The whole job in three steps, pinned on desktop and driven by scroll. The phone shows what the customer will actually send. */
function Steps() {
  const root = useRef(null), [p, setP] = useState(0);
  const msg = productMsg("Timing belts", "Gates");
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({ trigger: root.current.querySelector(".pin"), start: "top top", end: "+=2000", pin: true, scrub: true, onUpdate: (s) => setP(s.progress) });
    });
    mm.add("(max-width: 900px), (prefers-reduced-motion: reduce)", () => setP(0.85));
    return () => mm.revert();
  }, { scope: root });
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
  const typed = step < 2 ? "" : msg.slice(0, Math.round(Math.min(1, (p - 0.67) / 0.25) * msg.length));
  const rows = [["Pick the brand", "Start from the brand your workshop already trusts. No confusing categories."], ["Choose the product", "Every brand shows its product lines, ready to open."], ["Enquire on WhatsApp", "The message is already written. Send it and we confirm fit, price and availability."]];
  const sample = brands.slice(0, 9), lines = linesOf("gates").slice(0, 4);
  return (
    <section className="steps" ref={root}><div className="pin"><div className="wrap sgrid">
      <div><span className="eyebrow">How it works</span><SplitText text="From part to price in three taps." tag="h2" splitType="words" effect="rise" delay={50} textAlign="left" />
        <div className="slist">{rows.map(([t, d], i) => <div className={"srow" + (step === i ? " on" : "")} key={t}><span className="num">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div>
      <div className="phone" aria-hidden="true"><div className="screen">
        <div className="shead"><img src={logoUrl} alt="" /><div style={{ marginLeft: "auto", textAlign: "right" }}><small>online</small></div></div>
        <div className="sprog"><i style={{ width: p * 100 + "%" }} /></div>
        <div className="sbody">
          <div className={"pane" + (step === 0 ? " on" : "")}><h4>Choose a brand</h4><div className="mini">{sample.map((b, i) => <div key={b.slug} className={i === 0 ? "sel" : ""}><img src={logoOf(b.slug)} alt="" /></div>)}</div></div>
          <div className={"pane" + (step === 1 ? " on" : "")}><h4>Gates product lines</h4><div className="lines">{lines.map((l, i) => <div key={l.slug} className={i === 1 ? "sel" : ""}>{l.name}<I.arrow width="16" height="16" /></div>)}</div></div>
          <div className={"pane" + (step === 2 ? " on" : "")}><div className="chat"><div className="bubble">{typed}</div><div className={"reply" + (typed.length > msg.length - 3 ? " on" : "")}>Thanks! Checking price and stock for you now.</div></div></div>
        </div></div></div>
    </div></div></section>
  );
}

function Brand6() {
  const six = ["gates", "nbc", "auto-lek", "skf", "hi-q", "gmb"].map((s) => brands.find((b) => b.slug === s));
  return (
    <section className="sec"><div className="wrap"><span className="eyebrow">What we supply</span><SplitText text="Start with a brand." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" />
      <div className="bgrid">{six.map((b, i) => (
        <AnimatedContent key={b.slug} distance={50} delay={i * 0.06} duration={0.8}><a href={"/v3/brands/" + b.slug} style={{ display: "block", height: "100%" }}>
          <SpotlightCard className="card bcard" theme={theme()} spotlightSize={260} intensity={0.22}>
            <div className="logobox"><img src={logoOf(b.slug)} alt="" /></div><h3>{b.name}</h3>
            <ul>{linesOf(b.slug).slice(0, 4).map((l) => <li key={l.slug}>{l.name}</li>)}</ul>
            <span className="more">See all {linesOf(b.slug).length} lines <I.arrow /></span></SpotlightCard></a></AnimatedContent>))}</div>
      <p style={{ marginTop: 28 }}><a className="btn line" href="/v3/brands">All 18 brands <I.arrow /></a></p></div></section>
  );
}

function Why() {
  const w = [[I.shield, "Genuine parts, trusted brands", "We are an authorised distributor for every brand we list, backed by a strong network of suppliers."],
    [I.chat, "Fit checked before you pay", "Send the part and the vehicle. We confirm it fits, then quote the price and availability."],
    [I.bolt, "Quick dispatch", "Wide availability and fast dispatch, so your vehicle spends less time waiting in the workshop."],
    [I.phone, "A real person to ask", "Three phone lines, WhatsApp and email. Our team knows the products and helps you choose the right one."]];
  return (
    <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><SplitText text="The right part, on time." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" />
      <p className="sub">Built for workshops, garages and vehicle owners who need the correct part the first time.</p>
      <div className="why">{w.map(([Ic, t, d], i) => <AnimatedContent key={t} distance={50} delay={i * 0.08}><SpotlightCard className="card" theme={theme()} spotlightSize={280} intensity={0.2}><span className="ico"><Ic /></span><h3>{t}</h3><p>{d}</p></SpotlightCard></AnimatedContent>)}</div></div></section>
  );
}

const FAQ = [
  ["How do I know a part fits my vehicle?", "Send us the part name and your vehicle model on WhatsApp. We confirm the fit before you pay or travel."],
  ["Can I see prices on the website?", "Prices are not listed online. Ask on WhatsApp or call, and we confirm the price and availability for your part."],
  ["Which brands do you supply?", "Eighteen brands, including Gates, SKF, NBC, Auto-Lek, Hi-Q and GMB. Open the Brands page to see every brand and its product lines."],
  ["I cannot find my part on the site. What now?", "Call or message us with the part and the vehicle. We will tell you if we can supply it."],
  ["Where is the counter?", "We are at " + site.address + ". Use Open in Maps below for directions."],
];
export function Faq() {
  return (
    <section className="sec" style={{ paddingTop: 0 }}><div className="wrap faq"><div><span className="eyebrow">Before you ask</span><SplitText text="Quick answers." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" /></div>
      <div className="qa">{FAQ.map(([q, a]) => <details key={q}><summary>{q}<I.arrow /></summary><p>{a}</p></details>)}</div></div></section>
  );
}

export function Visit() {
  return (
    <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><span className="eyebrow">Visit the counter</span><SplitText text="Easy to find, easy to call." tag="h2" splitType="words" effect="rise" delay={60} textAlign="left" />
      <div className="visit">
        <AnimatedContent distance={40}><SpotlightCard className="card big" theme={theme()} spotlightSize={320} intensity={0.2}><span className="ico"><I.pin /></span><address>{site.address}</address><p style={{ color: "var(--soft)" }}>Come to the counter, or send us the part and vehicle and we will confirm before you travel.</p><a className="btn" href={mapsLink} target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}><I.pin />Open in Maps</a></SpotlightCard></AnimatedContent>
        <AnimatedContent distance={40} delay={0.1}><div className="phones">{site.phones.map((ph) => <a key={ph.tel} href={"tel:" + ph.tel}>{ph.label}<I.phone /></a>)}<a href={"mailto:" + site.email}>Email us<I.mail /></a></div></AnimatedContent>
      </div></div></section>
  );
}

export function OtherBrands({ current }) {
  const rest = brands.filter((b) => b.slug !== current);
  return (
    <section className="sec" style={{ paddingBottom: 0 }}><div className="wrap"><h2 style={{ fontSize: "clamp(26px,3.4vw,40px)" }}>More brands we supply</h2>
      <div className="obrands">{rest.map((b) => <a key={b.slug} href={"/v3/brands/" + b.slug} aria-label={b.name}><img src={logoOf(b.slug)} alt="" loading="lazy" /></a>)}</div></div></section>
  );
}

export function Cta() {
  return (
    <section className="wrap"><AnimatedContent distance={60} scale={0.97}><div className="cta"><h2>Looking for something <span className="accent">specific?</span></h2><p>Tell us the part and the vehicle and we will confirm fit, price and availability.</p>
      <div className="cta-row"><Magnet padding={60}><a className="btn wa" href={waLink(generalMsg())} target="_blank" rel="noopener"><I.chat />Ask on WhatsApp</a></Magnet><a className="btn" href={"tel:" + site.phones[0].tel}><I.phone />Call us</a><a className="btn line" href={"mailto:" + site.email}><I.mail />Email</a></div></div></AnimatedContent></section>
  );
}

export default function Home() { return (<><Hero /><Stats /><Find /><Wall /><Steps /><Brand6 /><Why /><Faq /><Visit /><Cta /></>); }
