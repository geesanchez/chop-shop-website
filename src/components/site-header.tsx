import Link from "next/link";
import Image from "next/image";
import { BooksyButton } from "@/components/booksy-button";
import { MobileNav } from "@/components/mobile-nav";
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
          <ul className="site-nav">
            {siteContent.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <BooksyButton className="top-cta desktop-only" label="Booksy" />

        <MobileNav />
      </div>
    </header>
  );
}
