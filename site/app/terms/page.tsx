import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta({ title: "Terms", description: `Terms of use for the ${business.name} website.`, path: "/terms/" });

export default function Terms() {
  const b = business;
  return (
    <LegalPage
      title="Terms of Use"
      updated={b.legal.lastUpdated}
      sections={[
        { h: "About this website", p: [`This website provides general information about ${b.name}. By using it you agree to these terms.`] },
        { h: "Information only", p: ["Content on this site, including articles, is general information and is not medical, nutritional or professional advice. Consult a qualified professional before starting a new exercise programme, especially if you have a health condition or injury.", "Individual results from training vary and are not guaranteed."] },
        { h: "Memberships and pricing", p: ["Membership plans, programmes, timings and prices are subject to change and are confirmed directly by the gym. Nothing on this site is an offer or a contract; membership terms are agreed at the gym."] },
        { h: "Images", p: ["Some images on this site are representative and may not depict the actual gym, its members or staff. They are labelled where this applies."] },
        { h: "Links", p: ["This site links to third-party services (such as Google Maps, WhatsApp and social media). We are not responsible for their content or practices."] },
        { h: "Contact and jurisdiction", p: [`Questions about these terms: ${b.email || `${b.phone.display} (phone/WhatsApp)`}. These terms are governed by the laws of India, with courts in ${b.legal.jurisdiction} having jurisdiction.`] },
      ]}
    />
  );
}
