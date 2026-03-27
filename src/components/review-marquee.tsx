const reviews = [
  { name: "Armando", text: "Professional all around, always on time, perfectly blended fades and tapers. Highly recommend." },
  { name: "Klirissa", text: "One of the best barbers we have encountered. Respectful, helpful, and exceeded our expectations." },
  { name: "Derek", text: "Always the best in the game." },
  { name: "Jose", text: "Did exactly what I asked for. Cut came out clean." },
  { name: "James", text: "Tried something new and he made it happen exactly how I wanted it." },
];

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div className="review-card">
      <div className="review-card__stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="review-card__star">★</span>
        ))}
      </div>
      <p className="review-card__text">&ldquo;{review.text}&rdquo;</p>
      <p className="review-card__author">&mdash; {review.name}</p>
    </div>
  );
}

export function ReviewMarquee() {
  return (
    <div className="review-marquee">
      <div className="review-marquee__inner">
        {[...reviews, ...reviews].map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}
