import { siteContent } from "@/content/site";

type BooksyButtonProps = {
  label?: string;
  className?: string;
};

export function BooksyButton({
  label = "Book Appointment",
  className = "",
}: BooksyButtonProps) {
  return (
    <a
      className={`button button--primary ${className}`.trim()}
      href={siteContent.links.booksyBusiness}
      rel="noopener noreferrer"
      aria-label="Book an appointment on Booksy"
    >
      <span>{label}</span>
    </a>
  );
}
