"use client";

import { useEffect, useRef } from "react";

const videoId = "THnWI4GAqEM";
const videoTitle = "When you think your mother doesn’t love you!!";

type Player = {
  unloadModule: (name: string) => void;
  destroy: () => void;
};

type PlayerEvent = { target: Player };

declare global {
  interface Window {
    YT?: {
      Player: new (element: HTMLElement, options: Record<string, unknown>) => Player;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function hideCaptions(player: Player) {
  try {
    player.unloadModule("captions");
  } catch {
    // The captions module is not attached yet.
  }
}

export function SpiritVideo() {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let cancelled = false;

    const create = () => {
      if (cancelled || !window.YT || playerRef.current) return;
      playerRef.current = new window.YT.Player(mount, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          playsinline: 1,
          rel: 0,
          cc_load_policy: 0,
          iv_load_policy: 3,
          modestbranding: 1,
        },
        events: {
          onReady: (event: PlayerEvent) => hideCaptions(event.target),
          onStateChange: (event: PlayerEvent) => hideCaptions(event.target),
          onApiChange: (event: PlayerEvent) => hideCaptions(event.target),
        },
      });
    };

    if (window.YT?.Player) {
      create();
    } else {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        create();
      };
      if (!document.querySelector("script[data-youtube-iframe-api]")) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.dataset.youtubeIframeApi = "true";
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[280px] sm:max-w-[320px]">
      <div className="spirit-video relative aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-background shadow-lg">
        <div ref={mountRef} className="absolute inset-0" />
      </div>
      <figcaption className="mt-4 text-sm leading-6">
        <span className="block font-medium">{videoTitle}</span>
        <span className="text-muted-foreground">
          Real Talk with Charmaine. The video starts silent. Unmute it on the
          player to hear her.
        </span>
      </figcaption>
    </figure>
  );
}
