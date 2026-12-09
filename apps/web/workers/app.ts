import { createRequestHandler } from "react-router";

// Cloudflare entry. Vercel does not use this file.
// Bindings (D1, R2) will arrive on `env`; add them to wrangler.jsonc and the Env type below.
type Env = Record<string, unknown>;

const handler = createRequestHandler(() => import("virtual:react-router/server-build"), import.meta.env.MODE);

export default {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    return handler(request, { cloudflare: { env, ctx } });
  },
};
