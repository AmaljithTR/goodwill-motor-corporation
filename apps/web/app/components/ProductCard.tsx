import { Link } from "react-router";
import type { ProductView } from "@goodwill/catalogue";
import { PartArt, seedOf } from "./PartArt";

export function ProductCard({ p }: { p: ProductView }) {
  return (
    <li className="card">
      <Link to={`/product/${p.slug}`} className="card-link">
        <div className="stage"><PartArt seed={seedOf(p.slug)} /></div>
        <h3>{p.name}</h3>
        <p className="meta">{p.brandName}</p>
        <p className="part">{p.partNumber}</p>
        <span className="btn line">View and enquire</span>
      </Link>
    </li>
  );
}
