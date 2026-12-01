"use client";

import {useEffect, useRef} from "react";
import styles from "./PrintDetail.module.css";

const media = {
  story: {
    src: "/assets/print-detail/videos-20261201/imagime-story-r3-720p.mp4",
    poster: "/assets/print-detail/videos-20261201/imagime-story-r3-poster.png",
  },
  hardcover: {
    src: "/assets/print-detail/videos-20261201/hardcover-close-center-r2-720p.mp4",
    poster: "/assets/print-detail/videos-20261201/hardcover-close-center-r2-poster.png",
  },
};

export default function PrintDetailStoryVideo({active, label, kind}: {active: boolean; label: string; kind: keyof typeof media}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      video.controls = reduced.matches;
      if (active && visible && !reduced.matches && !document.hidden) {
        void video.play().catch(() => { video.controls = true; });
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    }, {threshold: [0, .25]});
    observer.observe(video);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
      video.currentTime = 0;
    };
  }, [active]);

  return <video ref={ref} className={styles.featureVideo}
    {...media[kind]}
    width={1112} height={834} muted playsInline preload="metadata"
    controls={false} disablePictureInPicture aria-label={label}/>;
}
