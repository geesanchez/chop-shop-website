import { BooksyButton } from "@/components/booksy-button";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  showBooksy?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  intro,
  showBooksy = true,
}: PageHeroProps) {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero__lead">{intro}</p>
        {showBooksy ? (
          <div className="hero__actions">
            <BooksyButton />
          </div>
        ) : null}
      </div>
    </section>
  );
}
