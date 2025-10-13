"use client";
import useEmblaCarousel from "embla-carousel-react";
import { VideoCard } from "./video-card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

export function VideoCarousel({
  videos,
}: {
  videos: { title?: string; src: string; poster?: string }[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
  });

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  return (
    <div className="relative">
      {/* slider area */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-4">
          {videos.map((video, idx) => (
            <div
              key={idx}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%]"
            >
              <VideoCard src={video.src} poster={video.poster} />
            </div>
          ))}
        </div>
      </div>

      {/* arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-yellow-400 text-black p-3 rounded-full shadow-md hover:scale-105 transition-transform"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-yellow-400 text-black p-3 rounded-full shadow-md hover:scale-105 transition-transform"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
