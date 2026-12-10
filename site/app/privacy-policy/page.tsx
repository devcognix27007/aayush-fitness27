import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${business.name} handles the information you share through this website.`, path: "/privacy-policy/" });

export default function Privacy() {
  const b = business;
  return (
    <LegalPage
      title="Privacy Policy"
      updated={b.legal.lastUpdated}
      sections={[
        { h: "Who we are", p: [`This website is operated for ${b.name}, ${b.address.street}, ${b.address.locality}, ${b.address.city}, ${b.address.region} ${b.address.postalCode}. Contact: ${b.email || `${b.phone.display} (phone/WhatsApp)`}.`] },
        { h: "What we collect", p: ["When you use a form on this site we ask for your name, mobile number, an optional email address, and optional details such as your preferred visit time, training goal or a short message.", "We do not ask for medical or health information through this website. Please don't include it in messages."] },
        { h: "How forms are sent", p: ["Submitting a form opens WhatsApp (or your email app) with your message prefilled. Nothing is sent until you press send in that app. Where the gym's own enquiry system is enabled, your details are sent securely to it instead.", "Messages sent via WhatsApp or email are also subject to those services' own privacy policies."] },
        { h: "How we use it", p: ["We use your details only to respond to your enquiry, arrange a visit, or share membership information you asked for. We do not sell your information."] },
        { h: "Third-party services", p: ["This site embeds Google Maps and links to Google, WhatsApp, Instagram and Facebook. These services may set their own cookies when you interact with them. This site itself does not use analytics or advertising cookies."] },
        { h: "Your choices", p: [`You can ask us to update or delete the details you have shared ${b.email ? `by emailing ${b.email}` : `by messaging us on WhatsApp at ${b.phone.display}`}.`] },
        { h: "Changes", p: ["We may update this policy from time to time. The date at the top shows when it was last changed."] },
      ]}
    />
  );
}
