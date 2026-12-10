"use client";
import { useMemo, useRef, useState } from "react";
import { API_ENDPOINT, business, visitCta } from "@/content/business";
import { mailLink, waLink } from "@/lib/contact";

export type FormKind = "enquiry" | "join" | "visit" | "pt" | "assessment";

const TITLES: Record<FormKind, string> = {
  enquiry: "General enquiry",
  join: "Membership enquiry",
  visit: "Gym visit request",
  pt: "Personal training enquiry",
  assessment: "Fitness assessment request",
};
const SLOTS = ["Early morning", "Morning", "Midday", "Afternoon", "Evening"];
const GOALS = ["Build strength", "Build muscle", "Lose fat", "Improve stamina", "Mobility & flexibility", "General fitness", "Not sure yet"];
const LEVELS = ["New to training", "Some experience", "Train regularly"];

/**
 * Pages has no server, so by default a submission opens WhatsApp with a prefilled
 * message (mailto fallback shown afterwards). When API_ENDPOINT is set it POSTs to
 * the platform's /api/enquiries using its publicEnquirySchema shape instead.
 * No health/medical data is collected.
 */
export default function LeadForm({ kind, id, defaultInterest }: { kind: FormKind; id?: string; defaultInterest?: string }) {
  const started = useRef(Date.now());
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [summary, setSummary] = useState("");
  const [err, setErr] = useState("");
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const interests = [...business.programmes.map((p) => p.name), ...business.memberships.map((m) => `${m.name} membership`)];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const name = g("name");
    const phone = g("phone").replace(/[\s\-()]/g, "");
    if (name.length < 2) return setErr("Please enter your name.");
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(phone)) return setErr("Please enter a valid 10-digit mobile number.");
    if (!f.get("consent")) return setErr("Please agree to be contacted so we can reply.");

    const lines: string[] = [`Hi ${business.shortName}, this is a ${TITLES[kind].toLowerCase()} from your website.`, "", `Name: ${name}`, `Phone: ${phone}`];
    const email = g("email");
    if (email) lines.push(`Email: ${email}`);
    const fields: Array<[string, string]> = [
      ["Interested in", g("interest")],
      ["Membership", g("plan")],
      ["Preferred date", g("date")],
      ["Preferred time", g("slot")],
      ["Goal", g("goal")],
      ["Experience", g("level")],
      ["Message", g("message")],
    ];
    fields.forEach(([k, v]) => v && lines.push(`${k}: ${v}`));
    const text = lines.join("\n");
    setSummary(text);

    if (API_ENDPOINT) {
      setState("sending");
      try {
        const res = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            email: email || undefined,
            message: text.slice(0, 1000),
            interestedIn: (g("interest") || g("plan") || TITLES[kind]).slice(0, 80),
            source: "WEBSITE",
            website: g("website"),
            formStartedAt: started.current,
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setState("done");
        return;
      } catch {
        setState("error");
        return;
      }
    }
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setState("done");
  }

  if (state === "done" || state === "error") {
    return (
      <div id={id} className="border border-white/10 bg-coal p-5 sm:p-8 md:p-10" role="status" aria-live="polite">
        <p className="eyebrow">{state === "done" ? "Almost there" : "Let's try another way"}</p>
        <h3 className="display mt-4 text-[clamp(2rem,8vw,2.25rem)]">{state === "done" ? (API_ENDPOINT ? "Thank you." : "Send it on WhatsApp.") : "Send it directly."}</h3>
        <p className="mt-4 max-w-lg text-mute">
          {API_ENDPOINT && state === "done"
            ? "Your details have reached our team. We'll get back to you shortly."
            : "We've prepared your message. If WhatsApp didn't open, use one of the options below and our team will reply as soon as possible."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn-primary" href={waLink(summary)} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          {business.email && <a className="btn-ghost" href={mailLink(`${TITLES[kind]} — website`, summary)}>Send by Email</a>}
        </div>
        <button type="button" onClick={() => setState("idle")} className="link-u mt-6 inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.16em] text-mute">Edit details</button>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="relative scroll-mt-28 border border-white/10 bg-coal p-5 sm:p-8 md:p-10" aria-describedby={`${kind}-note`}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 [&>*]:min-w-0">
        <div>
          <label className="label" htmlFor={`${kind}-name`}>Full name *</label>
          <input id={`${kind}-name`} name="name" autoComplete="name" required className="field" placeholder="Your name" />
        </div>
        <div>
          <label className="label" htmlFor={`${kind}-phone`}>Mobile number *</label>
          <input id={`${kind}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" placeholder="10-digit mobile" />
        </div>
        <div className={kind === "enquiry" || kind === "join" ? "" : "sm:col-span-2"}>
          <label className="label" htmlFor={`${kind}-email`}>Email (optional)</label>
          <input id={`${kind}-email`} name="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" />
        </div>

        {kind === "enquiry" && (
          <div>
            <label className="label" htmlFor={`${kind}-interest`}>Interested in</label>
            <select id={`${kind}-interest`} name="interest" defaultValue={defaultInterest ?? ""} className="field [&>option]:bg-coal">
              <option value="">Select an option</option>
              {interests.map((i) => <option key={i}>{i}</option>)}
            </select>
          </div>
        )}
        {kind === "join" && (
          <div>
            <label className="label" htmlFor={`${kind}-plan`}>Membership</label>
            <select id={`${kind}-plan`} name="plan" defaultValue={defaultInterest ?? ""} className="field [&>option]:bg-coal">
              <option value="">Not sure yet</option>
              {business.memberships.map((m) => <option key={m.name}>{m.name}</option>)}
            </select>
          </div>
        )}
        {(kind === "visit" || kind === "assessment") && (
          <>
            <div>
              <label className="label" htmlFor={`${kind}-date`}>Preferred date</label>
              <input id={`${kind}-date`} name="date" type="date" min={today} className="field [color-scheme:dark]" />
            </div>
            <div>
              <label className="label" htmlFor={`${kind}-slot`}>Preferred time</label>
              <select id={`${kind}-slot`} name="slot" className="field [&>option]:bg-coal">
                <option value="">Any time</option>
                {SLOTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </>
        )}
        {(kind === "visit" || kind === "pt" || kind === "assessment") && (
          <div>
            <label className="label" htmlFor={`${kind}-goal`}>Main goal</label>
            <select id={`${kind}-goal`} name="goal" className="field [&>option]:bg-coal">
              <option value="">Select a goal</option>
              {GOALS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}
        {(kind === "pt" || kind === "assessment") && (
          <div>
            <label className="label" htmlFor={`${kind}-level`}>Training experience</label>
            <select id={`${kind}-level`} name="level" className="field [&>option]:bg-coal">
              <option value="">Select</option>
              {LEVELS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}
        {kind === "pt" && (
          <div>
            <label className="label" htmlFor={`${kind}-slot`}>Preferred time</label>
            <select id={`${kind}-slot`} name="slot" className="field [&>option]:bg-coal">
              <option value="">Any time</option>
              {SLOTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}
        <div className="sm:col-span-2">
          <label className="label" htmlFor={`${kind}-message`}>Message (optional)</label>
          <textarea id={`${kind}-message`} name="message" rows={3} maxLength={600} className="field resize-none" placeholder="Anything you'd like us to know" />
        </div>
      </div>

      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="mt-8 flex cursor-pointer items-start gap-3 py-1 text-sm text-mute">
        <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-ember" />
        <span>I agree to {business.name} contacting me about this enquiry by phone, WhatsApp or email.</span>
      </label>
      <p id={`${kind}-note`} className="mt-3 text-xs text-mute/80">
        Please don&apos;t share medical or health details here — our team will discuss anything relevant in person.
      </p>
      {err && <p role="alert" className="mt-4 text-sm text-ember">{err}</p>}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : kind === "visit" ? visitCta : kind === "join" ? "Request Membership Details" : "Send Enquiry"}
        </button>
        {!API_ENDPOINT && <span className="text-xs text-mute">Opens WhatsApp with your message ready to send.</span>}
      </div>
    </form>
  );
}
