/** Page-scoped byte progress for the product clips currently mounted. */
type Transfer = {loaded:number;total:number;ready:boolean;failed:boolean};
const transfers = new Map<symbol,Transfer>();
const listeners = new Set<()=>void>();
const empty = {busy:false,progress:0,known:false,failed:false};
let snapshot = empty;
export const subscribeVideoLoading = (listener:()=>void) => {listeners.add(listener);return ()=>{listeners.delete(listener);};};
export const getVideoLoading = () => snapshot;
export const getServerVideoLoading = () => empty;
export function reportVideoLoading(id:symbol, transfer:Transfer|null) {
  if (transfer) transfers.set(id,transfer); else transfers.delete(id);
  const values=[...transfers.values()];
  const total=values.reduce((sum,v)=>sum+v.total,0);
  snapshot={
    busy:values.some(v=>!v.ready),
    known:values.length>0 && values.every(v=>v.total>0),
    progress:total?Math.min(1,values.reduce((sum,v)=>sum+v.loaded,0)/total):0,
    failed:values.some(v=>v.failed),
  };
  listeners.forEach(listener=>listener());
}
