"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";
import Image from "@/components/content/ContentImage";
import {ArrowLeft, ArrowRight} from "lucide-react";
import styles from "./ProductSceneCarousel.module.css";

export type ProductSceneSlide = {id:string; src:string; alt:string; media?:ReactNode; mediaPath?:string; hidden?:boolean};
type CarouselProps = {
  id:string; eyebrow:string; eyebrowPath?:string; title:ReactNode; titlePath?:string;
  label:string; previousLabel:string; nextLabel:string; slides:ProductSceneSlide[];
};

export default function ProductSceneCarousel({id, eyebrow, eyebrowPath, title, titlePath, label, previousLabel, nextLabel, slides}:CarouselProps) {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const seen = new Set<string>();
  const uniqueSlides = slides.filter(slide=>{
    if(slide.hidden || seen.has(slide.src)) return false;
    seen.add(slide.src);
    return true;
  });
  const count = uniqueSlides.length;
  const loop = count>=3;
  const [scene,setScene] = useState(loop?1:0);
  const sceneIndex = useRef(loop?1:0);
  const currentScene = Math.min(scene,count-1);

  useEffect(()=>{
    if (count === 0) return;
    const gallery = rail.current!;
    sceneIndex.current = Math.min(sceneIndex.current,count-1);
    const cardStep = () => gallery.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(gallery).columnGap);
    const centerOffset = () => loop?(gallery.clientWidth-(gallery.children[0] as HTMLElement).offsetWidth)/2:0;
    const updateScene = () => {
      const index = Math.round((gallery.scrollLeft+centerOffset())/cardStep());
      sceneIndex.current = loop?((index%count)+count)%count:Math.max(0,Math.min(count-1,index));
      setScene(sceneIndex.current);
    };
    const settleScene = () => {
      const index = Math.round((gallery.scrollLeft+centerOffset())/cardStep());
      if(loop&&(index<count || index>=count*2)) gallery.scrollTo({left:(count+sceneIndex.current)*cardStep()-centerOffset(),behavior:"instant"});
    };
    const resize = new ResizeObserver(()=>{
      gallery.scrollTo({left:((loop?count:0)+sceneIndex.current)*cardStep()-centerOffset(),behavior:"instant"});
      updateScene();
    });
    resize.observe(gallery);
    resize.observe(root.current!);
    gallery.addEventListener("scroll",updateScene,{passive:true});
    gallery.addEventListener("scrollend",settleScene);
    return ()=>{resize.disconnect();gallery.removeEventListener("scroll",updateScene);gallery.removeEventListener("scrollend",settleScene);};
  },[count,loop]);

  function moveScene(direction:number,animate:boolean) {
    const gallery = rail.current!;
    const first = gallery.children[0] as HTMLElement;
    const step = first.getBoundingClientRect().width+parseFloat(getComputedStyle(gallery).columnGap);
    const offset = loop?(gallery.clientWidth-first.offsetWidth)/2:0;
    const index = Math.round((gallery.scrollLeft+offset)/step);
    const next = loop?index+direction:Math.max(0,Math.min(count-1,index+direction));
    gallery.scrollTo({left:next*step-offset,behavior:animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant"});
  }

  return <section ref={root} id={id} className={styles.chapter} aria-labelledby={`${id}-title`} data-product-carousel="">
    <div className={styles.heading}><div><p className={styles.eyebrow} data-scroll-copy="" data-cms-path={eyebrowPath}>{eyebrow}</p><h2 id={`${id}-title`} data-cms-path={titlePath}>{title}</h2></div></div>
    {count > 0 && <>
      <div ref={rail} className={`${styles.rail}${loop ? "" : ` ${styles.finiteRail}`}`} tabIndex={0}
        role="region" aria-label={label} data-carousel-rail="" onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveScene(event.key === "ArrowLeft" ? -1 : 1, false);
          }
        }}>
        {(loop ? [uniqueSlides, uniqueSlides, uniqueSlides].flat() : uniqueSlides).map((slide, index) =>
          <article key={`${index}-${slide.id}`} className={styles.card} data-carousel-card={slide.id} aria-hidden={loop && (index < count || index >= count * 2)}>
            <figure data-rendered-scene={slide.media ? true : undefined}>{slide.media ?? <Image data-cms-path={slide.mediaPath} src={slide.src} alt={slide.alt} width={1920} height={1080}
              unoptimized={slide.src.startsWith("/api/content/preview-media/") || undefined}
              sizes="(max-width:900px) 86vw, (max-width:1739px) 72vw, 1248px"/>}</figure>
          </article>
        )}
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={previousLabel} disabled={!loop && currentScene === 0} onClick={event => moveScene(-1, event.detail > 0)}><ArrowLeft size={20}/></button>
        <div className={styles.status}>
          <div className={styles.progress} aria-hidden="true"><span style={{width:`${100/count}%`, transform:`translateX(${currentScene*100}%)`}}/></div>
          <span className={styles.counter} aria-live="polite" data-carousel-counter="">{String(currentScene + 1).padStart(2, "0")}<span>/ {String(count).padStart(2, "0")}</span></span>
        </div>
        <button type="button" aria-label={nextLabel} disabled={!loop && currentScene === count - 1} onClick={event => moveScene(1, event.detail > 0)}><ArrowRight size={20}/></button>
      </div>
    </>}
  </section>;
}
