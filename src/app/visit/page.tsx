import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Location, hours, and contact details for The Chop Shop barbershop in Watsonville, CA.",
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Visit | The Chop Shop",
    description:
      "Location, hours, and contact details for The Chop Shop barbershop in Watsonville, CA.",
    url: "https://thechopshopwatsonville.com/visit",
  },
};

export default function VisitPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Visit"
        title="Come through. We're on Main Street."
        intro="Here's where to find us, when we're open, and how to get in touch. Simple as that."
      />

      <section className="panel reveal">
        <div className="grid grid--2">
          <article className="card card--visit">
            <h2>Location</h2>
            <p>{siteContent.location.label}</p>
            <a
              className="button button--ghost inline-cta"
              href={siteContent.links.map}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Maps
            </a>
          </article>

          <article className="card card--visit">
            <h2>Call the Shop</h2>
            <p>{siteContent.location.phoneLabel}</p>
            <a className="button button--ghost inline-cta" href={siteContent.links.phoneHref}>
              Tap to Call
            </a>
          </article>
        </div>
      </section>

      <section className="panel reveal">
        <h2 className="section-title">Shop Hours</h2>
        <ul className="hours-list hours-list--large">
          {siteContent.hours.map((block) => (
            <li key={block.days}>
              <span>{block.days}</span>
              <span>{block.hours}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel reveal">
        <h2 className="section-title">While You Wait</h2>
        <ul className="amenity-list">
          {siteContent.amenities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="panel reveal">
        <div className="visit-image">
          <Image
            src="/shop/storefront.jpeg"
            alt="The Chop Shop storefront on Main Street in Watsonville"
            width={800}
            height={1067}
            sizes="(min-width: 48rem) 60vw, 100vw"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
