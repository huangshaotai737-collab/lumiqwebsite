"use client";

import {useEffect, useRef, useState, type CSSProperties, type KeyboardEvent} from "react";
import {useLocale} from "next-intl";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {mediaFieldFor} from "@/lib/content/adapter";
import Image from "@/components/content/ContentImage";
import {Plus} from "lucide-react";
import {useProductVideo} from "../../hooks/useProductVideo";
import {useOlaCopy} from "./ola-copy";
import type {Locale} from "@/i18n/routing";
import styles from "./OlaPreview.module.css";

type DetailSlide = {image:string; overview?:string; alternative?:string; video?:string; projection?:boolean; character?:string; label:string; alt:string; transparent?:boolean};

export default function OlaDesignImages({slides}:{slides:DetailSlide[]}) {
  const cms=useContentAdapter();
  const locale = useLocale() as Locale;
  const c = useOlaCopy();
  const [selected,setSelected] = useState(0);
  const [expanded,setExpanded] = useState<number|null>(null);
  const details = [
    c.projectionBody,
    c.voiceBody,
    c.characterBody,
  ];
  const [animate,setAnimate] = useState(true);
  const [inView,setInView] = useState(false);
  const [revealed,setRevealed] = useState(false);
  const [sequence,setSequence] = useState(0);
  const [loaded,setLoaded] = useState<Record<string,boolean>>({});
  const images = useRef<HTMLDivElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const playingDemo = !!slides[selected].video && (!slides[selected].overview || expanded === selected);
  const restartOnEnter = !!slides[selected].projection;
  useEffect(()=>{
    const video = movie.current;
    if (!video) return;
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("x5-playsinline", "true");
    video.setAttribute("x5-video-player-type", "h5-page");
    video.setAttribute("x5-video-player-fullscreen", "false");
    video.setAttribute("x-webkit-airplay", "deny");
  },[selected,playingDemo]);
  const movieSource=slides[selected].video||"";
  const movieSlot=cms.media(movieSource);
  const movieIsImage=(movieSlot?.displayKind??movieSlot?.kind)==='image';
  useProductVideo(movie,playingDemo&&!movieIsImage,playingDemo&&!movieIsImage ? cms.url(movieSource) : "",restartOnEnter);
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
    <h2 id="design-title" data-cms-path={`messages.${locale}.BrandOlaPage.designTitle`} className={styles.designHeading}>{c.designTitle}</h2>
    <div className={styles.design} data-view={selected}>
    <div className={styles.designVisual}>
      <div ref={images} className={styles.detailImages} data-animate={animate} data-in-view={inView} data-transparent={slides[selected].transparent}>
        {slides.map((slide,index)=><div key={slide.label} id={`detail-panel-${index}`} role="region" aria-labelledby={`detail-tab-${index}`} aria-hidden={selected!==index} className={styles.detailImage} data-active={selected===index} data-revealed={selected===index&&revealed} data-projection={slide.projection} data-character={index===2} data-video={!!slide.video} data-voice={index===1}>
          <div className={styles.detailProduct}>
            {slide.overview && !playingDemo && selected === index ? <Image className={styles.completeDevice} src={slide.overview} alt={slide.alt} fill sizes="(max-width:600px) 84vw, 42vw"/> : slide.video ? (selected===index && !cms.hidden(slide.video) && (movieIsImage ? <img data-cms-path={mediaFieldFor(slide.video)} src={cms.url(slide.video)} className={styles.characterMovie} style={{...cms.placement(slide.video),objectFit:"contain"}} alt={slide.alt}/> : <video data-cms-path={mediaFieldFor(slide.video)} style={cms.placement(slide.video)} ref={movie} className={styles.characterMovie} poster={slide.image} muted controls={false} controlsList="nodownload nofullscreen noremoteplayback" tabIndex={-1} loop={!slide.projection} playsInline disablePictureInPicture disableRemotePlayback preload="auto" aria-label={slide.alt}/>)) : <><Image className={styles.detailOriginal} src={slide.image} alt={slide.character?"":slide.alt} fill loading="eager" unoptimized={slide.transparent} sizes="(max-width:600px) 85vw, 70vw" onMediaReady={()=>markLoaded(slide.image)}/>
            {slide.alternative&&<Image className={styles.detailAlternative} src={slide.alternative} alt="" aria-hidden="true" fill loading="eager" unoptimized sizes="(max-width:600px) 85vw, 70vw" onMediaReady={()=>markLoaded(slide.alternative!)}/>}
            {slide.character&&<div className={styles.detailCharacter}><Image src={slide.character} alt={slide.alt} fill loading="eager" unoptimized sizes="(max-width:600px) 60vw, 40vw" onMediaReady={()=>markLoaded(slide.character!)}/></div>}</>}
          </div>
          {index===1&&<div className={styles.detailVoice} aria-label={c.speaks} aria-hidden={selected!==1 || !revealed}>
            {[c.bubble1, c.bubble2, c.bubble3].map((message,i)=><p key={message} className={styles.voiceBubble} style={{"--bubble-order":i} as CSSProperties}>{message}</p>)}
          </div>}
        </div>)}
      </div>
    </div>
    <div className={styles.designCopy}>
      <div className={styles.detailList} aria-label={c.details}>
        {slides.map((slide,index)=><div key={slide.label} className={styles.detailItem} style={{"--pill-letters":slide.label.length} as CSSProperties} data-open={expanded===index} data-motion={animate}>
          <button type="button" id={`detail-tab-${index}`} aria-label={expanded===index?`${c.collapse} ${slide.label}`:slide.label} aria-expanded={expanded===index} aria-controls={`detail-description-${index}`} onClick={event=>{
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
