// Base path for the deployment (e.g. "/le-gloss-wellness" on GitHub Pages project
// sites, "" on a custom domain or local dev). Set at build time by the deploy
// workflow via NEXT_PUBLIC_BASE_PATH. NEXT_PUBLIC_ vars are inlined for both
// server and client components.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Prefix a public/ asset path so plain <img src> works under a base path.
// (Next only auto-prefixes _next assets, next/image and next/link — not raw <img>.)
export const asset = (p: string): string =>
  `${BASE_PATH}${p.startsWith("/") ? p : `/${p}`}`;
