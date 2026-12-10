"use client";

import ProductFeatureVideo from "./ProductFeatureVideo";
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
  return <div className={styles.featureVideo}><ProductFeatureVideo src={media[kind].src} poster={media[kind].poster} active={active} label={label} fit="contain"/></div>;
}
