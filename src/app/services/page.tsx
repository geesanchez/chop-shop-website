import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";
import {
  PiScissorsBold,
  PiWaveSineBold,
  PiKnifeBold,
  PiStarBold,
  PiSparkle,
  PiCrownBold,
} from "react-icons/pi";
import type { IconType } from "react-icons";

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

const serviceIcons: Record<string, IconType> = {
  "Precision Haircut": PiScissorsBold,
  "Skin Fade & Blend": PiWaveSineBold,
  "Beard Sculpt": PiKnifeBold,
  "Kids & Teen Cuts": PiStarBold,
  "Line-Up Refresh": PiSparkle,
  "Occasion Styling": PiCrownBold,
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
        <div className="grid grid--2">
          {siteContent.services.map((service, i) => {
            const Icon = serviceIcons[service.name] || PiScissorsBold;
            return (
              <article
                key={service.name}
                className={`card card--service reveal reveal-delay-${i + 1}`}
              >
                <span className="service-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <p className="muted">{service.details}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="panel panel--note reveal">
        <p>
          Pricing depends on the cut and how much work goes into it. Book on
          Booksy to see what&apos;s open and lock in your time.
        </p>
      </section>
    </div>
  );
}
