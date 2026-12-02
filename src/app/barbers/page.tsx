import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

const barberCount = siteContent.barbers.length;
const description = `Meet the ${barberCount} barbers at The Chop Shop in Watsonville, CA. Skilled in fades, tapers, beard sculpting, and every modern style.`;

export const metadata: Metadata = {
  title: "Our Barbers",
  description,
  alternates: { canonical: "/barbers" },
  openGraph: {
    title: "Our Barbers | The Chop Shop",
    description,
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
        title="Meet the Barbers."
        intro={`${barberCount} barbers, each with their own style. Book select barbers on Booksy or join the walk-in queue for the next open chair.`}
      />

      <section className="panel panel--note">
        <p>
          <strong>Booking tip:</strong> Barbers marked with a Booksy profile
          accept advance appointments on Booksy (some go by their shop handle).
          Don&apos;t see your barber on Booksy?{" "}
          <Link className="card-inline-link" href="/queue">
            Join the walk-in queue
          </Link>{" "}
          or call{" "}
          <a className="card-inline-link" href={siteContent.links.phoneHref}>
            {siteContent.location.phoneLabel}
          </a>
          .
        </p>
      </section>

      <section className="panel reveal">
        <div className="grid grid--barbers">
          {siteContent.barbers.map((barber, i) => (
            <article
              key={barber.name}
              className={`card card--barber-bio reveal reveal-delay-${Math.min(i + 1, 6)}`}
            >
              {barber.photo ? (
                <div className="barber-photo">
                  <Image
                    src={barber.photo}
                    alt={`${barber.name}, barber at The Chop Shop in Watsonville`}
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

                {barber.booksyUrl ? (
                  <a
                    className="barber-booksy-badge barber-booksy-link"
                    href={barber.booksyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book {barber.name} on Booksy
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : barber.booksyName ? (
                  <p className="barber-booksy-badge">
                    Booksy: {barber.booksyName}
                  </p>
                ) : barber.walkInAndShopBookings ? (
                  <p className="barber-walkin-note">Walk-ins &amp; shop bookings</p>
                ) : null}

                {barber.specialties?.length ? (
                  <div className="barber-specialties">
                    {barber.specialties.map((s) => (
                      <span key={s} className="tag">{s}</span>
                    ))}
                  </div>
                ) : null}

                {barber.bio ? <p className="barber-bio">{barber.bio}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
