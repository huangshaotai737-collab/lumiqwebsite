export const navigationItemIds = ["logo", "home", "products", "story", "plans", "members", "faq", "cart", "language"] as const;

export type NavigationLayout = {
  viewportWidth:number;
  barWidth:number;
  barHeight:number;
  items:{id:string; label:string; x:number; y:number; width:number; height:number}[];
};

export function navigationGaps(layout:NavigationLayout) {
  return [layout.items[0].x, ...layout.items.slice(1).map((item,index) => item.x - layout.items[index].x - layout.items[index].width),
    layout.barWidth - layout.items.at(-1)!.x - layout.items.at(-1)!.width];
}
