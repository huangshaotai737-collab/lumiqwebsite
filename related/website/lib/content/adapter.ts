import type {CSSProperties} from 'react';
import type {ContentSnapshot} from '@/lib/generated/platform/content';
import type {Locale} from '@/i18n/routing';
import slots from './media-map.json';
import {brandMediaDefaults} from '@/lib/generated/platform/brand-media';
import cssSlots from './css-slots.json';
import {resolveMediaSlot} from './media';
const byUrl:Record<string,string>={...slots,...Object.fromEntries(Object.entries(brandMediaDefaults).map(([id,slot])=>[slot.url,id]))};
export function mediaFieldFor(original: string) {
  const id = byUrl[original];
  return id ? `media.${id}.assetId` : undefined;
}
export const emptyImageUrl = '/assets/content/empty-image.svg';
export function previewMediaUrl(url:string,preview:boolean) {
  return preview ? url.replace(/^\/api\/media\//,'/api/content/preview-media/') : url;
}
export function createContentAdapter(snapshot:ContentSnapshot,locale:Locale,preview=false) {
  const currentUrls=Object.fromEntries(Object.entries(snapshot.media).filter(([,slot])=>slot.assetId).flatMap(([id,slot])=>[[slot.url,id],[previewMediaUrl(slot.url,preview),id]]));
  const slotId=(original:string)=>byUrl[original]??currentUrls[original];
  const hidden=(original:string)=>original === emptyImageUrl || Boolean(slotId(original) && resolveMediaSlot(snapshot,slotId(original)).hidden);
  const url=(original:string)=>hidden(original) ? emptyImageUrl : previewMediaUrl(slotId(original) ? resolveMediaSlot(snapshot,slotId(original)).url : original,preview);
  return {
    snapshot,locale,preview,url,hidden,
    field:(original:string)=>slotId(original)?`media.${slotId(original)}.assetId`:undefined,
    media:(original:string)=>slotId(original) ? resolveMediaSlot(snapshot,slotId(original)) : undefined,
    placement:(original:string):CSSProperties=>{
      const value=slotId(original) ? resolveMediaSlot(snapshot,slotId(original)).placement : undefined;
      return value ? {translate:`${value.x}% ${value.y}%`,scale:value.scale} : {};
    },
    slot:(id:string)=>({...resolveMediaSlot(snapshot,id),url:resolveMediaSlot(snapshot,id).hidden ? emptyImageUrl : previewMediaUrl(resolveMediaSlot(snapshot,id).url,preview)}),
    text:(key:string)=>{
      const value=(snapshot.messages[locale].CmsStatic as Record<string,string>)[key];
      if(typeof value!=='string')throw Error(`Unknown static content: ${key}`);
      return value;
    },
    value:(path:string):string=>{
      const resolved=path.replace('{locale}',locale).split('.').reduce<unknown>((v,k)=>v && typeof v==='object' ? (v as Record<string,unknown>)[k] : undefined,snapshot);
      if(typeof resolved!=='string')throw Error(`Unknown display string: ${path}`);
      return resolved;
    },
    css:()=>Object.fromEntries(cssSlots.map(id=>[`--cms-${id}`,snapshot.media[id].hidden ? 'none' : `url(${JSON.stringify(previewMediaUrl(snapshot.media[id].url,preview))})`])) as CSSProperties,
  };
}
