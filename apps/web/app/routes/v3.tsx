import { useEffect, useState, type ComponentType } from "react";
import type { Route } from "./+types/v3";

export const meta: Route.MetaFunction = () => [
  { title: "Goodwill Motor Corporation | New design preview" },
  { name: "robots", content: "noindex, nofollow" },
  { name: "description", content: "Preview of the new Goodwill Motor Corporation website design." },
];

// Loaded in the browser only, so GSAP, Lenis and three.js never enter the server or Worker bundle.
const load = import.meta.env.SSR ? null : () => import("~/v3/App.jsx");

export default function V3() {
  const [App, setApp] = useState<ComponentType | null>(null);
  useEffect(() => { load?.().then((m) => setApp(() => m.default)); }, []);
  return App ? <App /> : <div style={{ minHeight: "100svh", display: "grid", placeItems: "center", font: "600 16px system-ui,sans-serif", color: "#55607d" }}>Loading the new design…</div>;
}
