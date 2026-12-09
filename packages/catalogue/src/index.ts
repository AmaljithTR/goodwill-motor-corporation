import { createSampleCatalogue } from "./sample-catalogue";
import type { Catalogue } from "./types";

export * from "./types";
export { slugify } from "./seed";
export { normalise, score } from "./search";
export { createSampleCatalogue };

let shared: Catalogue | undefined;
/** Pages call this. Swap the body for a D1-backed catalogue when the database slice lands. */
export function getCatalogue(): Catalogue {
  return (shared ??= createSampleCatalogue());
}
