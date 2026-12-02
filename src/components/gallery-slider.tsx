"use client";

import Image from "next/image";
import { useRef, useCallback, useEffect, useState, type UIEvent } from "react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";

const slides = [
  { src: "/shop/storefront.jpeg", alt: "The Chop Shop storefront on Main Street" },
  { src: "/shop/interior-1.jpeg", alt: "Barber chairs and hexagon LED ceiling lights" },
  { src: "/shop/interior-2.jpeg", alt: "Interior view with barber chairs and waiting area" },
  { src: "/shop/interior-3.jpeg", alt: "Full length view of the barbershop interior" },
  { src: "/shop/interior-4.jpeg", alt: "Best of Pajaro Valley 2020 award plaque" },
];

export function GallerySlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const requestedIndex = useRef<number | null>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    clearTimeout(scrollTimer.current);

    // Announce the settled slide instead of every slide passed during a swipe.
    scrollTimer.current = setTimeout(() => {
      const left = track.scrollLeft;
      const end = track.scrollWidth - track.clientWidth;
      const offsets = Array.from(track.children, (slide) => (slide as HTMLElement).offsetLeft);
      const requested = requestedIndex.current;
      requestedIndex.current = null;

      if (requested !== null && Math.abs(left - Math.min(offsets[requested], end)) < 1) {
        // More than one slide can be fully visible at the end on desktop.
        setActiveIndex(requested);
      } else if (end > 0 && left >= end - 1) {
        setActiveIndex(offsets.length - 1);
      } else {
        const nearest = offsets.reduce((index, offset, candidate) => (
          Math.abs(offset - left) < Math.abs(offsets[index] - left) ? candidate : index
        ), 0);
        setActiveIndex(nearest);
      }
    }, 150);
  }

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;
    requestedIndex.current = index;
    track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    setActiveIndex(index);
  }, []);

  const next = useCallback(() => {
    scrollTo(activeIndex >= slides.length - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, scrollTo]);

  const prev = useCallback(() => {
    scrollTo(activeIndex <= 0 ? slides.length - 1 : activeIndex - 1);
  }, [activeIndex, scrollTo]);

  return (
    <div
      className="gallery-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Shop photos"
    >
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Photo {activeIndex + 1} of {slides.length}: {slides[activeIndex].alt}
      </p>
      <div className="gallery-slider__track" ref={trackRef} onScroll={handleScroll} tabIndex={-1}>
        {slides.map((img) => (
          <div key={img.src} className="gallery-slider__slide">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 48rem) 45vw, 85vw"
            />
          </div>
        ))}
      </div>
      <button
        className="gallery-slider__btn gallery-slider__btn--prev"
        onClick={prev}
        aria-label="Previous image"
        type="button"
      >
        <PiCaretLeftBold size={20} aria-hidden="true" />
      </button>
      <button
        className="gallery-slider__btn gallery-slider__btn--next"
        onClick={next}
        aria-label="Next image"
        type="button"
      >
        <PiCaretRightBold size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
