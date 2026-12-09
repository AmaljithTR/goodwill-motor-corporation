import { useEffect, useRef } from "react";
import { Form, Link, NavLink, useLocation } from "react-router";
import { site } from "~/lib/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

const links = [["Home", "/"], ["Brands", "/brands"], ["Products", "/products"], ["About", "/about"], ["Contact", "/contact"]] as const;

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  const { pathname, search } = useLocation();

  // Close the mobile menu after any navigation, on Escape, and on a tap outside it.
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname, search]);
  useEffect(() => {
    const m = menu.current;
    if (!m) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary")?.focus(); } };
    const onTap = (e: Event) => { if (m.open && !m.contains(e.target as Node)) m.open = false; };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onTap); };
  }, []);

  // Same page in the new design. A plain link on purpose: each design loads in a fresh document so their styles never mix.
  const newHref = pathname === "/about" ? "/v3" : "/v3" + (pathname === "/" ? "" : pathname) + (pathname === "/products" ? search : "");

  return (
    <header className="top">
      <div className="bar">
        <Link to="/" className="logo" aria-label={`${site.name}, home`}><img src="/logo.png" width="180" height="50" alt={site.name} /></Link>
        <nav aria-label="Main" className="nav">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} prefetch="intent">{label}</NavLink>)}
        </nav>
        <Form action="/products" className="mini-search" role="search">
          <Icon name="search" />
          <input name="q" type="search" placeholder="Search products" aria-label="Search products" autoComplete="off" />
        </Form>
        <a className="try-new" href={newHref}>Try new design</a>
        <ThemeToggle />
        <details className="menu" ref={menu}>
          <summary aria-label="Menu"><Icon name="menu" /></summary>
          <div>
            <Form action="/products" className="menu-search" role="search">
              <Icon name="search" />
              <input name="q" type="search" placeholder="Search products" aria-label="Search products" autoComplete="off" />
            </Form>
            {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
            <a className="try-new" href={newHref}>Try new design</a>
          </div>
        </details>
      </div>
    </header>
  );
}
