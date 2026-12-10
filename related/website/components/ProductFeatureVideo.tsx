"use client";

import {useContentAdapter} from "./content/useContentAdapter";
import {mediaFieldFor} from "@/lib/content/adapter";
import {useRef} from "react";
import {useProductVideo} from "@/hooks/useProductVideo";

export default function ProductFeatureVideo({src,poster,label,active,fit="cover"}:{src:string;poster:string;label:string;active:boolean;fit?:"cover"|"contain"}) {
  const ref = useRef<HTMLVideoElement>(null);

  const cms=useContentAdapter();
  const image=(cms.media(src)?.displayKind??cms.media(src)?.kind)==='image';
  const hidden=cms.hidden(src);
  useProductVideo(ref,active&&!image&&!hidden,cms.url(src));
  const style={position:"absolute" as const,inset:0,width:"100%",height:"100%",objectFit:image?'contain':fit,display:"block",...cms.placement(src)};
  if(hidden)return null;
  if(image)return <img data-cms-path={mediaFieldFor(src)} src={cms.url(src)} alt={label} style={style}/>;

  return <video data-cms-path={mediaFieldFor(src)} ref={ref} poster={cms.url(poster)} muted playsInline preload="auto"
    controls={false} disablePictureInPicture aria-label={label}
    style={style}/>;
}
