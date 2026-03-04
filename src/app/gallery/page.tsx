import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Style gallery for The Chop Shop cuts, fades, and grooming finishes.",
};

export default function GalleryPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Gallery"
        title="See the work for yourself."
        intro="Fades, lineups, beard shapes, kids cuts — here's a taste of what comes out of the chair."
      />

      <section className="panel reveal">
        <div className="gallery-grid">
          {siteContent.galleryPlan.map((item) => (
            <article key={item.title} className="gallery-card">
              <div className="gallery-card__media" aria-hidden="true" />
              <div className="gallery-card__body">
                <p className="gallery-card__style">{item.style}</p>
                <h2>{item.title}</h2>
                <p>{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
