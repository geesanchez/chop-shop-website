import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BooksyButton } from "@/components/booksy-button";
import { siteContent } from "@/content/site";
import { PiCalendarCheckBold, PiFootprintsBold, PiScissorsBold } from "react-icons/pi";
import { GallerySlider } from "@/components/gallery-slider";

export const metadata: Metadata = {
  title: "Barbershop in Watsonville, CA",
  description:
    "The Chop Shop is a barbershop on Main Street in Watsonville, CA. Haircuts, fades, lineups, and beard work. Book on Booksy or walk in.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Chop Shop | Barbershop in Watsonville, CA",
    description:
      "Haircuts, fades, lineups, and beard work on Main Street in Watsonville. Book on Booksy or walk in.",
    url: "https://thechopshopwatsonville.com",
  },
};

const valueIcons = [
  <PiCalendarCheckBold key="cal" size={28} />,
  <PiFootprintsBold key="walk" size={28} />,
  <PiScissorsBold key="cut" size={28} />,
];

export default function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero reveal">
        <div className="hero__content">
          <p className="hero__eyebrow">Watsonville, California</p>
          <h1>{siteContent.heroStatement}</h1>
          <p className="hero__lead">{siteContent.intro}</p>
          <div className="hero__actions">
            <BooksyButton />
            <Link className="button button--ghost" href="/queue">
              Join Walk-In Queue
            </Link>
          </div>
        </div>
        <div className="hero__image">
          <Image
            src="/shop/storefront.jpeg"
            alt="The Chop Shop storefront on Main Street in Watsonville"
            width={600}
            height={800}
            sizes="(min-width: 48rem) 280px, 100vw"
            priority
          />
        </div>
      </section>

      <section className="panel reveal">
        <div className="panel__head">
          <h2>Folks keep coming back for a reason</h2>
          <p>
            Good cuts, no runaround. Booking is easy and the wait is never a
            mystery.
          </p>
        </div>
        <div className="grid grid--3">
          {siteContent.valuePoints.map((point, i) => (
            <article
              key={point}
              className={`card reveal reveal-delay-${i + 1}`}
            >
              <span className="value-icon" aria-hidden="true">
                {valueIcons[i]}
              </span>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel reveal">
        <div className="panel__head">
          <h2>See the space</h2>
          <p>
            Our spot on Main Street — clean, comfortable, dialed in.
          </p>
        </div>
        <GallerySlider />
        <div className="panel__foot">
          <Link className="button button--ghost" href="/gallery">
            View Full Gallery
          </Link>
        </div>
      </section>

      <section className="panel reveal">
        <div className="panel__head">
          <h2>What people are saying</h2>
        </div>
        <div className="grid grid--3">
          {[
            { name: "Armando", text: "Professional all around, always on time, perfectly blended fades and tapers. Highly recommend." },
            { name: "Klirissa", text: "One of the best barbers we have encountered. Respectful, helpful, and exceeded our expectations." },
            { name: "Derek", text: "Always the best in the game." },
            { name: "Jose", text: "Did exactly what I asked for. Cut came out clean." },
            { name: "James", text: "Tried something new and he made it happen exactly how I wanted it." },
          ].map((review, i) => (
            <article key={review.name} className={`card card--review reveal reveal-delay-${i + 1}`}>
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p>&ldquo;{review.text}&rdquo;</p>
              <p className="review-author">— {review.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel panel--dark reveal">
        <div className="panel__head">
          <h2>How it works</h2>
          <p>
            Book ahead on Booksy or walk in and jump on the queue — your
            call.
          </p>
        </div>
        <div className="grid grid--2">
          <article className="card card--tall">
            <h3>Appointments</h3>
            <p>
              Hit the Booksy button, pick your barber, choose a time. Done in
              under a minute.
            </p>
            <BooksyButton className="inline-cta" />
          </article>
          <article className="card card--tall">
            <h3>Walk-Ins</h3>
            <p>
              No appointment? No problem. Jump on the queue from your phone
              and we&apos;ll hold your spot.
            </p>
            <Link className="button button--ghost inline-cta" href="/queue">
              Queue Details
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
