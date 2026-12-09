import "./styles.css";
import "./rb/LogoLoop.css"; import "./rb/SpotlightCard.css"; import "./rb/StaggeredMenu.css"; import "./rb/StarBorder.css"; import "./rb/TextType.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StaggeredMenu from "./rb/StaggeredMenu.jsx";
import ClickSpark from "./rb/ClickSpark.jsx";
import { I } from "./Icons.jsx";
import { reduced, site, waLink, generalMsg, currentHash, setHash } from "./lib.js";
import logoUrl from "./logo.webp";
import Home from "./pages/Home.jsx";
import Brands from "./pages/Brands.jsx";
import BrandPage from "./pages/BrandPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import Products from "./pages/Products.jsx";
import Contact from "./pages/Contact.jsx";
import Footer from "./Footer.jsx";
gsap.registerPlugin(ScrollTrigger);

const parse = () => {
  const raw = currentHash() || "/";
  const [path, qs] = raw.split("?");
  return { raw, path, q: new URLSearchParams(qs || ""), seg: path.split("/").filter(Boolean) };
};
export let lenisRef = null;

export default function App() {
  const [route, setRoute] = useState(parse);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem("gw-theme") === "dark"; } catch (e) { return false; } });
  const [stuck, setStuck] = useState(false);
  const [mobile, setMobile] = useState(() => matchMedia("(max-width: 900px)").matches);
  const curtain = useRef(null), prog = useRef(null), busy = useRef(false), pending = useRef(null);

  useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; try { localStorage.setItem("gw-theme", dark ? "dark" : "light"); } catch (e) {} }, [dark]);
  useEffect(() => { const m = matchMedia("(max-width: 900px)"); const f = () => setMobile(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);

  /* Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync */
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef = null; };
  }, []);
  useEffect(() => {
    const on = () => { setStuck(scrollY > 24); const h = document.documentElement.scrollHeight - innerHeight; if (prog.current) prog.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener("scroll", on, { passive: true }); on(); return () => removeEventListener("scroll", on);
  }, []);

  const toTop = () => { if (lenisRef) lenisRef.scrollTo(0, { immediate: true, force: true }); else scrollTo(0, 0); };
  const go = useCallback((to) => {
    if (busy.current) { pending.current = to; return; }
    if (to === parse().raw) { lenisRef ? lenisRef.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }); return; }
    const swap = () => { setHash(to); setRoute(parse()); toTop(); requestAnimationFrame(() => ScrollTrigger.refresh()); };
    if (reduced()) { swap(); return; }
    busy.current = true; const bars = curtain.current.querySelectorAll("i"), logo = curtain.current.querySelector("img");
    gsap.timeline({ onComplete: () => { busy.current = false; const n = pending.current; pending.current = null; if (n) go(n); } })
      .set(bars, { transformOrigin: "50% 100%" })
      .to(bars, { scaleY: 1, duration: 0.34, ease: "power3.inOut", stagger: 0.05 })
      .to(logo, { opacity: 1, duration: 0.15 }, "<0.2")
      .add(swap)
      .to(logo, { opacity: 0, duration: 0.15 }, "+=0.05")
      .set(bars, { transformOrigin: "50% 0%" })
      .to(bars, { scaleY: 0, duration: 0.42, ease: "power3.inOut", stagger: 0.05 });
  }, []);
  useEffect(() => {
    const click = (e) => { const a = e.target.closest?.('a[href^="/v3"]'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); go(a.getAttribute("href").slice(3) || "/"); };
    const pop = () => { setRoute(parse()); toTop(); };
    const ev = (e) => go(e.detail); addEventListener("gw-go", ev);
    document.addEventListener("click", click); addEventListener("popstate", pop);
    return () => { document.removeEventListener("click", click); removeEventListener("popstate", pop); removeEventListener("gw-go", ev); };
  }, [go]);

  const [s0, s1, s2] = route.seg;
  let page;
  if (!s0) page = <Home />;
  else if (s0 === "brands" && !s1) page = <Brands />;
  else if (s0 === "brands" && s1 && !s2) page = <BrandPage brand={s1} />;
  else if (s0 === "brands" && s2) page = <ProductPage brand={s1} slug={s2} />;
  else if (s0 === "contact") page = <Contact />;
  else if (s0 === "products") page = <Products q={route.q.get("q") || ""} brand={route.q.get("brand") || ""} />;
  else page = <Home />;
  const here = s0 || "home";
  const classicHref = (() => { const p = route.path; const s = p.split("/").filter(Boolean); const base = s[0] === "brands" && s[2] ? "/brands/" + s[1] : p; return base + (s[0] === "products" ? (route.raw.includes("?") ? "?" + route.raw.split("?")[1] : "") : ""); })();
  const links = [["Home", "/", "home"], ["Brands", "/brands", "brands"], ["Products", "/products", "products"], ["Contact", "/contact", "contact"]];

  return (
    <ClickSpark sparkColor="#2aa8e8" sparkCount={10} sparkRadius={26} duration={520}>
      <a className="skip" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to content</a>
      <div className="prog" ref={prog} aria-hidden="true" />
      <div className="curtain" ref={curtain} aria-hidden="true"><i /><i /><i /><i /><img src={logoUrl} alt="" /></div>
      <header className={"top" + (stuck ? " stuck" : "")}>
        <div className="wrap">
          <a className="logo" href="/v3" aria-label="Goodwill Motor Corporation, home"><img src={logoUrl} alt="" width="150" height="42" /></a>
          <nav aria-label="Main">{links.map(([t, p, k]) => <a key={k} href={"/v3" + p} className={here === k ? "on" : ""} aria-current={here === k ? "page" : undefined}>{t}</a>)}</nav>
          <a className="switch" href={classicHref} data-reload title="Go back to the classic design">Classic design</a>
          <button className="tbtn" type="button" onClick={() => setDark((d) => !d)} aria-label={dark ? "Use light theme" : "Use dark theme"}>{dark ? <I.sun /> : <I.moon />}</button>
          <a className="callbtn" href={"tel:" + site.phones[0].tel}><I.phone width="18" height="18" />Call us</a>
        </div>
      </header>
      {mobile && <div className="mtop">
        <StaggeredMenu isFixed position="right" colors={["#cfe0ff", "#2156d4"]} logoUrl={logoUrl} menuButtonColor={dark ? "#eef2ff" : "#0c1431"} openMenuButtonColor={dark ? "#eef2ff" : "#0c1431"} accentColor="#2aa8e8" displayItemNumbering={false} displaySocials={false}
          items={[{ label: "Home", link: "/v3", ariaLabel: "Home" }, { label: "Brands", link: "/v3/brands", ariaLabel: "Brands" }, { label: "Products", link: "/v3/products", ariaLabel: "Products" }, { label: "Contact", link: "/v3/contact", ariaLabel: "Contact" }, { label: "Classic design", link: classicHref, ariaLabel: "Switch to the classic design" }, { label: "Call us", link: "tel:" + site.phones[0].tel, ariaLabel: "Call us" }]} />
        <button className="tbtn mtheme" type="button" onClick={() => setDark((d) => !d)} aria-label={dark ? "Use light theme" : "Use dark theme"}>{dark ? <I.sun /> : <I.moon />}</button>
      </div>}
      <main id="main-content" tabIndex={-1} key={route.raw} style={{ outline: "none" }}>{page}</main>
      <Footer />
      {!(s0 === "brands" && s2) && <a className="fab" href={waLink(generalMsg())} target="_blank" rel="noopener" aria-label="Ask on WhatsApp"><I.chat /></a>}
    </ClickSpark>
  );
}
