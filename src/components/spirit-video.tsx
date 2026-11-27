"use client";

import Image from "next/image";
import { useState } from "react";

const videoId = "THnWI4GAqEM";
const videoTitle = "When you think your mother doesn’t love you!!";

export function SpiritVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[280px] sm:max-w-[320px]">
      <div className="relative aspect-[9/16] overflow-hidden border border-border bg-[#37180c]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="group absolute inset-0 cursor-pointer"
            onClick={() => setPlaying(true)}
          >
            <Image
              src="/assets/video-poster.jpg"
              alt=""
              fill
              sizes="320px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-[#37180c]/25 transition group-hover:bg-[#37180c]/35" />
            <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#fbf6ee] text-[#37180c] shadow-md">
              <svg viewBox="0 0 24 24" className="ml-1 size-7" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
              <span className="sr-only">Play {videoTitle}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm leading-6">
        <span className="block font-medium">{videoTitle}</span>
        <span className="text-muted-foreground">
          Real Talk with Charmaine. Play loads the short from YouTube.
        </span>{" "}
        <a
          className="underline underline-offset-4"
          href={`https://www.youtube.com/shorts/${videoId}`}
          target="_blank"
          rel="noreferrer"
        >
          Open it on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
