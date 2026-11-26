"use client";

import {useEffect, useRef, useState, type CSSProperties} from "react";
import Image from "next/image";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Check, MessageCircle} from "lucide-react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import styles from "./OlaPreview.module.css";
import OlaDesignImages from "./OlaDesignImages";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import AddToCartButton from "@/components/cart/AddToCartButton";

gsap.registerPlugin(ScrollTrigger);

type Assets = Record<"logoWhite"|"ola"|"olaHero"|"olaAngle"|"detailProjection"|"detailProjectionAlt"|"detailVoice"|"detailCharacter"|"detailCharacterAvatar"|"living"|"go"|"background"|"family"|"conversation"|"work"|"reading",string>;
const conversations = [
  {question:"今天過得怎麼樣？",answer:"想聊聊剛才發生的事。"},
  {question:"今天有什麼期待的事？",answer:"下午想去公園走一走。"},
  {question:"想從哪件事開始聊？",answer:"我想說說最近的一個新發現。"},
];

export default function OlaPreview({assets, locale, price}: {assets:Assets;locale:string;price:number}) {
  const root = useRef<HTMLElement>(null);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const rail = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [conversation,setConversation] = useState(0);
  const [scene,setScene] = useState(1);
  const sceneIndex = useRef(1);
  const [chatMotion,setChatMotion] = useState(true);
  const current = conversations[conversation];
  const waitlist = `/${locale}/prelaunch`;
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
    const pairMotion = gsap.context(() => {
      const timeline = gsap.timeline({scrollTrigger:{
        trigger:"#olago",
        start:()=>`top top+=${parseFloat(getComputedStyle(host).getPropertyValue("--nav-height"))+14}`,
        end:"bottom bottom",
        scrub:true,
        invalidateOnRefresh:true,
      }});
      timeline.to("[data-pair-ola]",{opacity:1,duration:.2,ease:"none"})
        .fromTo("[data-pair-ola]",{opacity:1},{opacity:0,duration:.35,ease:"none"},.2)
        .fromTo("[data-pair-go]",{opacity:0},{opacity:1,duration:.35,ease:"none"},.5)
        .to("[data-pair-go]",{opacity:1,duration:.15,ease:"none"},.85);
    },host);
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
      pairMotion.revert();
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
        {image:assets.detailProjection,alternative:assets.detailProjectionAlt,projection:true,label:"全息投影",alt:"從右前方近看 LumiqOla 金屬機身、攝像頭與玻璃罩內的角色",transparent:true},
        {image:assets.detailVoice,label:"對話",alt:"LumiqOla 機身、側邊控制與玻璃罩內的角色",transparent:true},
        {image:"/assets/ola-detail/video-20261126/character-poster.jpg",video:"/assets/ola-detail/video-20261126/character-rotation.mp4",label:"個人訂製形象",alt:"金髮二次元角色，黃背心、粉紅領結與藍紫裙裝",transparent:true},
      ]}/>
    </section>

    <section id="conversation" className={styles.conversation} aria-labelledby="conversation-title">
      <div className={styles.conversationHeading}><p className={styles.eyebrow} data-scroll-copy="">02 / 互動方式</p><h2 id="conversation-title">用語音，<br className={styles.mobileBreak}/>與角色對話。</h2></div>
      <div className={styles.conversationStage}>
        <figure className={styles.conversationPhoto}><Image src={assets.living} width={1448} height={1086} alt="成人在溫暖的客廳裡，和桌邊的 LumiqOla 聊天" sizes="(max-width:900px) 60vw, 40vw"/></figure>
        <div className={styles.conversationConsole} data-reveal="">
          <div className={styles.consoleHeading}><AudioLines size={17}/><span>LumiqOla</span><span>日常對話</span></div>
          <div ref={chat} className={styles.chat} aria-live="polite" data-chat="" data-animate={chatMotion}><div key={`${conversation}-question`} className={styles.question}><MessageCircle size={16}/>{current.question}</div><div key={`${conversation}-answer`} className={styles.answer}>{current.answer}</div></div>
          <div className={styles.voiceRow}><span className={styles.wave} aria-hidden="true">{[8,13,21,31,17,37,28,44,23,35,17,28,39,19,29,43,25,17,31,12,23,15,9].map((height,index)=><i key={index} style={{height}}/>)}</span><button onClick={event=>{setChatMotion(event.detail>0);setConversation((conversation+1)%conversations.length);}}>換個話題<ArrowRight size={15}/></button></div>
        </div>
      </div>
    </section>

    <section id="everyday" className={styles.everyday} aria-labelledby="everyday-title">
      <div className={styles.galleryHeading}><div><p className={styles.eyebrow} data-scroll-copy="">03 / 使用場景</p><h2 id="everyday-title">適用多種<br className={styles.mobileBreak}/>居家場景。</h2></div></div>
      <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label="日常陪伴場景，橫向滑動查看更多" onKeyDown={event=>{if(event.key === "ArrowLeft" || event.key === "ArrowRight") {event.preventDefault();moveScene(event.key === "ArrowLeft" ? -1 : 1,false);}}}>
        {loopingScenes.map((item,index)=><article key={`${index}-${item.title}`} className={styles.scene} aria-hidden={index < scenes.length || index >= scenes.length * 2}><figure><Image src={item.image} alt={item.alt} width={1664} height={936} sizes="(max-width:900px) 94vw, (max-width:1739px) 60vw, 1040px"/></figure></article>)}
      </div>
      <div className={styles.galleryControls}><div className={styles.galleryProgress} aria-hidden="true"><span style={{width:`${100/scenes.length}%`,transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene+1}<span>/ {String(scenes.length).padStart(2,"0")}</span></span><button aria-label="上一個生活場景" onClick={event=>moveScene(-1,event.detail>0)}><ArrowLeft size={20}/></button><button aria-label="下一個生活場景" onClick={event=>moveScene(1,event.detail>0)}><ArrowRight size={20}/></button></div>
    </section>

    <section id="olago" className={styles.pairing} aria-labelledby="pairing-title">
      <div className={styles.pairStage}>
        <div className={styles.pairHeading}><p className={styles.eyebrow} data-scroll-copy="">04 / LumiqOlaGo</p><h2 id="pairing-title">隨身攜帶，<br/>方便出門。</h2><a className={styles.textLink} href={`/${locale}/products/ola-go`}>了解 LumiqOlaGo<ArrowUpRight size={17}/></a></div>
        <div className={styles.pairVisual} role="img" aria-label="LumiqOla 主機底座與可獨立攜帶的 OlaGo 圓盤">
          <figure className={styles.pairOla} data-pair-ola="" aria-hidden="true"><Image src={assets.ola} width={1800} height={2411} alt="" sizes="(max-width:900px) 210vw, (max-width:1180px) and (orientation:portrait) 210vw, 76vw"/></figure>
          <figure className={styles.pairGo} data-pair-go="" aria-hidden="true"><Image src={assets.go} width={1254} height={1254} alt="" sizes="(max-width:900px) 76vw, (max-width:1180px) and (orientation:portrait) 76vw, 40vw"/></figure>
        </div>
        <div className={styles.pairFoot}><span><Check size={15}/>隨 LumiqOla 提供</span></div>
      </div>
    </section>

    <section id="reserve" className={styles.reserve} aria-labelledby="reserve-title">
      <div className={styles.reserveTop}><div><p className={styles.eyebrow} data-scroll-copy="">LumiqOla</p><h2 id="reserve-title">加入產品<br/>候補名單。</h2><p className={styles.body} data-scroll-copy="">接收開放訂購通知與產品消息。</p></div><div className={styles.reserveAction}><p className={styles.reservePrice}><span>建議售價</span><strong>USD {price}</strong><small>VIP 起價 USD 539</small></p><a href={waitlist} className={styles.primary}>加入候補名單<ArrowUpRight size={17}/></a><p className={styles.reserveNote} data-scroll-copy="">上市前預覽 · 供貨與配送資訊將於開放訂購時公布。</p></div></div>
      <footer className={styles.footer}><a href={`/${locale}`} aria-label="LUMIQ 首頁"><Image src={assets.logoWhite} width={120} height={40} alt="LUMIQ Studio"/></a><a href={`/${locale}/products`}>所有產品<ArrowUpRight size={14}/></a><a href={`/${locale}/faq`}>常見問題</a></footer>
    </section>
  </main>;
}
