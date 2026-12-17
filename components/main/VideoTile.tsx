"use client";

import Image from "next/image";
import {useState} from "react";
import type {Ad} from "@/constants/films";

// Poster first; the video loads only when someone asks to watch it.
export default function VideoTile({ad, sizes}: {ad: Ad; sizes: string}) {
  const [playing, setPlaying] = useState(false);
  const ratio = ad.aspect === "9:16" ? "9 / 16" : "16 / 9";

  return (
    <figure className="min-w-0">
      <div
        className="relative overflow-hidden rounded-[6px] bg-velvet-raised ring-1 ring-line-dark"
        style={{aspectRatio: ratio}}
      >
        {playing ? (
          <video
            src={ad.videoSrc}
            poster={ad.poster}
            controls
            autoPlay
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 block h-full w-full text-left"
          >
            <Image
              src={ad.poster}
              alt={ad.posterAlt}
              fill
              sizes={sizes}
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full bg-[rgba(42,14,28,0.78)] py-2 pl-2 pr-4 text-sm font-semibold text-blush backdrop-blur-sm transition-colors group-hover:bg-rose group-hover:text-velvet">
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full bg-blush text-velvet"
              >
                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                  <path d="M0 0v12l10-6z" />
                </svg>
              </span>
              Play<span className="sr-only"> the {ad.title} ad</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="title block text-lg text-blush sm:text-xl">{ad.title}</span>
        <span className="mt-1 block text-sm text-muted-dark">
          {ad.businessType}, {ad.duration}
        </span>
      </figcaption>
    </figure>
  );
}
