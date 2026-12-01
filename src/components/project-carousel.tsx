"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";

type ProjectCarouselProps = {
  heading: ReactNode;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
};

export function ProjectCarousel({ heading, previousLabel, nextLabel, children }: ProjectCarouselProps) {
  const viewportId = useId();
  const [viewportRef, carousel] = useEmblaCarousel({
    align: "start",
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [navigation, setNavigation] = useState({ previous: false, next: false });

  useEffect(() => {
    if (!carousel) return;

    const updateNavigation = () => {
      setNavigation({
        previous: carousel.canScrollPrev(),
        next: carousel.canScrollNext(),
      });
    };

    updateNavigation();
    carousel.on("select", updateNavigation).on("reInit", updateNavigation);

    return () => {
      carousel.off("select", updateNavigation).off("reInit", updateNavigation);
    };
  }, [carousel]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        {heading}
        {(navigation.previous || navigation.next) && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={previousLabel}
              aria-controls={viewportId}
              className="icon-action size-11 disabled:pointer-events-none disabled:opacity-40"
              disabled={!navigation.previous}
              onClick={() => carousel?.scrollPrev()}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={nextLabel}
              aria-controls={viewportId}
              className="icon-action size-11 disabled:pointer-events-none disabled:opacity-40"
              disabled={!navigation.next}
              onClick={() => carousel?.scrollNext()}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <div id={viewportId} ref={viewportRef} className="mt-5 overflow-hidden">
        <div className="flex touch-pan-y touch-pinch-zoom gap-7 xl:gap-8">
          {children}
        </div>
      </div>
    </>
  );
}
