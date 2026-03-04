import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Barbers",
  description: "Meet the barber team at The Chop Shop in Watsonville, CA.",
};

function initialsFromName(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function BarbersPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="The Crew"
        title="Six barbers. Six different hands. Same clean results."
        intro="Everyone here has their own style, but we all hold the same standard. Pick your barber or try someone new."
      />

      <section className="panel reveal">
        <div className="grid grid--3">
          {siteContent.barbers.map((barber, i) => (
            <article
              key={barber.name}
              className={`card card--barber reveal reveal-delay-${i + 1}`}
            >              <span className="avatar" aria-hidden="true">
                {initialsFromName(barber.name)}
              </span>
              <h2>{barber.name}</h2>
              <p className="muted strong">{barber.title}</p>
              <p>{barber.bio}</p>
              <ul className="pill-list" aria-label={`${barber.name} specialties`}>
                {barber.specialties.map((specialty) => (
                  <li key={specialty}>{specialty}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
