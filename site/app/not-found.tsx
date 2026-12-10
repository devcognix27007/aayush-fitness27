import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="display mt-5 text-[clamp(2.5rem,12vw,8rem)]">Wrong rep.</h1>
      <p className="mt-4 text-mute">That page doesn&apos;t exist. Let&apos;s get you back on the floor.</p>
      <Link href="/" className="btn-primary mt-8">Back to Home</Link>
    </section>
  );
}
