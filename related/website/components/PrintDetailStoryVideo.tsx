"use client";

import {useEffect, useRef} from "react";
import styles from "./PrintDetail.module.css";

export default function PrintDetailStoryVideo({active, label}: {active: boolean; label: string}) {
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
    src="/assets/print-detail/videos-20261201/imagime-story-r2-480p.mp4"
    poster="/assets/print-detail/videos-20261201/imagime-story-r2-poster.png"
    width={752} height={560} muted playsInline preload="metadata"
    controls={false} disablePictureInPicture aria-label={label}/>;
}
