import { business } from "@/content/business";

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = () => `tel:${business.phone.e164}`;
export const mailLink = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  const s = q.toString().replace(/\+/g, "%20");
  return `mailto:${business.email}${s ? `?${s}` : ""}`;
};
export const mapsEmbed = () => `https://maps.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`;
export const mapsDirections = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapsQuery)}`;
export const fullAddress = () => {
  const a = business.address;
  return `${a.street}, ${a.locality}, ${a.city}, ${a.region} ${a.postalCode}`;
};
export const fmtTime = (t?: string) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
};
