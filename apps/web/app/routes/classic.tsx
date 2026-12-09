import { isRouteErrorResponse, Outlet } from "react-router";
import "@fontsource-variable/archivo";
import "~/styles/app.css";
import type { Route } from "./+types/classic";
import { FloatingContact } from "~/components/FloatingContact";
import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import { NavProgress, Splash } from "~/components/Loaders";
import { site } from "~/lib/site";

/** The classic design: header, footer, loaders and its own stylesheet. Kept in a layout route so its CSS never loads on /v3. */
export default function Classic() {
  return (
    <>
      <Splash />
      <NavProgress />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <FloatingContact />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <>
      <Header />
      <main id="main">
        <section className="wrap page-head">
          <h1>{notFound ? "We could not find that page" : "Something went wrong"}</h1>
          <p>{notFound ? "The link may be old. Search our catalogue or ask us directly." : `Try again in a moment, or contact ${site.name}.`}</p>
          <p><a className="btn" href="/products">Search parts</a></p>
        </section>
      </main>
      <Footer />
    </>
  );
}
