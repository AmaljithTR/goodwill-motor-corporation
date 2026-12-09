import { Link } from "react-router";
import type { ProductView } from "@goodwill/catalogue";
import { PartArt, seedOf } from "./PartArt";

export function ProductCard({ p, showBrand = true }: { p: ProductView; showBrand?: boolean }) {
  return (
    <li className="card">
      <Link to={p.path} className="card-link">
        <div className="stage"><PartArt seed={seedOf(p.slug + p.brandSlug)} /></div>
        <h3>{p.name}</h3>
        {showBrand && <p className="meta">{p.brandName}</p>}
        <span className="btn line"><span className="lg">View and enquire</span><span className="sm">Enquire</span></span>
      </Link>
    </li>
  );
}
