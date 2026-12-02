import { siteContent } from "@/content/site";

type BooksyButtonProps = {
  label?: string;
  className?: string;
};

export function BooksyButton({
  label = "Book Appointment",
  className = "",
}: BooksyButtonProps) {
  const accessibleName = label.toLowerCase().includes("booksy")
    ? `${label} — book an appointment (opens in new tab)`
    : `${label} on Booksy (opens in new tab)`;

  return (
    <a
      className={`button button--primary ${className}`.trim()}
      href={siteContent.links.booksyBusiness}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleName}
    >
      {label}
    </a>
  );
}
