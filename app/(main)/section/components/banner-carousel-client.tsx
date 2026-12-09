"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Banner } from "@/types/banner";

const AUTOPLAY_MS = 4000;



export function BannerCarouselClient({ items }: { items: Banner[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || count < 2) return;
    const timer = setTimeout(() => api.scrollNext(), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [api, paused, current, count]);

  const goTo = useCallback((i: number) => api?.scrollTo(i), [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      className="w-full overflow-hidden rounded-lg "
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <CarouselContent className="ml-0 min-h-64">
        {items.map((b, i) => {
          const slide = (
            <div className="relative overflow-hidden bg-black/5 flex justify-center items-center h-full">
              {/* Blurred background */}
              <Image
                src={b.urls.medium}
                alt=""
                aria-hidden
                fill
                
                className="scale-110 object-cover opacity-60 blur-xl"
              />
              {/* Asli image, crop nahi hogi */}
              <img
                src={b.urls.large}
                alt={`Banner ${i + 1}`}
               
               
                className="object-cover z-50 md:w-xl lg:w-xl"
                // priority={i === 0}
              />
            </div>
          );

          return (
            <CarouselItem key={b.id} className="pl-0">
              {b.goTo ? (
                <Link
                  href={b.goTo}
                  aria-label={`Banner ${i + 1}`}
                  className="block"
                >
                  {slide}
                </Link>
              ) : (
                slide
              )}
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselPrevious className="left-3 inline-flex" />
      <CarouselNext className="right-3 inline-flex" />

      {count > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1} par jayein`}
              aria-current={i === current}
              className={cn(
                "h-2 rounded-full transition-all",
                i === current
                  ? "w-6 bg-white"
                  : "w-2 bg-white/60 hover:bg-white/80"
              )}
            />
          ))}
        </div>
      )}
    </Carousel>
  );
}