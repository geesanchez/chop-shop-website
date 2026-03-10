import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of The Chop Shop barbershop in Watsonville, CA — the space, the stations, and the work.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | The Chop Shop",
    description:
      "Photos of The Chop Shop barbershop in Watsonville, CA — the space, the stations, and the work.",
    url: "https://thechopshopwatsonville.com/gallery",
  },
};

const shopImages = [
  {
    src: "/shop/storefront.jpeg",
    alt: "The Chop Shop storefront on Main Street",
    caption: "Our spot on Main Street, Watsonville",
  },
  {
    src: "/shop/interior-1.jpeg",
    alt: "Barber chairs and hexagon LED ceiling lights",
    caption: "Stations all dialed in",
  },
  {
    src: "/shop/interior-2.jpeg",
    alt: "Interior view of the shop with barber chairs and waiting area",
    caption: "Clean setup, no clutter",
  },
  {
    src: "/shop/interior-3.jpeg",
    alt: "Full length view of the barbershop interior",
    caption: "Room to work, room to wait",
  },
  {
    src: "/shop/interior-4.jpeg",
    alt: "Best of Pajaro Valley 2020 award plaque",
    caption: "Best Barbershop — Pajaro Valley 2020",
  },
];

export default function GalleryPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Gallery"
        title="See the shop for yourself."
        intro="The chairs, the setup, the space — here's what you're walking into."
      />

      <section className="panel reveal">
        <div className="gallery-grid">
          {shopImages.map((img) => (
            <article key={img.src} className="gallery-card">
              <div className="gallery-card__media">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 72rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                />
              </div>
              <div className="gallery-card__body">
                <p>{img.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
