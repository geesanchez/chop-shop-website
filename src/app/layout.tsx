import type { Metadata } from "next";
import { Bebas_Neue, Albert_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Analytics } from "@vercel/analytics/next";
import { siteContent, structuredData } from "@/content/site";
import "./globals.css";

const displayFont = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const bodyFont = Albert_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thechopshopwatsonville.com"),
  title: {
    default: `${siteContent.businessName} | Watsonville, CA`,
    template: `%s | ${siteContent.businessName}`,
  },
  description: siteContent.intro,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteContent.businessName} | Watsonville, CA`,
    description: siteContent.heroStatement,
    type: "website",
    locale: "en_US",
    url: "https://thechopshopwatsonville.com",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteContent.businessName} | Watsonville, CA`,
    description: siteContent.heroStatement,
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="site-shell">
          <SiteHeader />
          <main id="main-content" className="content-wrap page-content">
            {children}
          </main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
