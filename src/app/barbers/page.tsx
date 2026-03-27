import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Barbers",
  description:
    "Meet the 14 barbers at The Chop Shop in Watsonville, CA. Skilled in fades, tapers, beard sculpting, and every modern style.",
  alternates: { canonical: "/barbers" },
  openGraph: {
    title: "Our Barbers | The Chop Shop",
    description:
      "Meet the 14 barbers at The Chop Shop in Watsonville, CA. Skilled in fades, tapers, beard sculpting, and every modern style.",
    url: "https://thechopshopwatsonville.com/barbers",
  },
};

function initialsFromName(name: string) {
  return name
    .replace(/[""'"]/g, "")
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function BarbersPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="The Crew"
        title="Fourteen barbers. One standard."
        intro="Everyone here has their own style, but we all hold the same standard. Pick your barber or try someone new."
      />

      <section className="panel reveal">
        <div className="grid grid--barbers">
          {siteContent.barbers.map((barber, i) => (
            <article
              key={barber.name}
              className={`card card--barber-bio reveal reveal-delay-${i + 1}`}
            >
              {barber.photo ? (
                <div className="barber-photo">
                  <Image
                    src={barber.photo}
                    alt={barber.name}
                    width={280}
                    height={280}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ) : (
                <div className="barber-avatar-lg" aria-hidden="true">
                  {initialsFromName(barber.name)}
                </div>
              )}

              <div className="barber-info">
                <h2>{barber.name}</h2>
                <p className="barber-title">{barber.title}</p>

                <div className="barber-specialties">
                  {barber.specialties.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>

                <p className="barber-bio">{barber.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
