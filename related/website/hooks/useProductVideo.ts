"use client";

import {useEffect, type RefObject} from "react";

/** Warm the active clip before scrolling into view; resume on media readiness. */
export function useProductVideo(ref:RefObject<HTMLVideoElement|null>, active:boolean, src:string, restartOnEnter=false) {
  useEffect(()=>{
    const video=ref.current;
    if (!video) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false;
    let pending=false;
    let disposed=false;
    video.muted=true;
    video.playsInline=true;
    const update = () => {
      if (!active || !visible || reduced.matches || document.hidden) {
        video.pause();
        return;
      }
      if (video.ended || !video.paused || pending) return;
      pending=true;
      void video.play().then(()=>{
        if (disposed) return;
        video.dataset.playback="playing";
        if (!active || !visible || document.hidden) video.pause();
      }).catch((error:DOMException)=>{
        if (!disposed) video.dataset.playback=error.name==="NotAllowedError"?"blocked":"waiting";
      }).finally(()=>{pending=false;});
    }
    const observer=new IntersectionObserver(([entry])=>{
      const nextVisible=entry.isIntersecting && entry.intersectionRatio>=.1;
      if (nextVisible && !visible && restartOnEnter) video.currentTime=0;
      visible=nextVisible;
      update();
    },{threshold:[0,.1]});
    observer.observe(video);
    video.addEventListener("canplay",update);
    reduced.addEventListener("change",update);
    document.addEventListener("visibilitychange",update);
    document.addEventListener("pointerup",update);
    return ()=>{
      disposed=true;
      observer.disconnect();
      video.removeEventListener("canplay",update);
      reduced.removeEventListener("change",update);
      document.removeEventListener("visibilitychange",update);
      document.removeEventListener("pointerup",update);
      video.pause();video.currentTime=0;
    };
  },[ref,active,src,restartOnEnter]);
}
