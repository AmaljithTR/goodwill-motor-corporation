import type { Brand } from "@goodwill/catalogue";

/** Brand logos are cut from the customer's flyer and always sit on a white tile, in light and dark. */
export function BrandLogo({ brand, eager = false }: { brand: Pick<Brand, "name" | "logo">; eager?: boolean }) {
  return <img className="blogo" src={brand.logo} alt={`${brand.name} logo`} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
