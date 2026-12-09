import { index, layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  // The new design lives under /v3 and renders in the browser only. It has its own header, footer and styles.
  route("v3/*", "routes/v3.tsx"),
  // The classic design.
  layout("routes/classic.tsx", [
    index("routes/home.tsx"),
    route("brands", "routes/brands.tsx"),
    route("brands/:brand", "routes/brand.tsx"),
    route("brands/:brand/:product", "routes/product.tsx"),
    route("products", "routes/products.tsx"),
    route("about", "routes/about.tsx"),
    route("contact", "routes/contact.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
  route("robots.txt", "routes/robots.ts"),
  route("sitemap.xml", "routes/sitemap.ts"),
] satisfies RouteConfig;
