import type { Brand, Product } from "./types";

/**
 * Brands and the product lines under each, taken from the customer's presentation (WEBSITE.pptx)
 * and the authorised-distributor flyer (Goodwill1.pdf). Logos were cut from that flyer.
 * Individual items, photos and part numbers are not in the source material yet: each product here
 * is a product line, shown with a "photo coming soon" picture and an enquiry button.
 */
export function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

type Row = { name: string; fullName?: string; aliases?: string[]; lines: string[] };

// Order follows the presentation's product list (left column, then right column).
const rows: Row[] = [
  { name: "Gates", lines: ["Micro V belts", "Timing belts", "ABDS tensioners, idlers and kits", "Timing tensioners, idlers and kits", "Water pumps", "Hoses"] },
  { name: "NBC", lines: ["Automotive bearings", "Industrial bearings", "Grease"] },
  { name: "Auto-Lek", lines: ["Starter assembly", "Starter parts", "Alternator assembly", "Alternator parts", "Ignition coil", "Wires", "Miscellaneous electrical spares", "Automotive filters"] },
  { name: "AMP", lines: ["Strut mounts", "Bushes", "Suspension bush kits", "Engine mountings and GB mountings"] },
  { name: "VIR", lines: ["Oil seals", "Rubber parts", "Suspension parts", "Brake parts", "Lubricants", "Filters"] },
  { name: "Acey", fullName: "Acey Engineering Pvt. Ltd.", aliases: ["AEPL"], lines: ["Clutch cables", "Accelerator cables", "Parking brake cables", "Gear shifter and selector cables", "Speedo cables"] },
  { name: "Hi-Q", lines: ["Brake pads", "Brake shoes"] },
  { name: "Hilux", lines: ["Tail lamps for commercial vehicles", "Fog lamps and work lamps", "Coach fan", "Switches", "Tractor parts"] },
  { name: "Tata TRAD", aliases: ["Toyo", "TRAD"], lines: ["Radiators for all vehicles", "Radiator caps"] },
  { name: "Lumin Eye", lines: ["Car LED fog lamps", "LED work lights", "Halogen bulbs"] },
  { name: "Peco", lines: ["Combination switches", "Reverse switches", "Stop light switches", "Starter button"] },
  { name: "MDS", lines: ["Alternator clutch pulley", "Fuel pump motor", "Alternator and child parts", "Starter motor and child parts", "Miscellaneous electrical parts"] },
  { name: "Adon", lines: ["Radiator fan motor", "Clock spring (horn ribbon)", "Power window switches", "Miscellaneous electrical parts"] },
  { name: "Sheller", lines: ["Tie rod end and tie rod assembly", "Drag link end and drag link assembly", "Gear shifter end", "UJ cross and steering cross"] },
  { name: "GMB", lines: ["Tensioners", "Timing belts", "Timing belt kits", "Timing chain kits", "Water pumps", "UJ cross"] },
  { name: "SKF", lines: ["All kinds of bearings", "Grease"] },
  { name: "Prag", lines: ["Connectors (couplers) and holders", "Switches", "Coach fan", "Clutch pulley", "Miscellaneous electrical parts"] },
  { name: "Tata Ficosa", lines: ["Mirrors", "Cables", "Parking brake levers", "Other miscellaneous electrical and mechanical parts"] },
];

const logoFile: Record<string, string> = {};
export const brands: Brand[] = rows.map((r) => {
  const slug = slugify(r.name);
  logoFile[slug] = `/brands/${slug}.png`;
  return { slug, name: r.name, fullName: r.fullName, aliases: r.aliases, logo: logoFile[slug] };
});

export const products: Product[] = rows.flatMap((r) => {
  const brandSlug = slugify(r.name);
  return r.lines.map((name) => ({
    slug: slugify(name),
    brandSlug,
    name,
    summary: `${name} from ${r.name}. Ask us for sizes, fitment, price and stock.`,
    published: true,
  }));
});
