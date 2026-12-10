import { business, ACCENT } from "@/content/business";

export const dynamic = "force-static";

export function GET() {
  const letter = business.logoText[0].charAt(0).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#080808"/><rect x="0" y="56" width="64" height="8" fill="${ACCENT}"/><text x="32" y="46" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="#fff">${letter}</text></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
