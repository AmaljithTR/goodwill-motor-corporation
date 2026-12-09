import { Form, Link, NavLink } from "react-router";
import { site } from "~/lib/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

const links = [["Products", "/catalog"], ["Brands", "/brands"], ["About", "/about"], ["Contact", "/contact"]] as const;

export function Header() {
  return (
    <>
      <p className="preview">{site.preview}</p>
      <header className="top">
        <div className="bar">
          <Link to="/" className="logo" aria-label={`${site.name}, home`}><img src="/logo.png" width="180" height="50" alt={site.name} /></Link>
          <nav aria-label="Main" className="nav">
            {links.map(([label, to]) => <NavLink key={to} to={to} prefetch="intent">{label}</NavLink>)}
          </nav>
          <Form action="/catalog" className="mini-search" role="search">
            <Icon name="search" />
            <input name="q" type="search" placeholder="Search parts" aria-label="Search parts" autoComplete="off" />
          </Form>
          <ThemeToggle />
          <details className="menu">
            <summary aria-label="Menu"><Icon name="menu" /></summary>
            <div>{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</div>
          </details>
        </div>
      </header>
    </>
  );
}
