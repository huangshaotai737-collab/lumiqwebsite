"use client";

import Image from "@/components/content/ContentImage";
import OrbCheckInBoardDemo from "./OrbCheckInBoardDemo";
import OrbPhotoFrameDemo from "./OrbPhotoFrameDemo";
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
};

export default function OrbDetailFeatureVideo({kind,active,label}:{kind:keyof typeof media | "chores" | "photos";active:boolean;label:string}) {
  if (kind === "chores") {
    return <div className={styles.featureVideoMedia}>
      <OrbCheckInBoardDemo active={active} label={label}/>
    </div>;
  }
  if (kind === "photos") {
    return <div className={styles.featureVideoMedia}>
      <OrbPhotoFrameDemo active={active} label={label}/>
    </div>;
  }
  const {src,poster} = media[kind];
  return <div className={styles.featureVideoMedia}>
    <Image className={styles.featureVideoStill} src={poster} width={1920} height={1080} alt={label} unoptimized sizes="(max-width:600px) 92vw, 64vw"/>
    <ProductFeatureVideo src={src} poster={poster} label={label} active={active} fit="contain"/>
  </div>;
}
