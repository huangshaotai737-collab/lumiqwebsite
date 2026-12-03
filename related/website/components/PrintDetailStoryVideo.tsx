"use client";

import {useRef} from "react";
import {useProductVideo} from "@/hooks/useProductVideo";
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

  useProductVideo(ref,active,media[kind].src);

  return <video ref={ref} className={styles.featureVideo}
    {...media[kind]}
    width={1112} height={834} muted playsInline preload={active ? "auto" : "none"}
    controls={false} disablePictureInPicture aria-label={label}/>;
}
