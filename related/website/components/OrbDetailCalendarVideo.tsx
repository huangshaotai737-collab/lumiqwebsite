"use client";

import Image from "@/components/content/ContentImage";
import ProductFeatureVideo from "./ProductFeatureVideo";
import styles from "./OrbDetail.module.css";

const mediaRoot = "/assets/orb-detail/calendar-video-20261201";

export default function OrbDetailCalendarVideo({active,label}:{active:boolean;label:string}) {
  return <div className={styles.calendarMedia}>
    <Image className={styles.calendarStill} src={`${mediaRoot}/calendar-poster.png`} width={1920} height={1080} alt={label} unoptimized sizes="(max-width:600px) 92vw, 64vw"/>
    <ProductFeatureVideo src={`${mediaRoot}/calendar-alpha-1080p.webm`} poster={`${mediaRoot}/calendar-poster.png`} label={label} active={active} fit="contain"/>
  </div>;
}
