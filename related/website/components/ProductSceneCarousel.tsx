"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";
import Image from "next/image";
import {ArrowLeft, ArrowRight} from "lucide-react";
import styles from "./ProductSceneCarousel.module.css";

export type ProductSceneSlide = {id:string;src:string;alt:string};

export default function ProductSceneCarousel({id,eyebrow,title,label,previousLabel,nextLabel,slides}:{id:string;eyebrow:string;title:ReactNode;label:string;previousLabel:string;nextLabel:string;slides:ProductSceneSlide[]}) {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [scene,setScene] = useState(1);
  const sceneIndex = useRef(1);
  const count = slides.length;

  useEffect(()=>{
    const gallery = rail.current!;
    const cardStep = () => (gallery.children[1] as HTMLElement).offsetLeft-(gallery.children[0] as HTMLElement).offsetLeft;
    const centerOffset = () => (gallery.clientWidth-(gallery.children[0] as HTMLElement).offsetWidth)/2;
    const updateScene = () => {
      const index = Math.round((gallery.scrollLeft+centerOffset())/cardStep());
      sceneIndex.current = ((index%count)+count)%count;
      setScene(sceneIndex.current);
    };
    const settleScene = () => {
      const index = Math.round((gallery.scrollLeft+centerOffset())/cardStep());
      if(index<count || index>=count*2) gallery.scrollTo({left:(count+sceneIndex.current)*cardStep()-centerOffset(),behavior:"instant"});
    };
    const resize = new ResizeObserver(()=>gallery.scrollTo({left:(count+sceneIndex.current)*cardStep()-centerOffset(),behavior:"instant"}));
    resize.observe(gallery);
    resize.observe(root.current!);
    gallery.addEventListener("scroll",updateScene,{passive:true});
    gallery.addEventListener("scrollend",settleScene);
    return ()=>{resize.disconnect();gallery.removeEventListener("scroll",updateScene);gallery.removeEventListener("scrollend",settleScene);};
  },[count]);

  function moveScene(direction:number,animate:boolean) {
    const gallery = rail.current!;
    const first = gallery.children[0] as HTMLElement;
    const step = (gallery.children[1] as HTMLElement).offsetLeft-first.offsetLeft;
    const offset = (gallery.clientWidth-first.offsetWidth)/2;
    const index = Math.round((gallery.scrollLeft+offset)/step);
    gallery.scrollTo({left:(index+direction)*step-offset,behavior:animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant"});
  }

  return <section ref={root} id={id} className={styles.chapter} aria-labelledby={`${id}-title`} data-product-carousel="">
    <div className={styles.heading}><div><p className={styles.eyebrow} data-scroll-copy="">{eyebrow}</p><h2 id={`${id}-title`}>{title}</h2></div></div>
    <div ref={rail} className={styles.rail} tabIndex={0} role="region" aria-label={label} data-carousel-rail="" onKeyDown={event=>{if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();moveScene(event.key==="ArrowLeft"?-1:1,false);}}}>
      {[slides,slides,slides].flat().map((slide,index)=><article key={`${index}-${slide.id}`} className={styles.card} data-carousel-card={slide.id} aria-hidden={index<count||index>=count*2}><figure><Image src={slide.src} alt={slide.alt} width={1920} height={1080} sizes="(max-width:900px) 86vw, (max-width:1739px) 72vw, 1248px"/></figure></article>)}
    </div>
    <div className={styles.controls}><div className={styles.progress} aria-hidden="true"><span style={{width:`${100/count}%`,transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite" data-carousel-counter="">{String(scene+1).padStart(2,"0")}<span>/ {String(count).padStart(2,"0")}</span></span><button type="button" aria-label={previousLabel} onClick={event=>moveScene(-1,event.detail>0)}><ArrowLeft size={20}/></button><button type="button" aria-label={nextLabel} onClick={event=>moveScene(1,event.detail>0)}><ArrowRight size={20}/></button></div>
  </section>;
}
