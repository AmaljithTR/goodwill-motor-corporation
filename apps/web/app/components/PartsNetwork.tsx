import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import type { Graph } from "@goodwill/catalogue";
import { Icon } from "./Icon";

type Kind = 0 | 2; // 0 product or filler, 2 brand
type Node = {
  id: string; kind: Kind; name: string; slug: string; u: number; v: number; z: number; ph: number; sp: number; x: number; y: number;
  filler?: boolean; cat?: string; off?: [number, number]; faint?: boolean; cats?: string[]; listed?: number; jx?: number; jy?: number; dx?: number; dy?: number; index?: number;
};

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

function build(graph: Graph): Node[] {
  const r = rng(11);
  const nodes: Node[] = [];
  const base = (): Pick<Node, "u" | "v" | "ph" | "sp" | "x" | "y"> => ({ u: r() * 1.2 - 0.1, v: r() * 1.2 - 0.1, ph: r() * 6.3, sp: 0.15 + r() * 0.25, x: 0, y: 0 });
  graph.brands.forEach((b, i) => {
    nodes.push({ ...base(), id: `b:${b.slug}`, kind: 2, name: b.name, slug: b.slug, z: 0.9, jx: (r() - 0.5) * 0.05, jy: (r() - 0.5) * 0.06, index: i, listed: b.count });
    b.products.forEach((x) => nodes.push({ ...base(), id: `p:${b.slug}/${x.slug}`, kind: 0, name: x.name, slug: x.slug, z: 0.45 + r() * 0.4, cat: `b:${b.slug}`, off: [(r() - 0.5) * 0.22, (r() - 0.5) * 0.3], listed: 1 }));
  });
  for (let i = 0; i < 96; i++) nodes.push({ ...base(), id: `f:${i}`, kind: 0, name: "", slug: "", z: 0.15 + r() * 0.5, filler: true });
  return nodes;
}

