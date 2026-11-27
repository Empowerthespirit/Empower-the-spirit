const videoId = "THnWI4GAqEM";
const videoTitle = "When you think your mother doesn’t love you!!";

export function SpiritVideo() {
  return (
    <figure className="mx-auto w-full max-w-[280px] sm:max-w-[320px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.6rem] bg-[#3a1e1e] shadow-[10px_12px_0_#3a1e1e]">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
          title={videoTitle}
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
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
