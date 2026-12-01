"use client";

import {useEffect, useRef, useState, type CSSProperties} from "react";
import Image from "next/image";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle} from "lucide-react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import styles from "./OlaPreview.module.css";
import OlaDesignImages from "./OlaDesignImages";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import AddToCartButton from "@/components/cart/AddToCartButton";

gsap.registerPlugin(ScrollTrigger);

type Assets = Record<"ola"|"olaHero"|"olaAngle"|"detailProjection"|"detailProjectionAlt"|"detailVoice"|"detailCharacter"|"detailCharacterAvatar"|"living"|"go"|"background"|"family"|"conversation"|"work"|"reading",string>;
export default function OlaPreview({assets, locale, price}: {assets:Assets;locale:string;price:number}) {
  const root = useRef<HTMLElement>(null);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const rail = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [scene,setScene] = useState(1);
  const sceneIndex = useRef(1);
  const scenes = [
    {image:assets.family,title:"家庭交流",alt:"成人與長輩在客廳使用 LumiqOla"},
    {image:assets.conversation,title:"餐桌使用",alt:"在餐桌旁使用 LumiqOla"},
    {image:assets.work,title:"居家辦公",alt:"LumiqOla 擺放在工作桌上"},
    {image:assets.reading,title:"閱讀陪伴",alt:"LumiqOla 擺放在閱讀空間"},
  ];

  const loopingScenes = [scenes,scenes,scenes].flat();

  useEffect(() => {
    const host = root.current!;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible","");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    host.querySelectorAll("[data-reveal]").forEach(el=>observer.observe(el));
    const chatObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        chat.current!.dataset.ready = "";
        chatObserver.disconnect();
      }
    },{threshold:.65});
    chatObserver.observe(chat.current!);
    host.dataset.motion = "";
    const gallery = rail.current!;
    const count = 4;
    const cardStep = () => (gallery.children[1] as HTMLElement).offsetLeft - (gallery.children[0] as HTMLElement).offsetLeft;
    const centerOffset = () => (gallery.clientWidth - (gallery.children[0] as HTMLElement).offsetWidth) / 2;
    const updateScene = () => {
      const index = Math.round((gallery.scrollLeft + centerOffset()) / cardStep());
      sceneIndex.current = ((index % count) + count) % count;
      setScene(sceneIndex.current);
    };
    const settleScene = () => {
      const step = cardStep();
      const index = Math.round((gallery.scrollLeft + centerOffset()) / step);
      if (index < count || index >= count * 2) {
        gallery.scrollTo({left:(count + sceneIndex.current) * step - centerOffset(),behavior:"instant"});
      }
    };
    const layoutResize = new ResizeObserver(() => {
      gallery.scrollTo({left:(count + sceneIndex.current) * cardStep() - centerOffset(),behavior:"instant"});
      ScrollTrigger.refresh();
    });
    layoutResize.observe(gallery);
    layoutResize.observe(host);
    gallery.addEventListener("scroll",updateScene,{passive:true});
    gallery.addEventListener("scrollend",settleScene);
    const media = gsap.matchMedia();
    media.add({
      desktop:"(min-width:901px)",
      mobile:"(max-width:1180px) and (orientation:portrait) and (pointer:coarse), (max-width:960px) and (max-height:500px) and (pointer:coarse)",
      motion:"(prefers-reduced-motion:no-preference)",
    }, ({conditions}) => {
      if (!conditions!.desktop || conditions!.mobile || !conditions!.motion) return;
      const context = gsap.context(() => {
        gsap.to("[data-hero-portrait]",{y:32,scale:1.035,ease:"none",scrollTrigger:{trigger:"#overview",start:"top top",end:"bottom top",scrub:.7}});
      },host);
      return ()=>context.revert();
    });
    const pairCanvas = host.querySelector<HTMLCanvasElement>("[data-pair-canvas]")!;
    const pairMedia = gsap.matchMedia();
    pairMedia.add("(prefers-reduced-motion: no-preference)", () => {
      const context = pairCanvas.getContext("2d")!;
      const frames = new Map<number, ImageBitmap>();
      const sources = new Map<number, Promise<Blob>>();
      const decoding = new Set<number>();
      const playhead = {frame:0};
      let targetFrame = 0;
      let active = false;
      let disposed = false;
      const source = (index:number) => {
        if (!sources.has(index)) sources.set(index, fetch(`/assets/ola-detail/go-scroll-20261201/frames/${String(index).padStart(3,"0")}.webp`).then(response => response.blob()));
        return sources.get(index)!;
      };
      const draw = () => {
        const frame = frames.get(targetFrame);
        if (!frame) return;
        context.clearRect(0,0,1664,1248);
        context.drawImage(frame,0,0);
        pairCanvas.dataset.ready = "";
      };
      const prepare = () => {
        // Keep only nearby decoded frames; compressed sources stay cached for reversal.
        for (const [index,frame] of frames) {
          if (Math.abs(index-targetFrame)>6) { frame.close(); frames.delete(index); }
        }
        for (let offset=0;offset<=4;offset++) {
          for (const index of offset ? [targetFrame+offset,targetFrame-offset] : [targetFrame]) {
            if (index<0 || index>96 || frames.has(index) || decoding.has(index)) continue;
            decoding.add(index);
            void source(index).then(blob=>createImageBitmap(blob)).then(frame=>{
              decoding.delete(index);
              if (disposed || Math.abs(index-targetFrame)>6) { frame.close(); return; }
              frames.set(index,frame);
              if (index===targetFrame) draw();
            });
          }
        }
      };
      const section = host.querySelector("#olago")!;
      const preload = new IntersectionObserver(entries=>{
        if (!entries.some(entry=>entry.isIntersecting)) return;
        active = true;
        prepare();
        for (let index=0;index<97;index++) void source(index);
        preload.disconnect();
      },{rootMargin:"100% 0px"});
      preload.observe(section);
      const motion = gsap.to(playhead,{
        frame:96,
        ease:"none",
        scrollTrigger:{
          trigger:section,
          start:"top top",
          end:"bottom bottom",
          scrub:.2,
          invalidateOnRefresh:true,
        },
        onUpdate:()=>{
          const frame = Math.round(playhead.frame);
          if (frame===targetFrame) return;
          targetFrame = frame;
          if (active) { draw(); prepare(); }
        },
      });
      return () => {
        disposed = true;
        preload.disconnect();
        motion.scrollTrigger?.kill();
        motion.kill();
        frames.forEach(frame=>frame.close());
      };
    });
    const progress = host.querySelector<HTMLElement>("[data-reading-progress]")!;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    window.addEventListener("scroll",updateProgress,{passive:true});
    updateProgress();
    return () => {
      observer.disconnect();
      chatObserver.disconnect();
      layoutResize.disconnect();
      gallery.removeEventListener("scroll",updateScene);
      gallery.removeEventListener("scrollend",settleScene);
      media.revert();
      pairMedia.revert();
      window.removeEventListener("scroll",updateProgress);
    };
  },[]);

  function moveScene(direction:number,animate:boolean) {
    const gallery = rail.current!;
    const first = gallery.children[0] as HTMLElement;
    const step = (gallery.children[1] as HTMLElement).offsetLeft - first.offsetLeft;
    const offset = (gallery.clientWidth - first.offsetWidth) / 2;
    const index = Math.round((gallery.scrollLeft + offset) / step);
    gallery.scrollTo({left:(index + direction) * step - offset,
      behavior:animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth":"instant"});
  }

  return <main ref={root} className={styles.page} lang="zh-Hant" style={{"--pearl-image":`url("${assets.background}")`} as CSSProperties}>
    <div className={styles.progress} aria-hidden="true"><span data-reading-progress=""/></div>

    <section id="overview" className={styles.hero} aria-labelledby="ola-title">
      <a className={styles.back} href={`/${locale}/products`}><ArrowLeft size={20}/>所有產品</a>
      <div className={styles.heroStage}>
        <div className={styles.heroHeading}><p className={styles.productName}>LumiqOla</p><h1 id="ola-title">全息 AI<br/>陪伴裝置。</h1></div>
        <figure className={styles.heroPortrait} data-hero-portrait=""><Image src={assets.olaHero} width={1728} height={2304} alt="LumiqOla 香檳金主機與虛擬角色" priority sizes="(max-width:900px) 80vw, 42vw"/></figure>
        <div className={styles.heroPurchase}><div className={styles.price}><span>建議售價</span><strong>USD {price}</strong></div><div className={styles.price}><span>VIP 起價</span><strong>USD 539</strong></div><AddToCartButton productId="ola" variant="buy-now" className={styles.primary}/></div>
      </div>
      <a href="#design" className={styles.scrollCue} aria-label="探索產品細節"><ArrowDown size={17}/></a>
    </section>

    <section id="design" className={styles.designChapter} aria-labelledby="design-title">
      <OlaDesignImages slides={[
        {image:"/assets/ola-detail/projection-video-20261126/projection-final-1080-poster.png",video:"/assets/ola-detail/projection-video-20261126/projection-final-1080-transparent.webm",projection:true,label:"全息投影",alt:"LumiqOla 暗艙中的角色逐漸顯現，鏡頭環繞展示玻璃艙"},
        {image:assets.detailVoice,label:"對話",alt:"LumiqOla 機身、側邊控制與玻璃罩內的角色",transparent:true},
        {image:"/assets/ola-detail/video-20261126/character-poster.jpg",video:"/assets/ola-detail/video-20261126/character-rotation.mp4",label:"個人訂製形象",alt:"金髮二次元角色，黃背心、粉紅領結與藍紫裙裝",transparent:true},
      ]}/>
    </section>

    <section id="conversation" className={styles.conversation} aria-labelledby="conversation-title">
      <div className={styles.conversationHeading}><p className={styles.eyebrow} data-scroll-copy="">02 / 互動方式</p><h2 id="conversation-title">用語音，<br className={styles.mobileBreak}/>與角色對話。</h2></div>
      <div className={styles.conversationStage}>
        <figure className={styles.conversationPhoto}><Image src={assets.living} width={1448} height={1086} alt="成人在溫暖的客廳裡，和桌邊的 LumiqOla 聊天" sizes="(max-width:900px) 60vw, 40vw"/></figure>
        <div className={styles.conversationConsole} data-reveal="">
          <div ref={chat} className={styles.chat} aria-live="polite" data-chat="" data-animate="true">
            <div className={styles.question}><MessageCircle size={16}/>今天有什麼期待的事？想出去走走，還是待在家裡聊聊天？</div>
            <div className={styles.answer}>下午想去公園走一走。</div>
            <div className={styles.question}><MessageCircle size={16}/>那就慢慢走，不用趕。路上看到什麼有趣的，回來也跟我說說吧。</div>
          </div>
        </div>
      </div>
    </section>

    <section id="everyday" className={styles.everyday} aria-labelledby="everyday-title">
      <div className={styles.galleryHeading}><div><p className={styles.eyebrow} data-scroll-copy="">03 / 使用場景</p><h2 id="everyday-title">適用多種<br className={styles.mobileBreak}/>居家場景。</h2></div></div>
      <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label="日常陪伴場景，橫向滑動查看更多" onKeyDown={event=>{if(event.key === "ArrowLeft" || event.key === "ArrowRight") {event.preventDefault();moveScene(event.key === "ArrowLeft" ? -1 : 1,false);}}}>
        {loopingScenes.map((item,index)=><article key={`${index}-${item.title}`} className={styles.scene} aria-hidden={index < scenes.length || index >= scenes.length * 2}><figure><Image src={item.image} alt={item.alt} width={1664} height={936} sizes="(max-width:900px) 94vw, (max-width:1739px) 72vw, 1248px"/></figure></article>)}
      </div>
      <div className={styles.galleryControls}><div className={styles.galleryProgress} aria-hidden="true"><span style={{width:`${100/scenes.length}%`,transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene+1}<span>/ {String(scenes.length).padStart(2,"0")}</span></span><button aria-label="上一個生活場景" onClick={event=>moveScene(-1,event.detail>0)}><ArrowLeft size={20}/></button><button aria-label="下一個生活場景" onClick={event=>moveScene(1,event.detail>0)}><ArrowRight size={20}/></button></div>
    </section>

    <section id="olago" className={styles.pairing} aria-labelledby="pairing-title">
      <div className={styles.pairStage}>
        <div className={styles.pairHeading}><p className={styles.eyebrow} data-scroll-copy="">04 / LumiqOlaGo</p><h2 id="pairing-title">隨身攜帶，<br/>方便出門。</h2><a className={styles.textLink} href={`/${locale}/products/ola-go`}>了解 LumiqOlaGo<ArrowUpRight size={17}/></a></div>
        <div className={styles.pairVisual} role="img" aria-label="LumiqOla 主機底座與可獨立攜帶的 OlaGo 圓盤">
          <canvas data-pair-canvas="" className={styles.pairMovie} width={1664} height={1248} aria-hidden="true"/>
          <Image className={styles.pairPoster} src="/assets/ola-detail/go-scroll-20261201/start.png" width={1664} height={1248} alt="" unoptimized/>
          <Image className={styles.pairStill} src="/assets/ola-detail/go-scroll-20261201/end.png" width={1664} height={1248} alt="可獨立攜帶的 OlaGo 圓盤" unoptimized/>
        </div>
        <div className={styles.pairFoot}><span><Check size={15}/>隨 LumiqOla 提供</span></div>
      </div>
    </section>

  </main>;
}
