"use client";

import {useEffect, useRef} from "react";

export default function ProductFeatureVideo({src,poster,label,active,fit="cover"}:{src:string;poster:string;label:string;active:boolean;fit?:"cover"|"contain"}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      if (active && visible && !reduced.matches && !document.hidden) {
        // If autoplay is blocked, retain the poster/first frame without player UI.
        void video.play().catch(() => { video.dataset.playback = "blocked"; });
      } else {
        video.pause();
        if (reduced.matches) video.currentTime = 0;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    }, {threshold:[0,.25]});
    observer.observe(video);
    reduced.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change",update);
      document.removeEventListener("visibilitychange",update);
      video.pause();
      video.currentTime = 0;
    };
  },[src,active]);

  return <video ref={ref} src={src} poster={poster} muted playsInline preload="metadata"
    controls={false} disablePictureInPicture aria-label={label}
    style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:fit,display:"block"}}/>;
}
