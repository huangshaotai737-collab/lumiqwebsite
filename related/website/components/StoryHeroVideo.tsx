"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type StoryHeroVideoProps = {
  eyebrow: string;
  label: string;
  playLabel: string;
  inlineOnly?: boolean;
  poster?: string;
  captionFields?: {eyebrow: string; quote: string};
  mediaSlots?: {video: string; poster: string};
  quote: string;
  src: string;
};

export default function StoryHeroVideo({
  eyebrow,
  label,
  playLabel,
  inlineOnly = false,
  poster,
  quote,
  src,
  mediaSlots,
  captionFields,
}: StoryHeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    setIsReady(true);
    if (inlineOnly || window.location.hash !== "#brand-film") return;

    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.controls = true;
    setHasStarted(true);
    void video.play().catch(() => {
      video.controls = false;
      setHasStarted(false);
    });
  }, [inlineOnly]);

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video) return;

    video.controls = true;
    setHasStarted(true);

    try {
      await video.play();
    } catch {
      video.controls = false;
      setHasStarted(false);
    }
  };

  const resetVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    video.controls = false;
    video.currentTime = 0;
    video.load();
    setHasStarted(false);
  };

  return (
    <figure
      id="brand-film"
      className="story-hero-media reveal"
      data-cms-path={mediaSlots && `media.${mediaSlots.poster}.assetId media.${mediaSlots.video}.assetId`}
      data-playing={hasStarted ? "" : undefined}
    >
      <video
        data-cms-path={mediaSlots && `media.${inlineOnly || hasStarted ? mediaSlots.video : mediaSlots.poster}.assetId`}
        key={src}
        ref={videoRef}
        aria-label={label}
        controls={hasStarted}
        playsInline
        {...(inlineOnly ? {"webkit-playsinline": "true", controlsList: "nofullscreen"} : {})}
        poster={poster}
        preload="metadata"
        onEnded={resetVideo}
        onPlay={() => setHasStarted(true)}
      >
        <source src={src} type="video/mp4" />
      </video>

      {!hasStarted && (
        <>
          <button
            type="button"
            className="story-video-play"
            data-cms-path={mediaSlots && `media.${mediaSlots.video}.assetId`}
            aria-label={playLabel}
            disabled={!isReady}
            onClick={playVideo}
          >
            <Play size={24} strokeWidth={1.8} fill="currentColor" aria-hidden />
          </button>
          <figcaption>
            <span data-cms-path={captionFields?.eyebrow}>{eyebrow}</span>
            <strong data-cms-path={captionFields?.quote}>{quote}</strong>
          </figcaption>
        </>
      )}
    </figure>
  );
}
