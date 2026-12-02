import Link from "next/link";
import { PiInstagramLogoBold } from "react-icons/pi";
import { BooksyButton } from "@/components/booksy-button";
import { siteContent } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-wrap site-footer__grid">
        <section aria-label="Contact information">
          <h2>{siteContent.businessName}</h2>
          <p>{siteContent.tagline}</p>
          <p>
            <a
              href={siteContent.links.map}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteContent.location.label}
            </a>
          </p>
          <p>
            <a href={siteContent.links.phoneHref}>{siteContent.location.phoneLabel}</a>
          </p>
          <p className="footer-social">
            <a
              href={siteContent.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PiInstagramLogoBold size={22} aria-hidden="true" />
              <span>@the_chopshop_barbershop_</span>
              <span className="sr-only"> on Instagram (opens in new tab)</span>
            </a>
          </p>
        </section>

        <section aria-label="Business hours">
          <h2>Hours</h2>
          <ul className="hours-list">
            {siteContent.hours.map((block) => (
              <li key={block.days}>
                <span>{block.days}</span>
                <span>{block.hours}</span>
              </li>
            ))}
          </ul>
          <nav aria-label="Footer navigation" className="footer-links-row">
            <Link href="/services">Services &amp; Pricing</Link>
            <Link href="/barbers">Barbers</Link>
            <Link href="/visit">Contact</Link>
            <a
              href={siteContent.links.queuePrivacy}
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy
            </a>
            <a
              href={siteContent.links.queueTerms}
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms
            </a>
          </nav>
        </section>

        <section aria-label="Quick actions">
          <h2>Quick Actions</h2>
          <div className="footer-actions">
            <BooksyButton />
            <Link className="button button--ghost" href="/queue">
              Walk-In Queue
            </Link>
          </div>
        </section>
      </div>
    </footer>
  );
}
