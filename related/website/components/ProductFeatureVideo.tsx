"use client";

import {useRef} from "react";
import {useProductVideo} from "@/hooks/useProductVideo";

export default function ProductFeatureVideo({src,poster,label,active,fit="cover"}:{src:string;poster:string;label:string;active:boolean;fit?:"cover"|"contain"}) {
  const ref = useRef<HTMLVideoElement>(null);

  useProductVideo(ref,active,src);

  return <video ref={ref} poster={poster} muted playsInline preload="auto"
    controls={false} disablePictureInPicture aria-label={label}
    style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:fit,display:"block"}}/>;
}
