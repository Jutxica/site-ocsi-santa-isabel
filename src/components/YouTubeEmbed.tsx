"use client";

import { useState } from "react";
import { Play } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  poster?: string;
}

export function YouTubeEmbed({ videoId, title, poster }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-forest-dark shadow-lg border border-sand-dark">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative w-full h-full block text-center focus:outline-none"
          aria-label={title}
        >
          <img
            src={
              poster || `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
            }
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center gap-3 p-5">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-terracotta text-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110 shrink-0">
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
            </span>
            <span className="text-sm sm:text-base font-semibold text-white drop-shadow max-w-md leading-snug">
              {title}
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
