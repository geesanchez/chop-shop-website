const reviews = [
  { name: "Armando", text: "Professional all around, always on time, perfectly blended fades and tapers. Highly recommend." },
  { name: "Klirissa", text: "One of the best barbers we have encountered. Respectful, helpful, and exceeded our expectations." },
  { name: "Derek", text: "Always the best in the game." },
  { name: "Jose", text: "Did exactly what I asked for. Cut came out clean." },
  { name: "James", text: "Tried something new and he made it happen exactly how I wanted it." },
];

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <article className="review-card">
      <div className="review-stars" aria-hidden="true">★★★★★</div>
      <p>&ldquo;{review.text}&rdquo;</p>
      <p className="review-author">&mdash; {review.name}</p>
    </article>
  );
}

export function ReviewSlider() {
  const doubled = [...reviews, ...reviews];

  return (
    <div className="review-marquee">
      <div className="review-marquee__track">
        {doubled.map((review, i) => (
          <ReviewCard key={`${review.name}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
}
