import { business, ACCENT } from "@/content/business";

export const dynamic = "force-static";

/** Simple SVG wordmark generated from business.logoText. */
export function GET() {
  const [a, b] = business.logoText;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const w = Math.round((a.length + b.length + 1) * 30 + 40);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 80" role="img" aria-label="${esc(business.name)}"><rect width="${w}" height="80" fill="#080808"/><text x="20" y="58" font-family="Anton, 'Bebas Neue', Impact, sans-serif" font-size="52" letter-spacing="2"><tspan fill="#ffffff">${esc(a)}</tspan><tspan fill="${ACCENT}" dx="14">${esc(b)}</tspan></text></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
