import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("brands", "routes/brands.tsx"),
  route("brands/:brand", "routes/brand.tsx"),
  route("brands/:brand/:product", "routes/product.tsx"),
  route("products", "routes/products.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("robots.txt", "routes/robots.ts"),
  route("sitemap.xml", "routes/sitemap.ts"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
