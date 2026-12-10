import { business, visitCta } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import { mailLink, telLink, waLink } from "@/lib/contact";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import MapBlock from "@/components/MapBlock";
import { IconWhatsApp } from "@/components/Icons";

export const metadata = pageMeta({ title: "Contact", description: `Contact ${business.name}, ${business.address.locality}, ${business.seo.city}. Call, WhatsApp or send an enquiry.`, path: "/contact/" });

export default function Contact() {
  const b = business;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." intro="Call, WhatsApp or send a message — the team will get back to you." />
      <section className="wrap pb-16">
        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          <a href={telLink()} className="group bg-ink p-8 hover:bg-coal"><p className="eyebrow">Call</p><p className="mt-4 font-display text-3xl uppercase group-hover:text-ember">{b.phone.display}</p></a>
          <a href={waLink(`Hi ${b.shortName}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="group bg-ink p-8 hover:bg-coal"><p className="eyebrow">WhatsApp</p><p className="mt-4 flex items-center gap-3 font-display text-3xl uppercase group-hover:text-ember"><IconWhatsApp className="h-6 w-6" /> Message us</p></a>
          {b.email ? (
            <a href={mailLink()} className="group bg-ink p-8 hover:bg-coal"><p className="eyebrow">Email</p><p className="mt-4 break-all text-lg group-hover:text-ember">{b.email}</p></a>
          ) : (
            <div className="bg-ink p-8"><p className="eyebrow">Email</p><p className="mt-4 text-lg text-mute">To be confirmed</p></div>
          )}
        </div>
      </section>
      <section className="wrap grid gap-14 py-12 md:grid-cols-2 md:py-20">
        <div id="visit" className="scroll-mt-28">
          <p className="eyebrow">Visit</p>
          <h2 className="display mt-5 text-5xl">{visitCta}</h2>
          <p className="mt-4 text-mute">Pick a day and time that suits you and we&apos;ll confirm by WhatsApp or phone.</p>
          <div className="mt-8"><LeadForm kind="visit" /></div>
        </div>
        <div id="join" className="scroll-mt-28">
          <p className="eyebrow">Join</p>
          <h2 className="display mt-5 text-5xl">{b.copy.ctaJoin}</h2>
          <p className="mt-4 text-mute">Tell us which membership interests you and we&apos;ll share current options.</p>
          <div className="mt-8"><LeadForm kind="join" /></div>
        </div>
      </section>
      <section className="wrap py-12 md:py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5"><p className="eyebrow">General enquiry</p><h2 className="display mt-5 text-5xl">Ask us anything.</h2></div>
          <div className="md:col-span-7"><LeadForm kind="enquiry" id="enquiry" /></div>
        </div>
      </section>
      <section className="wrap pb-24 pt-8 md:pb-32"><MapBlock /></section>
    </>
  );
}
