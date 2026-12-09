/** Public catalogue pages may be cached briefly at the edge, so edits show within a minute. */
export const publicCache = () => ({ "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" });
