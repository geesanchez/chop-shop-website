import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "This page does not exist. Head back to The Chop Shop homepage or book an appointment.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">404</p>
        <h1>Wrong turn. This page doesn&apos;t exist.</h1>
        <p className="hero__lead">
          Head back to the homepage, join the walk-in queue, or go straight to booking.
        </p>
        <div className="hero__actions">
          <Link className="button button--ghost" href="/">
            Back Home
          </Link>
          <Link className="button button--ghost" href="/queue">
            Walk-In Queue
          </Link>
          <Link className="button button--primary" href="/book">
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}
