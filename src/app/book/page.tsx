import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book a haircut appointment at The Chop Shop in Watsonville, CA via Booksy. Pick your barber and time.",
  alternates: { canonical: "/book" },
  robots: { index: false, follow: true },
};

export default function BookRedirectPage() {
  redirect(siteContent.links.booksyBusiness);
}
