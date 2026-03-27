import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BooksyButton } from "@/components/booksy-button";
import { siteContent } from "@/content/site";
import { PiCheckBold } from "react-icons/pi";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore haircut, fade, beard, and grooming services at The Chop Shop in Watsonville, CA.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | The Chop Shop",
    description:
      "Explore haircut, fade, beard, and grooming services at The Chop Shop in Watsonville, CA.",
    url: "https://thechopshopwatsonville.com/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Services"
        title="What we do."
        intro="Haircuts, fades, beard work, kids cuts — nothing we haven't done a thousand times. Here's the full menu."
      />

      <section className="panel reveal">
        <h2 className="sr-only">Our Services</h2>
        <div className="service-list">
          {siteContent.services.map((service, i) => (
            <article
              key={service.name}
              className={`service-row reveal reveal-delay-${i + 1}`}
            >
              <span className="service-row__check" aria-hidden="true">
                <PiCheckBold size={18} />
              </span>
              <h3 className="service-row__name">{service.name}</h3>
              <span className="service-row__price">{service.price}</span>
            </article>
          ))}
        </div>
        <p className="service-note">* Prices may vary by barber. Check Booksy for exact pricing.</p>
      </section>

      <section className="panel panel--note reveal">
        <p>
          Book on Booksy to see what&apos;s open and lock in your time.
        </p>
        <BooksyButton className="service-cta" />
      </section>
    </div>
  );
}
