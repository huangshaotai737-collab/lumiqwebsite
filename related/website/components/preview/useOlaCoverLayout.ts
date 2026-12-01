"use client";

import {useLayoutEffect, type RefObject} from "react";
import {getOlaCoverLayout} from "./ola-cover-layout";

export function useOlaCoverLayout(root:RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const host=root.current!;
    const product=host.querySelector<HTMLElement>("[data-hero-portrait]")!;
    const heading=host.querySelector<HTMLElement>("[data-hero-heading]")!;
    const purchase=host.querySelector<HTMLElement>("[data-hero-purchase]")!;
    const desktop=window.matchMedia("(min-width:901px), (min-width:601px) and (pointer:fine)");
    const update=()=>{
      if(desktop.matches) {
        const layout=getOlaCoverLayout(innerWidth,innerHeight);
        // Use the extra vertical room in tall windows without moving the composition.
        const tallScale=1+Math.min(.3,Math.max(0,innerHeight/Math.max(900,innerWidth*.75)-1));
        product.style.transform=`translate(${layout.x}px,${layout.y}px) scale(${layout.scale*tallScale})`;
        heading.style.transform=purchase.style.transform=`translateY(${layout.copyY}px)`;
      } else {
        for(const node of [product,heading,purchase])node.style.removeProperty("transform");
      }
      host.dataset.coverViewport=`${innerWidth},${innerHeight}`;
    };
    update();
    window.addEventListener("resize",update);
    return ()=>window.removeEventListener("resize",update);
  },[root]);
}
