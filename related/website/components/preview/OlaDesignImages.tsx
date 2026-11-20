"use client";

import {useEffect, useRef, useState, type KeyboardEvent} from "react";
import Image from "next/image";
import {ArrowUpRight, AudioLines, MessageCircle} from "lucide-react";
import styles from "./OlaPreview.module.css";

type DetailSlide = {image:string; label:string; title:string; body:string; alt:string; transparent?:boolean};

export default function OlaDesignImages({slides}:{slides:DetailSlide[]}) {
  const [selected,setSelected] = useState(0);
  const [animate,setAnimate] = useState(true);
  const [inView,setInView] = useState(false);
  const images = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.25});
    observer.observe(images.current!);
    return ()=>observer.disconnect();
  },[]);

  function moveTab(event:KeyboardEvent<HTMLButtonElement>,index:number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % slides.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + slides.length - 1) % slides.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = slides.length - 1;
    else return;
    event.preventDefault();
    setAnimate(false);
    setSelected(next);
    document.getElementById(`detail-tab-${next}`)!.focus();
  }

  return <div className={styles.design}>
    <div className={styles.designVisual}>
      <div ref={images} className={styles.detailImages} data-animate={animate} data-in-view={inView} data-transparent={slides[selected].transparent}>
        {slides.map((slide,index)=><div key={slide.label} id={`detail-panel-${index}`} role="tabpanel" aria-labelledby={`detail-tab-${index}`} aria-hidden={selected!==index} className={styles.detailImage} data-active={selected===index} data-character={slide.transparent}>
          <Image src={slide.image} alt={slide.alt} fill unoptimized={slide.transparent} sizes="(max-width:600px) calc(100vw - 40px), (max-width:900px) 504px, 672px"/>
          {index===1&&<div className={styles.detailVoice}>
            <div className={styles.detailVoiceHeading}><AudioLines size={15}/><span>聊聊今天</span><span className={styles.detailVoiceDot} aria-hidden="true"/></div>
            <p className={styles.detailVoiceQuestion}><MessageCircle size={14}/>今天有什麼開心的事？</p>
            <p className={styles.detailVoiceAnswer}>想和你分享一個新發現。</p>
            <span className={styles.detailVoiceWave} aria-hidden="true">{[5,11,17,9,23,15,28,18,11,22,15,8,17,11,5].map((height,i)=><i key={i} style={{height,animationDelay:`-${i*80}ms`}}/>)}</span>
          </div>}
        </div>)}
      </div>
      <p className={styles.detailImageCaption} aria-live="polite"><span>0{selected+1} / 03</span>{slides[selected].label}</p>
    </div>
    <div className={styles.designCopy}>
      <div className={styles.detailHeading}>
      <p className={styles.eyebrow}>01 / 看見細節</p>
      <h2 id="design-title">每一處，<br/>都有細節。</h2>
      <p className={styles.body}>看見角色的表情，<br/>也看見金屬與玻璃的細膩做工。</p>
      </div>
      <div className={styles.detailList} role="tablist" aria-label="產品細節圖片" aria-orientation="vertical">
        {slides.map((slide,index)=><button key={slide.label} id={`detail-tab-${index}`} role="tab" aria-selected={selected===index} aria-controls={`detail-panel-${index}`} tabIndex={selected===index?0:-1} onClick={event=>{setAnimate(event.detail>0);setSelected(index);}} onKeyDown={event=>moveTab(event,index)}><span>0{index+1}</span>{slide.label}<ArrowUpRight size={15}/></button>)}
      </div>
      <div className={styles.detailDescription} aria-live="polite"><h3>{slides[selected].title}</h3><p>{slides[selected].body}</p></div>
    </div>
  </div>;
}
