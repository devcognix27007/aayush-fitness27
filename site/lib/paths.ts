import { BASE_PATH, SITE_URL } from "@/content/business";

/** Prefix a /public asset path with the basePath (needed for raw <img>/CSS urls on Pages). */
export const asset = (p: string) => (/^https?:/.test(p) ? p : `${BASE_PATH}${p}`);
/** Absolute canonical URL for an internal route ("/about/" style). */
export const absUrl = (p = "/") => `${SITE_URL}${p === "/" ? "/" : p.endsWith("/") ? p : `${p}/`}`;
