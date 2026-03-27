import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Walk-In Queue",
  description:
    "Join The Chop Shop walk-in queue from your phone. Skip the wait at our Watsonville barbershop.",
  alternates: { canonical: "/queue" },
  openGraph: {
    title: "Walk-In Queue | The Chop Shop",
    description:
      "Join The Chop Shop walk-in queue from your phone. Skip the wait at our Watsonville barbershop.",
    url: "https://thechopshopwatsonville.com/queue",
  },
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

      <section className="panel panel--note reveal" style={{ textAlign: "center" }}>
        <p>Enter the queue before you arrive and track your place in line.</p>
        <a
          className="button button--primary"
          href={siteContent.links.queueJoin}
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginTop: "var(--space-4)", display: "inline-flex" }}
        >
          Join the Queue
        </a>
      </section>
    </div>
  );
}
