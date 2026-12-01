"use client";

import {useEffect, useRef} from "react";
import ProductFeatureVideo from "./ProductFeatureVideo";
import geometry from "./OlaGoDetailSosGeometry.json";
import styles from "./OlaGoDetailSos.module.css";

export default function OlaGoDetailSos({active, label}:{active:boolean;label:string}) {
  const root = useRef<HTMLDivElement>(null);
  const rings = useRef<SVGGElement>(null);

  useEffect(() => {
    const element = root.current!;
    const video = element.querySelector("video")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function update() {
      const time = video.currentTime;
      const next = geometry.findIndex(([at]) => at > time);
      const end = next < 0 ? geometry.length - 1 : next;
      const a = geometry[Math.max(0,end - 1)];
      const b = geometry[end];
      const progress = b[0] === a[0] ? 0 : Math.min(1,(time-a[0])/(b[0]-a[0]));
      const [,x,y,rx,ry] = a.map((value,index) => value+(b[index]-value)*progress);
      rings.current!.setAttribute("transform",`translate(${x} ${y}) scale(${rx} ${ry})`);
      element.dataset.waves = String(active && visible && !document.hidden && !reduced.matches && time >= 1.5 && (!video.paused || video.ended));
    }

    const events = ["timeupdate","play","pause","seeked","ended"];
    events.forEach(event => video.addEventListener(event,update));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    },{threshold:[0,.25]});
    observer.observe(element);
    reduced.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    update();
    return () => {
      observer.disconnect();
      events.forEach(event => video.removeEventListener(event,update));
      reduced.removeEventListener("change",update);
      document.removeEventListener("visibilitychange",update);
      element.dataset.waves = "false";
    };
  },[active]);

  return <div ref={root} className={styles.canvas} data-olago-sos="" data-waves="false">
    <ProductFeatureVideo src="/assets/ola-go-detail/videos-720p-20261201/sos-gold-codewaves-transparent.webm"
      poster="/assets/ola-go-detail/videos-720p-20261201/sos-gold-codewaves-transparent.png"
      label={label} active={active} fit="cover"/>
    <svg className={styles.waves} viewBox="0 0 960 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g ref={rings}>
        {[0,1,2].map(index => <ellipse key={index} className={styles.ring} cx="0" cy="0" rx="1" ry="1" vectorEffect="non-scaling-stroke" style={{animationDelay:`${index*.6}s`}}/>)}
      </g>
    </svg>
  </div>;
}
