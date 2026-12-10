import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Template build config.
 *   GYM          profile slug in content/gyms/<slug>.ts   (default "aayush")
 *   BASE_PATH    GitHub Pages project path, "/<repo-name>" (default "/aayush-fitness27"; "" for a custom domain root)
 *   SITE_ORIGIN  optional override of the profile's siteOrigin, e.g. https://<owner>.github.io
 */
const gym = process.env.GYM || "aayush";
const basePath = process.env.BASE_PATH ?? "/aayush-fitness27";
const profilePath = path.join(__dirname, "content", "gyms", `${gym}.ts`);
if (!fs.existsSync(profilePath)) {
  throw new Error(`[site] No gym profile found at content/gyms/${gym}.ts (GYM=${gym})`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_GYM: gym,
    NEXT_PUBLIC_SITE_ORIGIN: process.env.SITE_ORIGIN || "",
    NEXT_PUBLIC_API_ENDPOINT: process.env.NEXT_PUBLIC_API_ENDPOINT || "",
  },
  webpack(config) {
    // Only the selected gym's profile is bundled.
    config.resolve.alias["@gym-profile"] = profilePath;
    return config;
  },
};

export default nextConfig;
