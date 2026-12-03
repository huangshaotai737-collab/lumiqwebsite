"use client";

import {useEffect, type RefObject} from "react";
import {reportVideoLoading} from "@/lib/media/videoLoading";

/** Short product clips play from a complete local blob, never a partial network stream. */
export function useProductVideo(ref:RefObject<HTMLVideoElement|null>, active:boolean, src:string, restartOnEnter=false) {
  useEffect(()=>{
    const video=ref.current;
    if (!video || !src) return;
    const id=Symbol(src);
    const controller=new AbortController();
    let objectUrl:string|undefined;
    let loaded=0,total=0;
    video.dataset.download="loading";
    const report=(ready=false,failed=false)=>reportVideoLoading(id,{loaded,total,ready,failed});
    const decoded=()=>report(true);
    video.addEventListener("canplay",decoded,{once:true});
    report();
    const load=async()=>{
      try {
        const response=await fetch(src,{signal:controller.signal});
        if (!response.ok) throw new Error(`Video HTTP ${response.status}`);
        total=Number(response.headers.get("content-length")) || 0;
        const reader=response.body!.getReader();
        const chunks:BlobPart[]=[];
        report();
        while (true) {
          const {done,value}=await reader.read();
          if (done) break;
          chunks.push(value);
          loaded+=value.byteLength;
          report();
        }
        if (controller.signal.aborted) return;
        total=loaded;
        report();
        objectUrl=URL.createObjectURL(new Blob(chunks,{type:response.headers.get("content-type") || "video/mp4"}));
        video.dataset.download="complete";
        video.src=objectUrl;
        video.load();
      } catch(error) {
        if (controller.signal.aborted) return;
        video.dataset.download="failed";
        report(false,true);
        console.error("Product video could not load",src,error);
      }
    }
    void load();
    return ()=>{
      controller.abort();
      video.removeEventListener("canplay",decoded);
      video.pause();
      video.removeAttribute("src");
      if(objectUrl) URL.revokeObjectURL(objectUrl);
      reportVideoLoading(id,null);
    };
  },[ref,src]);

  useEffect(()=>{
    const video=ref.current;
    if (!video) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible=false,pending=false,disposed=false;
    if (active && video.ended) video.currentTime=0;
    video.muted=true;
    video.playsInline=true;
    const update=()=>{
      if (!active || !visible || reduced.matches || document.hidden) {
        video.pause();
        return;
      }
      if (video.dataset.download!=="complete" || video.readyState<3 || video.ended || !video.paused || pending) return;
      pending=true;
      void video.play().then(()=>{
        if(disposed) return;
        video.dataset.playback="playing";
        if(!visible || document.hidden) video.pause();
      }).catch((error:DOMException)=>{
        if(!disposed) video.dataset.playback=error.name==="NotAllowedError"?"blocked":"waiting";
      }).finally(()=>{pending=false;});
    };
    const observer=new IntersectionObserver(([entry])=>{
      const nextVisible=entry.isIntersecting && entry.intersectionRatio>=.1;
      // Resume an interrupted clip; replay only after it has finished.
      if(nextVisible && !visible && restartOnEnter && video.ended) video.currentTime=0;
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
      video.pause();
    };
  },[ref,active,src,restartOnEnter]);
}
