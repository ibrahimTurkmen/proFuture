"use client";

import React, { useCallback, useEffect, useState, forwardRef, useImperativeHandle } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { MagazineCard } from "./MagazineCard";

export interface MagazineCarouselProps {
  magazines: Array<{
    id: number;
    title: string;
    coverImage: string;
    volume: number;
    issue: number;
    date: string;
    category: string;
    isNew: boolean;
    isLatestIssue: boolean;
  }>;
  onView?: (id: number) => void;
  onDownload?: (id: number) => void;
  onNavigate?: (id: number) => void;
}

export interface MagazineCarouselRef {
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: () => boolean;
  canScrollNext: () => boolean;
}

export const MagazineCarousel = forwardRef<MagazineCarouselRef, MagazineCarouselProps>(
  function MagazineCarousel({ magazines, onView, onDownload, onNavigate }, ref) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
      align: "start",
      loop: false,
      skipSnaps: false,
      dragFree: false,
    });

    const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
    const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollPrev = useCallback(() => {
      if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
      if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const canScrollPrev = useCallback(() => {
      return prevBtnEnabled;
    }, [prevBtnEnabled]);

    const canScrollNext = useCallback(() => {
      return nextBtnEnabled;
    }, [nextBtnEnabled]);

    useImperativeHandle(
      ref,
      () => ({
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }),
      [scrollPrev, scrollNext, canScrollPrev, canScrollNext]
    );

    const onSelect = useCallback(() => {
      if (!emblaApi) return;
      setPrevBtnEnabled(emblaApi.canScrollPrev());
      setNextBtnEnabled(emblaApi.canScrollNext());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
      if (!emblaApi) return;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      onSelect();

      emblaApi.on("select", onSelect);
      emblaApi.on("reInit", onSelect);

      return () => {
        emblaApi.off("select", onSelect);
        emblaApi.off("reInit", onSelect);
      };
    }, [emblaApi, onSelect]);

    return (
      <div className="relative">
        {/* Carousel Container */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-3 md:gap-5">
            {magazines.map((magazine) => (
              <div
                key={magazine.id}
                className="flex-shrink-0 w-[280px] sm:w-[340px] md:w-[380px] lg:w-[465px]"
              >
                <MagazineCard
                  title={magazine.title}
                  coverImage={magazine.coverImage}
                  volume={magazine.volume}
                  issue={magazine.issue}
                  date={magazine.date}
                  category={magazine.category}
                  isNew={magazine.isNew}
                  isLatestIssue={magazine.isLatestIssue}
                  onView={() => onView?.(magazine.id)}
                  onDownload={() => onDownload?.(magazine.id)}
                  onNavigate={() => onNavigate?.(magazine.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots - Mobile */}
        <div className="flex md:hidden justify-center gap-2 mt-4">
          {magazines.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                selectedIndex === index ? "bg-primary w-6" : "bg-gray-300"
              }`}
              aria-label={`Sayfa ${index + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }
);

export default MagazineCarousel;
