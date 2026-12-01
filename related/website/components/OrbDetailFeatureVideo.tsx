"use client";

import Image from "@/components/content/ContentImage";
import ProductFeatureVideo from "./ProductFeatureVideo";
import styles from "./OrbDetail.module.css";

const media = {
  recipes: {
    src:"/assets/orb-detail/recipe-video-20261201/recipe-ui-1080p.mp4",
    poster:"/assets/orb-detail/recipe-video-20261201/recipe-poster.png",
  },
  calendar: {
    src:"/assets/orb-detail/calendar-video-20261201/calendar-alpha-1080p.webm",
    poster:"/assets/orb-detail/calendar-video-20261201/calendar-poster.png",
  },
  photos: {
    src:"/assets/orb-detail/photo-video-20261201/family-frame-always-on-trimmed.mp4",
    poster:"/assets/orb-detail/photo-video-20261201/family-frame-poster.png",
  },
};

export default function OrbDetailFeatureVideo({kind,active,label}:{kind:keyof typeof media;active:boolean;label:string}) {
  const {src,poster} = media[kind];
  return <div className={styles.featureVideoMedia}>
    <Image className={styles.featureVideoStill} src={poster} width={1920} height={1080} alt={label} unoptimized sizes="(max-width:600px) 92vw, 64vw"/>
    <ProductFeatureVideo src={src} poster={poster} label={label} active={active} fit="contain"/>
  </div>;
}
