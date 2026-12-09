import type { Brand, Category, Product } from "./types";

/**
 * SAMPLE DATA for the design preview. Names, brands per category and part numbers are invented.
 * Brand names are the ones read from the shop signboard. Replace with the real catalogue.
 */
const sub = (name: string) => ({ slug: slugify(name), name });

export function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export const categories: Category[] = [
  { slug: "belts-and-drives", name: "Belts and drives", blurb: "Timing kits, poly-V belts and tensioners", subCategories: ["Timing belts", "Drive belts", "Tensioners", "Pulleys"].map(sub) },
  { slug: "bearings", name: "Bearings", blurb: "Wheel and clutch bearings", subCategories: ["Wheel bearings", "Clutch bearings", "Hub units"].map(sub) },
  { slug: "cooling", name: "Cooling", blurb: "Water pumps and coolant hoses", subCategories: ["Water pumps", "Hoses", "Radiators", "Thermostats"].map(sub) },
  { slug: "electrical", name: "Electrical", blurb: "Lighting, horns and starting parts", subCategories: ["Lighting", "Horns", "Starters", "Relays"].map(sub) },
  { slug: "engine", name: "Engine", blurb: "Gaskets, pistons, valves and seals", subCategories: ["Gaskets", "Pistons", "Valves", "Seals"].map(sub) },
  { slug: "brakes", name: "Brakes", blurb: "Pads, discs, shoes and cylinders", subCategories: ["Brake pads", "Brake discs", "Brake shoes", "Wheel cylinders"].map(sub) },
  { slug: "clutch", name: "Clutch", blurb: "Plates, covers and release parts", subCategories: ["Clutch plates", "Cover assemblies", "Clutch cables"].map(sub) },
  { slug: "fuel-system", name: "Fuel system", blurb: "Pumps, injectors and nozzles", subCategories: ["Fuel pumps", "Injectors", "Nozzles"].map(sub) },
  { slug: "filters", name: "Filters", blurb: "Oil, air, fuel and cabin filters", subCategories: ["Oil filters", "Air filters", "Fuel filters", "Cabin filters"].map(sub) },
  { slug: "body-parts", name: "Body parts", blurb: "Mirrors, wipers and handles", subCategories: ["Mirrors", "Wipers", "Door handles"].map(sub) },
  { slug: "steering", name: "Steering", blurb: "Tie rod ends, rack ends and pumps", subCategories: ["Tie rod ends", "Rack ends", "Steering pumps"].map(sub) },
  { slug: "suspension", name: "Suspension", blurb: "Shock absorbers, bushes and joints", subCategories: ["Shock absorbers", "Coil springs", "Bushes", "Ball joints"].map(sub) },
];

export const brands: Brand[] = ["Gates", "NBC", "Hi-Q", "Acey", "Hilux", "GMB", "Sheller", "MDS", "Toyo", "Prag", "VIR"].map((name) => ({ slug: slugify(name), name }));

/** Which brands supply which category (invented for the preview). */
export const brandsByCategory: Record<string, string[]> = {
  "belts-and-drives": ["gates", "gmb"], bearings: ["nbc", "gmb"], cooling: ["gates", "gmb"], electrical: ["hi-q", "prag"],
  engine: ["prag", "acey"], brakes: ["acey", "vir"], clutch: ["vir", "mds", "nbc"], "fuel-system": ["mds"], filters: ["toyo", "gates"],
  "body-parts": ["toyo", "hilux"], steering: ["hilux", "sheller"], suspension: ["sheller", "prag"],
};

/** Only the first four categories have sample products; the rest show "listing coming soon". */
const listedCategories = ["belts-and-drives", "bearings", "cooling", "electrical"];

const nouns: Record<string, string[]> = {
  "timing-belts": ["Timing belt kit", "Timing belt, single"], "drive-belts": ["Poly-V drive belt", "V-belt, classic"], tensioners: ["Belt tensioner", "Tensioner pulley"], pulleys: ["Idler pulley", "Crank pulley"],
  "wheel-bearings": ["Front wheel bearing", "Rear wheel bearing"], "clutch-bearings": ["Clutch release bearing", "Pilot bearing"], "hub-units": ["Hub bearing unit", "Hub unit with sensor"],
  "water-pumps": ["Water pump assembly", "Water pump with housing"], hoses: ["Moulded radiator hose", "Heater hose"], radiators: ["Aluminium radiator", "Radiator cap"], thermostats: ["Thermostat with seal", "Thermostat housing"],
  lighting: ["LED headlamp bulb", "Halogen bulb pair"], horns: ["Twin-tone horn set", "Compact horn"], starters: ["Starter motor", "Starter solenoid"], relays: ["Four-pin relay", "Flasher relay"],
};

function build(): Product[] {
  const out: Product[] = [];
  let n = 1;
  for (const cat of categories.filter((c) => listedCategories.includes(c.slug))) {
    const pool = brandsByCategory[cat.slug];
    for (const s of cat.subCategories) {
      (nouns[s.slug] ?? [`${s.name} item A`, `${s.name} item B`]).forEach((name, i) => {
        const brand = pool[(n + i) % pool.length];
        const partNumber = `SAMPLE-${1000 + n}`;
        out.push({
          slug: `${slugify(name)}-${slugify(partNumber)}`, name, partNumber, categorySlug: cat.slug, subCategorySlug: s.slug, brandSlug: brand,
          summary: `Sample listing for design preview. Contact us to confirm the fit, price and availability of ${name.toLowerCase()}.`,
          published: !(n === 9),
        });
        n++;
      });
    }
  }
  return out;
}

export const products: Product[] = build();