export function PartsNetwork({ graph }: { graph: Graph }) {
  const nodes = useMemo(() => build(graph), [graph]);
  const [selected, setSelected] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef(new Map<string, HTMLButtonElement>());
  const sel = useRef<string | null>(null);
  const repaint = useRef<() => void>(() => {});

  useEffect(() => {
    sel.current = selected;
    repaint.current();
  }, [selected]);

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const cats = nodes.filter((n) => n.kind === 2), subs = nodes.filter((n) => n.kind === 0 && !n.filler);
    const links: [Node, Node, boolean][] = subs.map((s) => [byId.get(s.cat!)!, s, true]);
    let visible = false, raf = 0, last = 0, px = 0, py = 0, tx = 0, ty = 0;

    const litSet = (): Set<string> => {
      const s = new Set<string>();
      const id = sel.current;
      const n = id ? byId.get(id) : undefined;
      if (!n) return s;
      s.add(n.id);
      const cat = n.kind === 2 ? n : n.cat ? byId.get(n.cat) : undefined;
      if (cat) {
        s.add(cat.id);
        subs.filter((x) => x.cat === cat.id).forEach((x) => s.add(x.id));
      }
      return s;
    };

    function draw(t: number) {
      const w = el!.clientWidth, h = el!.clientHeight, d = Math.min(2, devicePixelRatio || 1), narrow = w < 640;
      if (cv!.width !== Math.round(w * d) || cv!.height !== Math.round(h * d)) { cv!.width = Math.round(w * d); cv!.height = Math.round(h * d); }
      const x = ctx!;
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === "dark";
      const line = dark ? "#a9c6ff" : "#2156d4", node = dark ? "#f2f8ff" : "#2156d4", glow = dark ? "190,225,255" : "33,86,212", hot = dark ? "#bfe6ff" : "#2156d4", boost = dark ? 1.7 : 1;
      const lit = litSet(), has = lit.size > 0;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;

      const cols = narrow ? 3 : 6, rows = Math.ceil(cats.length / cols);
      cats.forEach((c, i) => {
        c.u = (narrow ? 0.25 : 0.17) + ((i % cols) / (cols - 1)) * (narrow ? 0.5 : 0.66) + c.jx!;
        c.v = (narrow ? 0.24 : 0.31) + (rows > 1 ? Math.floor(i / cols) / (rows - 1) : 0.5) * (narrow ? 0.52 : 0.38) + c.jy!;
      });
      subs.forEach((s) => { const c = byId.get(s.cat!)!; s.u = c.u + s.off![0] * (narrow ? 0.7 : 1); s.v = c.v + s.off![1] * (narrow ? 0.8 : 1); });
      const t2 = reduce ? 0 : t / 1000;
      nodes.forEach((o) => {
        o.x = o.u * w + Math.sin(t2 * o.sp + o.ph) * 14 * (1.2 - o.z) - px * o.z * 18;
        o.y = o.v * h + Math.cos(t2 * o.sp * 0.8 + o.ph) * 12 * (1.2 - o.z) - py * o.z * 18;
      });
      const selNode = sel.current ? byId.get(sel.current) : undefined;
      const focus = selNode ? (selNode.kind === 2 ? selNode : selNode.cat ? byId.get(selNode.cat) : undefined) : undefined;
      if (focus) {
        const mine = subs.filter((s) => s.cat === focus.id), m = mine.length;
        const fx = narrow ? Math.min(100, w * 0.3) : 160, fy = narrow ? 70 : 95;
        const ox = Math.max(fx + 50, Math.min(w - fx - 50, focus.x)), oy = Math.max(fy + 26, Math.min(h - fy - 30, focus.y));
        const out = Math.atan2(focus.y - h / 2, focus.x - w / 2);
        mine.forEach((s, i) => { const a = m === 1 ? out : out + (i / (m - 1) - 0.5) * 4.4; s.x = ox + Math.cos(a) * fx; s.y = oy + Math.sin(a) * fy; });
      }
      const shown = nodes.filter((n) => !(n.kind === 0 && !n.filler) || lit.has(n.id));
      const reach = Math.max(110, Math.min(w, h) * (narrow ? 0.3 : 0.24));
      x.lineCap = "round"; x.fillStyle = line; x.strokeStyle = line;
      for (let i = 0; i < shown.length; i++) {
        const a = shown[i], near: [number, number][] = [];
        for (let j = 0; j < shown.length; j++) if (i !== j) { const dd = Math.hypot(a.x - shown[j].x, a.y - shown[j].y); if (dd < reach) near.push([dd, j]); }
        near.sort((p, q) => p[0] - q[0]);
        near.slice(0, 3).forEach(([dd, j]) => {
          const b = shown[j], z = (a.z + b.z) / 2;
          x.lineWidth = 0.6 + z * 0.8; x.globalAlpha = Math.min(1, (1 - dd / reach) * (0.1 + z * 0.4) * (has ? 0.3 : 1) * boost);
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        });
      }
      links.forEach(([a, b, isSub], i) => {
        if (isSub && !(lit.has(a.id) && lit.has(b.id))) return;
        const on = has && lit.has(a.id) && lit.has(b.id);
        x.strokeStyle = on ? hot : line; x.lineWidth = on ? 1.8 : 1; x.globalAlpha = has ? (on ? 0.95 : 0.05) : Math.min(1, 0.3 * boost);
        x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        if (!reduce && (!has || on)) { const u = (t2 * 0.2 + i * 0.137) % 1; x.fillStyle = hot; x.globalAlpha = 0.95; x.beginPath(); x.arc(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, 2.2, 0, 7); x.fill(); }
      });
      [...shown].sort((p, q) => p.z - q.z).forEach((o) => {
        const isLit = lit.has(o.id), dim = has && !isLit ? (o.kind ? 0.16 : 0.3) : 1;
        const r = o.kind === 2 ? 5.5 : 1.8 + o.z * 1.8;
        if (o.z < 0.5 && o.filler) {
          const R = 7 + (1 - o.z) * 15, g = x.createRadialGradient(o.x, o.y, 0, o.x, o.y, R);
          g.addColorStop(0, `rgba(${glow},.34)`); g.addColorStop(1, `rgba(${glow},0)`);
          x.globalAlpha = 0.7 * dim; x.fillStyle = g; x.beginPath(); x.arc(o.x, o.y, R, 0, 7); x.fill();
        } else {
          const g = x.createRadialGradient(o.x, o.y, 0, o.x, o.y, r * 3.4);
          g.addColorStop(0, `rgba(${glow},.3)`); g.addColorStop(1, `rgba(${glow},0)`);
          x.globalAlpha = dim; x.fillStyle = g; x.beginPath(); x.arc(o.x, o.y, r * 3.4, 0, 7); x.fill();
          x.fillStyle = node; x.beginPath(); x.arc(o.x, o.y, r, 0, 7); x.fill();
          if (isLit && sel.current) { x.strokeStyle = hot; x.lineWidth = 1.5; x.globalAlpha = 0.8; x.beginPath(); x.arc(o.x, o.y, r + 6 + Math.sin(t2 * 3) * 1.5, 0, 7); x.stroke(); }
        }
        const b = labels.current.get(o.id);
        if (!b) return;
        const named = o.kind === 2 || (o.kind === 0 && isLit);
        b.style.visibility = named ? "visible" : "hidden";
        if (named) {
          const bw = b.offsetWidth, bh = b.offsetHeight;
          const dy = o.kind === 2 ? 8 : 5;
          const depth = Math.max(0.2, Math.min(1, 0.75 + (o.z - 0.5)));
          b.style.transform = `translate(${Math.max(2, Math.min(w - bw - 2, o.x - bw / 2))}px,${Math.max(2, Math.min(h - bh - 2, o.y + r + dy))}px)`;
          b.style.opacity = String(isLit ? 1 : dim * depth);
        }
      });
      labels.current.forEach((b, id) => { const n = byId.get(id)!; if (n.kind === 0 && !lit.has(id)) b.style.visibility = "hidden"; });
    }

    const frame = (t: number) => { const dt = Math.min(50, t - last); last = t; void dt; draw(t); raf = visible && el.isConnected ? requestAnimationFrame(frame) : 0; };
    repaint.current = () => { if (!raf) draw(performance.now()); };
    draw(0);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduce) raf = requestAnimationFrame(frame); });
    io.observe(el);
    const ro = new ResizeObserver(() => repaint.current());
    ro.observe(el);
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; repaint.current(); };
    const leave = () => { tx = ty = 0; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    const mq = new MutationObserver(() => repaint.current());
    mq.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mq.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); repaint.current = () => {}; };
  }, [nodes]);

  const pick = (id: string) => setSelected((cur) => (cur === id ? null : id));
  const info = useMemo(() => {
    const n = nodes.find((x) => x.id === selected);
    if (!n) return null;
    const brand = n.kind === 2 ? n : nodes.find((x) => x.id === n.cat)!;
    const lines = nodes.filter((x) => x.cat === brand.id).map((x) => x.name);
    const to = n.kind === 2 ? `/brands/${n.slug}` : `/brands/${brand.slug}/${n.slug}`;
    return { n, brand, lines, to };
  }, [nodes, selected]);

  return (
    <div className="net">
      <div className="web" ref={box} role="group" aria-label="Our brands and the products under each. Tap a brand to see its products." onClick={(e) => { if (e.target === e.currentTarget || e.target === canvas.current) setSelected(null); }} onKeyDown={(e) => e.key === "Escape" && setSelected(null)}>
        <canvas ref={canvas} aria-hidden="true" />
        {nodes.filter((n) => n.name).map((n) => (
          <button key={n.id} type="button" data-node={n.id} className={`pn k${n.kind}`} aria-pressed={selected === n.id} ref={(b) => { if (b) labels.current.set(n.id, b); else labels.current.delete(n.id); }} onClick={() => pick(n.id)}>{n.name}</button>
        ))}
      </div>
      <div className="webinfo" aria-live="polite">
        {info ? (
          <>
            <p>{info.n.kind === 2 ? <><b>{info.n.name}</b>: {info.lines.join(", ")}</> : <><b>{info.n.name}</b> from {info.brand.name}</>}</p>
            <Link className="btn" to={info.to}>{info.n.kind === 2 ? "See all products" : "View and enquire"} <Icon name="arrow" /></Link>
          </>
        ) : <p>Tap a brand to see the products we supply under it.</p>}
      </div>
    </div>
  );
}
