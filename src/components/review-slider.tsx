"use client";

import { useRef, useEffect, useCallback } from "react";

const reviews = [
  { name: "Armando", text: "Professional all around, always on time, perfectly blended fades and tapers. Highly recommend." },
  { name: "Klirissa", text: "One of the best barbers we have encountered. Respectful, helpful, and exceeded our expectations." },
  { name: "Derek", text: "Always the best in the game." },
  { name: "Jose", text: "Did exactly what I asked for. Cut came out clean." },
  { name: "James", text: "Tried something new and he made it happen exactly how I wanted it." },
];

export function ReviewSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    indexRef.current = index;
  }, []);

  const next = useCallback(() => {
    const i = indexRef.current >= reviews.length - 1 ? 0 : indexRef.current + 1;
    scrollTo(i);
  }, [scrollTo]);

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="review-slider">
      <div className="review-slider__track" ref={trackRef}>
        {reviews.map((review) => (
          <article key={review.name} className="card card--review review-slider__slide">
            <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p>&ldquo;{review.text}&rdquo;</p>
            <p className="review-author">&mdash; {review.name}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
