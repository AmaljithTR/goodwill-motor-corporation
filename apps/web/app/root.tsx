import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "@fontsource-variable/archivo";
import "./styles/app.css";
import type { Route } from "./+types/root";
import { FloatingContact } from "./components/FloatingContact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { NavProgress, Splash } from "./components/Loaders";
import { site } from "./lib/site";

// Runs before first paint so the page never flashes the wrong theme. Light is the default.
const themeScript = `try{var t=localStorage.getItem('gw-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}try{if(!sessionStorage.getItem('gw-seen'))document.documentElement.classList.add('gw-splash')}catch(e){}`;

export const links: Route.LinksFunction = () => [{ rel: "icon", href: "/logo.png", type: "image/png" }];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2156d4" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{"#gw-splash{display:none!important}"}</style></noscript>
        <Meta />
        <Links />
      </head>
      <body>
        <Splash />
        <NavProgress />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <section className="wrap page-head">
      <h1>{notFound ? "We could not find that page" : "Something went wrong"}</h1>
      <p>{notFound ? "The link may be old. Search our catalogue or ask us directly." : `Try again in a moment, or contact ${site.name}.`}</p>
      <p><a className="btn" href="/catalog">Search parts</a></p>
    </section>
  );
}
