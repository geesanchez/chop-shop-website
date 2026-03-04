import { redirect } from "next/navigation";
import { siteContent } from "@/content/site";

export default function BookRedirectPage() {
  redirect(siteContent.links.booksyBusiness);
}
