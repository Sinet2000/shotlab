"use client";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

export function VideoCard({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
      <video
        ref={ref}
        className="w-full aspect-[9/16] object-cover"
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {!playing && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-black/40 p-3 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <Play className="h-6 w-6" />
          </div>
        </div>
      )}
    </div>
  );
}
