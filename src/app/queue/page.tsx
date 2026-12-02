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
        intro="Check live queue space, verify your phone by SMS, and track your estimated wait before you leave home."
        showBooksy={false}
      />

      <section className="panel panel--note" style={{ textAlign: "center" }}>
        <h2>What to expect</h2>
        <ol className="queue-steps">
          <li>Enter your name and US mobile number for a quick 6-digit SMS verification code.</li>
          <li>Pick your service to lock in your place and track live wait time on your phone.</li>
          <li>Head over and let staff know you&apos;re here within 30 minutes (we&apos;ll also text you when your chair is ready).</li>
        </ol>
        <a
          className="button button--primary"
          href={siteContent.links.queueJoin}
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginTop: "var(--space-6)", display: "inline-flex" }}
        >
          Join the Queue
        </a>
        <p className="service-note" style={{ marginInline: "auto" }}>
          Wait times are live estimates and may vary. Queue opens during shop
          hours (Tue–Fri 10 AM – 6 PM, Sat 10 AM – 3 PM).
        </p>
      </section>
    </div>
  );
}
