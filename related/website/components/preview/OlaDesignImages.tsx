"use client";

import {useEffect, useRef, useState, type CSSProperties, type KeyboardEvent} from "react";
import Image from "next/image";
import {Plus} from "lucide-react";
import styles from "./OlaPreview.module.css";

type DetailSlide = {image:string; alternative?:string; video?:string; projection?:boolean; character?:string; label:string; alt:string; transparent?:boolean};

export default function OlaDesignImages({slides}:{slides:DetailSlide[]}) {
  const [selected,setSelected] = useState(0);
  const [expanded,setExpanded] = useState<number|null>(null);
  const details = [
    "透過透明視窗，看見角色的立體身影。熟悉的陪伴，就在眼前。",
    "說說今天發生的事，也聊聊日常的小發現。用聲音，和熟悉的角色互動。",
    "選擇喜歡的角色形象，讓每天的對話，多一點自己的風格。",
  ];
  const [animate,setAnimate] = useState(true);
  const [inView,setInView] = useState(false);
  const [revealed,setRevealed] = useState(false);
  const [sequence,setSequence] = useState(0);
  const [loaded,setLoaded] = useState<Record<string,boolean>>({});
  const images = useRef<HTMLDivElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const restartOnEnter = !!slides[selected].projection;
  useEffect(()=>{
    const video = movie.current;
    if (!video) return;
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("x5-playsinline", "true");
    video.setAttribute("x5-video-player-type", "h5-page");
    video.setAttribute("x5-video-player-fullscreen", "false");
    video.setAttribute("x-webkit-airplay", "deny");
    if (inView && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (restartOnEnter) video.currentTime = 0;
      void video.play().catch(()=>{ /* Keep a still frame if the browser blocks autoplay. */ });
    } else video.pause();
  },[selected,inView,restartOnEnter]);
  const slide = slides[selected];
  const ready = [slide.image,slide.alternative,slide.character].every(src=>!src || loaded[src]);

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.25});
    observer.observe(images.current!);
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    if (!animate || !inView || !ready) return;
    const timer = window.setTimeout(()=>setRevealed(true),800);
    return ()=>window.clearTimeout(timer);
  },[selected,sequence,animate,inView,ready]);

  function selectTab(index:number,withMotion:boolean) {
    setSelected(index);
    setExpanded(index);
    setAnimate(withMotion);
    setRevealed(!withMotion);
    setSequence(value=>value+1);
  }

  function markLoaded(src:string) {
    setLoaded(current=>({...current,[src]:true}));
  }

  function moveTab(event:KeyboardEvent<HTMLButtonElement>,index:number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % slides.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + slides.length - 1) % slides.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = slides.length - 1;
    else return;
    event.preventDefault();
    selectTab(next,false);
    document.getElementById(`detail-tab-${next}`)!.focus({preventScroll:true});
  }

  return <>
    <h2 id="design-title" className={styles.designHeading}>全息投影，一體成型。</h2>
    <div className={styles.design} data-view={selected}>
    <div className={styles.designVisual}>
      <div ref={images} className={styles.detailImages} data-animate={animate} data-in-view={inView} data-transparent={slides[selected].transparent}>
        {slides.map((slide,index)=><div key={slide.label} id={`detail-panel-${index}`} role="region" aria-labelledby={`detail-tab-${index}`} aria-hidden={selected!==index} className={styles.detailImage} data-active={selected===index} data-revealed={selected===index&&revealed} data-projection={slide.projection} data-character={index===2} data-video={!!slide.video} data-voice={index===1}>
          <div className={styles.detailProduct}>
            {slide.video ? (selected===index && <video ref={movie} className={styles.characterMovie} src={slide.video} poster={slide.image} muted controls={false} controlsList="nodownload nofullscreen noremoteplayback" tabIndex={-1} loop={!slide.projection} playsInline disablePictureInPicture disableRemotePlayback preload="metadata" aria-label={slide.alt}/>) : <><Image className={styles.detailOriginal} src={slide.image} alt={slide.character?"":slide.alt} fill loading="eager" unoptimized={slide.transparent} sizes="(max-width:600px) 85vw, 70vw" onLoad={()=>markLoaded(slide.image)}/>
            {slide.alternative&&<Image className={styles.detailAlternative} src={slide.alternative} alt="" aria-hidden="true" fill loading="eager" unoptimized sizes="(max-width:600px) 85vw, 70vw" onLoad={()=>markLoaded(slide.alternative!)}/>}
            {slide.character&&<div className={styles.detailCharacter}><Image src={slide.character} alt={slide.alt} fill loading="eager" unoptimized sizes="(max-width:600px) 60vw, 40vw" onLoad={()=>markLoaded(slide.character!)}/></div>}</>}
          </div>
          {index===1&&<div className={styles.detailVoice} aria-label="LumiqOla 說" aria-hidden={selected!==1 || !revealed}>
            {["今天有什麼開心的事？", "明天有什麼安排？一起理一理吧。", "最近有沒有喜歡的電影？聊聊吧。"].map((message,i)=><p key={message} className={styles.voiceBubble} style={{"--bubble-order":i} as CSSProperties}>{message}</p>)}
          </div>}
        </div>)}
      </div>
    </div>
    <div className={styles.designCopy}>
      <div className={styles.detailList} aria-label="產品細節">
        {slides.map((slide,index)=><div key={slide.label} className={styles.detailItem} style={{"--pill-letters":slide.label.length} as CSSProperties} data-open={expanded===index} data-motion={animate}>
          <button type="button" id={`detail-tab-${index}`} aria-label={expanded===index?`收起${slide.label}`:slide.label} aria-expanded={expanded===index} aria-controls={`detail-description-${index}`} onClick={event=>{
            if (expanded===index) { setAnimate(event.detail>0); setExpanded(null); }
            else selectTab(index,event.detail>0);
          }} onKeyDown={event=>moveTab(event,index)}>
            <span className={styles.detailPillLabel}><span className={styles.detailTabIcon} aria-hidden="true"><Plus size={14.4} strokeWidth={1.5} absoluteStrokeWidth/></span>{slide.label}</span>
          </button>
          <div id={`detail-description-${index}`} className={styles.detailDescription} role="region" aria-labelledby={`detail-tab-${index}`} aria-hidden={expanded!==index}>
            <div><p>{details[index]}</p></div>
          </div>
        </div>)}
      </div>
    </div>
  </div></>;
}
