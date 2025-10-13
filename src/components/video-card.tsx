"use client";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

export function VideoCard({
  title,
  src,
  poster,
}: {
  title: string;
  src: string;
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="group rounded-2xl border border-zinc-200 overflow-hidden dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
      <div className="relative">
        <video
          ref={ref}
          className="w-full aspect-video object-cover"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          // Recommended for mobile: start muted if you plan to autoplay
          // muted loop autoPlay
        />
        {!playing && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="rounded-full bg-black/40 p-3 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Play className="h-6 w-6" />
            </div>
          </div>
        )}
      </div>
      <figcaption className="p-3 text-sm text-zinc-700 dark:text-zinc-300">
        {title}
      </figcaption>
    </figure>
  );
}
