import Link from "next/link";
import Image from "next/image";
import { BooksyButton } from "@/components/booksy-button";
import { MobileNav } from "@/components/mobile-nav";
import { NavLinks } from "@/components/nav-links";
import { siteContent } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="content-wrap site-header__inner">
        <Link className="brand" href="/" aria-label={`${siteContent.businessName} home`}>
          <span className="brand__logo-wrap" aria-hidden="true">
            <Image
              className="brand__logo"
              src="/chopshop-logo.jpeg"
              alt=""
              width={56}
              height={56}
              sizes="48px"
              priority
            />
          </span>
          <span className="brand__meta">
            <strong>{siteContent.businessName}</strong>
            <small>{siteContent.location.city}</small>
          </span>
        </Link>

        <nav aria-label="Primary" className="site-nav-wrap desktop-only">
          <NavLinks />
        </nav>

        <BooksyButton className="top-cta desktop-only" label="Booksy" />

        <MobileNav />
      </div>
    </header>
  );
}
