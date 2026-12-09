import { useEffect, useState } from "react";
import { useNavigation } from "react-router";

/** True only once `on` has stayed true for `delay` ms, so quick loads never flash a loader. */
export function useDelayed(on: boolean, delay = 180) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!on) { setShow(false); return; }
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [on, delay]);
  return show;
}

/** C. First-load splash. Static markup so it paints before scripts; hidden once the app is ready. */
export function Splash() {
  useEffect(() => {
    document.documentElement.classList.add("gw-ready");
    try { sessionStorage.setItem("gw-seen", "1"); } catch { /* private mode */ }
  }, []);
  return (
    <div id="gw-splash" aria-hidden="true">
      <img src="/logo.png" alt="" width="240" height="67" />
    </div>
  );
}

/** D. Slim bar for moving between pages. The page stays visible. */
export function NavProgress() {
  const nav = useNavigation();
  const show = useDelayed(nav.state !== "idle", 120);
  return <div className="navbar" data-on={show ? "true" : "false"} role="progressbar" aria-hidden={!show} aria-label="Loading page"><i /></div>;
}

/** E. Small dotted spinner for buttons and anything loading in place. */
export function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg className={`spin ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeDasharray="0.1 21" />
    </svg>
  );
}

/** Search button that shows the spinner while a search is loading. */
export function SearchButton() {
  const nav = useNavigation();
  const busy = nav.state !== "idle" && !!nav.formData;
  return <button className="btn" disabled={busy} aria-busy={busy}>{busy && <Spinner />}Search</button>;
}

/** I. Card-shaped grey placeholders with a soft shimmer, matching ProductCard. */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul className="grid skel" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li className="card" key={i}>
          <div className="card-link">
            <div className="stage sk" />
            <i className="sk sk-l1" />
            <i className="sk sk-l2" />
            <i className="sk sk-btn" />
          </div>
        </li>
      ))}
    </ul>
  );
}
