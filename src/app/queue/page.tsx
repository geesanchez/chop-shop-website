import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Walk-In Queue",
  description: "Join The Chop Shop walk-in queue from your phone. Skip the wait at our Watsonville barbershop.",
  alternates: { canonical: "/queue" },
};

export default function QueuePage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Walk-In Queue"
        title="Skip the guesswork. Join the line from your phone."
        intro="No need to wait around wondering. Hop on the queue before you even leave the house and we'll have your spot."
        showBooksy={false}
      />

      <section className="panel reveal">
        <div className="grid grid--2">
          <article className="card card--tall">
            <h2>Customer Remote Join</h2>
            <p>
              Customers can enter the queue before arriving and track their place
              in line.
            </p>
            <a
              className="button button--primary inline-cta"
              href={siteContent.links.queueJoin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Remote Join
            </a>
          </article>

          <article className="card card--tall">
            <h2>Queue Landing</h2>
            <p>
              Access the queue app home for kiosk, staff, display, and remote join
              links.
            </p>
            <a
              className="button button--ghost inline-cta"
              href={siteContent.links.queueLanding}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Queue Home
            </a>
          </article>
        </div>
      </section>

      <section className="panel panel--note reveal">
        <h2 className="section-title">Staff Utility Links</h2>
        <div className="pill-list-wrap" role="list" aria-label="Queue utility links">
          <a
            role="listitem"
            className="pill-link"
            href={siteContent.links.queueKiosk}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kiosk
          </a>
          <a
            role="listitem"
            className="pill-link"
            href={siteContent.links.queueStaff}
            target="_blank"
            rel="noopener noreferrer"
          >
            Staff
          </a>
          <a
            role="listitem"
            className="pill-link"
            href={siteContent.links.queueDisplay}
            target="_blank"
            rel="noopener noreferrer"
          >
            Display
          </a>
        </div>
      </section>
    </div>
  );
}
