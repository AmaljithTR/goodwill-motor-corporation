import { useEffect, useRef, useState } from "react";
import { reduced } from "./lib.js";
const COL = { light: { color: 0x2156d4, bg: 0xf5f8fd }, dark: { color: 0x5b86ff, bg: 0x060a17 } };
const themeNow = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/* Vanta NET: a drifting network of points and lines, the same idea as "brands as hubs, parts around them".
   Created only while the hero is on screen, skipped for reduced motion, lighter on phones. */
export default function VantaNet() {
  const el = useRef(null), eff = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.02 }); io.observe(el.current); return () => io.disconnect(); }, []);
  useEffect(() => {
    if (reduced() || !visible) return;
    let dead = false;
    (async () => {
      // Let the headline animation finish first so the network does not make it stutter.
      await new Promise((r) => setTimeout(r, 1800));
      if (dead) return;
      const [THREE, mod] = await Promise.all([import("three"), import("vanta/dist/vanta.net.min")]);
      if (dead || !el.current) return;
      const NET = mod.default?.default || mod.default || mod;
      const small = innerWidth < 700, t = COL[themeNow()];
      eff.current = NET({ el: el.current, THREE, mouseControls: true, touchControls: true, gyroControls: false, minHeight: 200, minWidth: 200, scale: 1, scaleMobile: 1,
        color: t.color, backgroundColor: t.bg, points: small ? 6 : 11, maxDistance: small ? 18 : 23, spacing: small ? 26 : 16, showDots: true });
    })();
    return () => { dead = true; eff.current?.destroy(); eff.current = null; };
  }, [visible]);
  useEffect(() => {
    const mo = new MutationObserver(() => { const t = COL[themeNow()]; eff.current?.setOptions({ color: t.color, backgroundColor: t.bg }); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); return () => mo.disconnect();
  }, []);
  return <div className="vanta" ref={el} aria-hidden="true" />;
}
