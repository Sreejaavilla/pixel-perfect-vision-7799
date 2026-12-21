/**
 * Public address of the deployed site, used for share previews (og:image, og:url).
 * Set VITE_SITE_URL to a custom domain if you have one. On Vercel it falls back to the
 * project's production domain, which Vercel provides at build time.
 */
export const SITE_URL = (import.meta.env["VITE_SITE_URL"] || "").replace(/\/+$/, "");
