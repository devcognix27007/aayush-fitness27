import { business } from "@/content/business";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";

export const metadata = pageMeta({ title: "Gallery", description: `Inside ${business.name} — training floor, equipment and programmes.`, path: "/gallery/" });

export default function GalleryPage() {
  const rep = business.gallery.some((g) => g.representative);
  return (
    <>
      <PageHero eyebrow="Gallery" title="Inside the gym." intro={rep ? "Images marked “Representative image” illustrate the training style and will be replaced with photos of the gym." : undefined} />
      <section className="wrap pb-24 md:pb-32"><Gallery images={business.gallery} /></section>
    </>
  );
}
