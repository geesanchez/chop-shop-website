"use client";

import { useState } from "react";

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
      <div className="review-card__stars" role="img" aria-label="5 out of 5 stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="review-card__star" aria-hidden="true">
            ★
          </span>
        ))}
      </div>
      <p className="review-card__text">&ldquo;{review.text}&rdquo;</p>
      <p className="review-card__author">&mdash; {review.name}</p>
    </article>
  );
}

export function ReviewMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="review-marquee-wrap">
      <div className="review-marquee__controls">
        <button
          type="button"
          className="review-marquee__toggle"
          aria-controls="review-marquee"
          onClick={() => setPaused((prev) => !prev)}
        >
          {paused ? "Resume reviews" : "Pause reviews"}
        </button>
      </div>
      <div id="review-marquee" className="review-marquee">
        <div
          className={`review-marquee__inner ${paused ? "review-marquee__inner--paused" : ""}`}
        >
          <div className="review-marquee__group">
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
          <div className="review-marquee__group" aria-hidden="true">
            {reviews.map((review) => (
              <ReviewCard key={`dup-${review.name}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
