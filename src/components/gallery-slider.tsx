"use client";

import Image from "next/image";
import { useRef, useEffect, useCallback } from "react";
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
    const i = indexRef.current >= slides.length - 1 ? 0 : indexRef.current + 1;
    scrollTo(i);
  }, [scrollTo]);

  const prev = useCallback(() => {
    const i = indexRef.current <= 0 ? slides.length - 1 : indexRef.current - 1;
    scrollTo(i);
  }, [scrollTo]);

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="gallery-slider">
      <div className="gallery-slider__track" ref={trackRef}>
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
        <PiCaretLeftBold size={20} />
      </button>
      <button
        className="gallery-slider__btn gallery-slider__btn--next"
        onClick={next}
        aria-label="Next image"
        type="button"
      >
        <PiCaretRightBold size={20} />
      </button>
    </div>
  );
}
