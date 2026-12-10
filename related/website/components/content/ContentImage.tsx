'use client';
import type {ImageProps} from 'next/image';
import {useContentAdapter} from './useContentAdapter';
import Image from './RecoverableImage';
import responsive from '@/lib/responsive-image-manifest.json';
export type {ImageProps} from 'next/image';
const assets: Record<string, {base: string; widths: number[]}> = responsive;
export default function ContentImage(props: ImageProps & {'data-cms-path'?:string; onMediaReady?:()=>void}) {
  const cms = useContentAdapter();
  const {onMediaReady,...imageProps}=props;
  const marker=props['data-cms-path']??(typeof props.src==='string'?cms.field(props.src):undefined);
  const slotId=marker?.match(/^media\.([^.]+)\.assetId$/)?.[1];
  const slot=slotId?cms.slot(slotId):undefined;
  if(slot?.hidden || (typeof props.src === 'string' && cms.hidden(props.src))) return null;
  const src=slot?.assetId?slot.url:typeof props.src==='string'?cms.url(props.src):props.src;
  const asset=typeof src==='string'&&!cms.preview?assets[src]:undefined;
  const placement=slot?.placement?{translate:`${slot.placement.x}% ${slot.placement.y}%`,scale:slot.placement.scale}:{};
  if((slot?.displayKind??slot?.kind)==='video') return <video data-cms-path={marker} src={String(src)} className={props.className} style={{display:'block',width:'100%',height:'100%',...props.style,...placement,objectFit:'contain',...(props.fill?{position:'absolute',inset:0,width:'100%',height:'100%'}:{})}} width={props.width} height={props.height} aria-label={props.alt} autoPlay muted loop playsInline onLoadedData={onMediaReady}/>;
  return <Image {...imageProps} data-cms-path={marker} style={{...props.style,...placement}} key={typeof src==='string'?src:src.toString()} alt={props.alt} src={src}
    onLoad={event=>{props.onLoad?.(event);onMediaReady?.();}}
    loader={asset?({width})=>`${asset.base}-${asset.widths.find(w=>w>=width)??asset.widths.at(-1)}.webp`:props.loader}
    unoptimized={(!asset&&props.unoptimized)||(typeof src==='string'&&(src.startsWith('/api/content/preview-media/')||src.startsWith('blob:')))} />;
}
