"use client";

import {useEffect, useRef, useState, type KeyboardEvent} from "react";
import Image from "next/image";
import {Check, Plus, AudioLines, MessageCircle} from "lucide-react";
import styles from "./OlaPreview.module.css";

type DetailSlide = {image:string; alternative?:string; projection?:boolean; character?:string; label:string; alt:string; transparent?:boolean};

export default function OlaDesignImages({slides}:{slides:DetailSlide[]}) {
  const [selected,setSelected] = useState(0);
  const [animate,setAnimate] = useState(true);
  const [inView,setInView] = useState(false);
  const [revealed,setRevealed] = useState(false);
  const [sequence,setSequence] = useState(0);
  const [loaded,setLoaded] = useState<Record<string,boolean>>({});
  const images = useRef<HTMLDivElement>(null);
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
    document.getElementById(`detail-tab-${next}`)!.focus();
  }

  return <div className={styles.design} data-view={selected}>
    <div className={styles.designVisual}>
      <div ref={images} className={styles.detailImages} data-animate={animate} data-in-view={inView} data-transparent={slides[selected].transparent}>
        {slides.map((slide,index)=><div key={slide.label} id={`detail-panel-${index}`} role="tabpanel" aria-labelledby={`detail-tab-${index}`} aria-hidden={selected!==index} className={styles.detailImage} data-active={selected===index} data-revealed={selected===index&&revealed} data-projection={slide.projection} data-character={index===2} data-voice={index===1}>
          <div className={styles.detailProduct}>
            <Image className={styles.detailOriginal} src={slide.image} alt={slide.character?"":slide.alt} fill loading="eager" unoptimized={slide.transparent} sizes="(max-width:600px) 85vw, 70vw" onLoad={()=>markLoaded(slide.image)}/>
            {slide.alternative&&<Image className={styles.detailAlternative} src={slide.alternative} alt="" aria-hidden="true" fill loading="eager" unoptimized sizes="(max-width:600px) 85vw, 70vw" onLoad={()=>markLoaded(slide.alternative!)}/>}
            {slide.character&&<div className={styles.detailCharacter}><Image src={slide.character} alt={slide.alt} fill loading="eager" unoptimized sizes="(max-width:600px) 60vw, 40vw" onLoad={()=>markLoaded(slide.character!)}/></div>}
          </div>
          {index===1&&<div className={styles.detailVoice} aria-hidden={selected!==1 || !revealed}>
            <div className={styles.detailVoiceHeading}><AudioLines size={15}/><span>語音對話</span><span className={styles.detailVoiceDot} aria-hidden="true"/></div>
            <p className={styles.detailVoiceQuestion}><MessageCircle size={14}/>今天有什麼開心的事？</p>
            <p className={styles.detailVoiceAnswer}>想和你分享一個新發現。</p>
            <span className={styles.detailVoiceWave} aria-hidden="true">{[5,11,17,9,23,15,28,18,11,22,15,8,17,11,5].map((height,i)=><i key={i} style={{height,animationDelay:`-${i*80}ms`}}/>)}</span>
          </div>}
        </div>)}
      </div>
    </div>
    <div className={styles.designCopy}>
      <h2 id="design-title" className={styles.detailHeading}>全息投影，<br/>語音對話。</h2>
      <div className={styles.detailList} role="tablist" aria-label="產品細節圖片" aria-orientation="vertical">
        {slides.map((slide,index)=><button key={slide.label} id={`detail-tab-${index}`} role="tab" aria-selected={selected===index} aria-controls={`detail-panel-${index}`} tabIndex={selected===index?0:-1} onClick={event=>selectTab(index,event.detail>0)} onKeyDown={event=>moveTab(event,index)}><span className={styles.detailTabIcon} aria-hidden="true">{selected===index?<Check size={16}/>:<Plus size={16}/>}</span>{slide.label}</button>)}
      </div>
    </div>
  </div>;
}
