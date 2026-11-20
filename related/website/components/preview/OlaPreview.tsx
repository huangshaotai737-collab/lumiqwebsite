"use client";

import {useEffect, useRef, useState, type CSSProperties, type MouseEvent} from "react";
import Image from "next/image";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Check, MessageCircle} from "lucide-react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import styles from "./OlaPreview.module.css";
import OlaDesignImages from "./OlaDesignImages";

gsap.registerPlugin(ScrollTrigger);

type Assets = Record<"logoWhite"|"ola"|"olaHero"|"olaAngle"|"detailProjection"|"detailVoice"|"detailCharacter"|"living"|"go"|"background"|"family"|"conversation"|"work"|"reading",string>;
const conversations = [
  {question:"今天過得怎麼樣？",answer:"想聊聊剛才發生的事。",note:"聊聊今天，也聊聊心裡的小事。"},
  {question:"今天有什麼期待的事？",answer:"下午想去公園走一走。",note:"一個話題，就能打開日常的對話。"},
  {question:"想從哪件事開始聊？",answer:"我想說說最近的一個新發現。",note:"和熟悉的角色，慢慢聊下去。"},
];

export default function OlaPreview({assets, locale, price}: {assets:Assets;locale:string;price:number}) {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [conversation,setConversation] = useState(0);
  const [scene,setScene] = useState(0);
  const [chatMotion,setChatMotion] = useState(true);
  const current = conversations[conversation];
  const waitlist = `/${locale}/prelaunch`;
  const scenes = [
    {image:assets.family,title:"讓相聚，多一點話題。",label:"一起聊聊",body:"和家人坐下來，分享今天發生的事。"},
    {image:assets.conversation,title:"日常的小事，都值得聊。",label:"日常對話",body:"餐桌邊、午後時，和熟悉的角色說說話。"},
    {image:assets.work,title:"專注時，也有陪伴。",label:"工作日常",body:"忙完手邊的事，和熟悉的角色聊兩句。"},
    {image:assets.reading,title:"留一點時間，慢慢讀。",label:"片刻放鬆",body:"翻幾頁書，享受有人陪著的安靜。"},
  ];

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
    const updateScene = () => {
      const first = gallery.children[0] as HTMLElement;
      const next = gallery.children[1] as HTMLElement;
      const index = Math.round(gallery.scrollLeft / (next.offsetLeft - first.offsetLeft));
      setScene(Math.max(0,Math.min(gallery.children.length - 1,index)));
    };
    const layoutResize = new ResizeObserver(() => {
      updateScene();
      ScrollTrigger.refresh();
    });
    layoutResize.observe(gallery);
    layoutResize.observe(host);
    gallery.addEventListener("scroll",updateScene,{passive:true});
    const media = gsap.matchMedia();
    media.add("(min-width:901px) and (prefers-reduced-motion:no-preference)", () => {
      const context = gsap.context(() => {
        gsap.to("[data-hero-portrait]",{y:32,scale:1.035,ease:"none",scrollTrigger:{trigger:"#overview",start:"top top",end:"bottom top",scrub:.7}});
        gsap.fromTo("[data-pair-ola]",{x:20},{x:-34,ease:"none",scrollTrigger:{trigger:"#olago",start:"top 85%",end:"bottom 25%",scrub:.7}});
        gsap.fromTo("[data-pair-go]",{x:-30,rotation:-9},{x:32,rotation:0,ease:"none",scrollTrigger:{trigger:"#olago",start:"top 85%",end:"bottom 25%",scrub:.7}});
      },host);
      return ()=>context.revert();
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
      media.revert();
      window.removeEventListener("scroll",updateProgress);
    };
  },[]);

  function moveScene(index:number,event:MouseEvent<HTMLButtonElement>) {
    const target = rail.current!.children[index] as HTMLElement;
    const first = rail.current!.children[0] as HTMLElement;
    rail.current!.scrollTo({left:target.offsetLeft-first.offsetLeft,
      behavior:event.detail && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth":"instant"});
  }

  return <main ref={root} className={styles.page} lang="zh-Hant" style={{"--pearl-image":`url("${assets.background}")`} as CSSProperties}>
    <div className={styles.progress} aria-hidden="true"><span data-reading-progress=""/></div>

    <section id="overview" className={styles.hero} aria-labelledby="ola-title">
      <a className={styles.back} href={`/${locale}/products`}><ArrowLeft size={14}/>所有產品</a>
      <div className={styles.heroStage}>
        <figure className={styles.heroPortrait} data-hero-portrait=""><Image src={assets.olaHero} width={1728} height={2304} alt="LumiqOla 香檳金主機與虛擬角色" priority sizes="(max-width:600px) 90vw, (max-width:900px) 48vw, 44vw"/></figure>
        <div className={styles.heroInfo}>
          <div className={styles.heroHeading}><p className={styles.productName}>LumiqOla</p><h1 id="ola-title">把陪伴，<br/>放進日常。</h1></div>
          <p className={styles.heroAside}><span>全息陪伴裝置</span>為成人與長輩的日常而設計。</p>
          <div className={styles.heroPurchase}><div className={styles.price}><span>建議售價</span><strong>USD {price}</strong><small><span>VIP 起價</span>USD 539</small></div><a href={waitlist} className={styles.primary}>加入候補名單<ArrowUpRight size={15}/></a></div>
        </div>
      </div>
      <a href="#design" className={styles.scrollCue} aria-label="探索產品細節"><ArrowDown size={17}/></a>
    </section>

    <section id="design" className={styles.designChapter} aria-labelledby="design-title">
      <OlaDesignImages slides={[
        {image:assets.detailProjection,label:"角色投影",title:"看清角色的表情與動作。",body:"角色顯示在透明玻璃罩內，搭配香檳金金屬邊框。",alt:"LumiqOla 香檳金金屬機身、透明玻璃罩與金髮角色",transparent:true},
        {image:assets.detailVoice,label:"語音互動",title:"想聊什麼，直接說。",body:"用語音和角色對話，分享今天的事，也可以隨口問個問題。",alt:"LumiqOla 正面機身、攝像頭與玻璃罩內的金髮角色",transparent:true},
        {image:assets.detailCharacter,label:"自訂角色",title:"換上你喜歡的角色。",body:"你可以選擇喜歡的角色外觀，為裝置換上不同人物。",alt:"LumiqOla 金髮角色的獨立全身圖片",transparent:true},
      ]}/>
    </section>

    <section id="conversation" className={styles.conversation} aria-labelledby="conversation-title">
      <div className={styles.conversationHeading} data-reveal=""><p className={styles.eyebrow}>02 / 對話，從這裡開始</p><h2 id="conversation-title">和熟悉的角色，<br className={styles.mobileBreak}/>聊聊今天。</h2><p className={styles.body}>說說今天發生的事，也說說那些一閃而過的念頭。</p></div>
      <div className={styles.conversationStage}>
        <figure className={styles.conversationPhoto}><Image src={assets.living} width={1448} height={1086} alt="成人在溫暖的客廳裡，和桌邊的 LumiqOla 聊天" sizes="(max-width:900px) 90vw, 960px"/><figcaption>客廳的一角，留給一段輕鬆的對話。</figcaption></figure>
        <div className={styles.conversationConsole} data-reveal="">
          <div className={styles.consoleHeading}><AudioLines size={17}/><span>LumiqOla</span><span>日常對話</span></div>
          <div ref={chat} className={styles.chat} aria-live="polite" data-chat="" data-animate={chatMotion}><div key={`${conversation}-question`} className={styles.question}><MessageCircle size={16}/>{current.question}</div><div key={`${conversation}-answer`} className={styles.answer}>{current.answer}</div></div>
          <div className={styles.voiceRow}><span className={styles.wave} aria-hidden="true">{[8,13,21,31,17,37,28,44,23,35,17,28,39,19,29,43,25,17,31,12,23,15,9].map((height,index)=><i key={index} style={{height}}/>)}</span><button onClick={event=>{setChatMotion(event.detail>0);setConversation((conversation+1)%conversations.length);}}>換個話題<ArrowRight size={15}/></button></div>
          <p className={styles.chatNote}>{current.note}</p>
        </div>
      </div>
    </section>

    <section id="everyday" className={styles.everyday} aria-labelledby="everyday-title">
      <div className={styles.galleryHeading} data-reveal=""><div><p className={styles.eyebrow}>03 / 你的生活節奏</p><h2 id="everyday-title">陪你，<br className={styles.mobileBreak}/>過好每個日常。</h2></div><p className={styles.body}>餐桌旁、午後的客廳，<br/>讓陪伴融入熟悉的生活。</p></div>
      <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label="日常陪伴場景，橫向滑動查看更多">
        {scenes.map((item,index)=><article key={item.label} className={styles.scene}><figure><Image src={item.image} alt={item.title} width={1448} height={1086} sizes="(max-width:700px) 84vw, 760px"/><span className={styles.sceneLabel}>{item.label}</span></figure><div className={styles.sceneCaption}><span>0{index+1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></div></article>)}
      </div>
      <div className={styles.galleryControls}><div className={styles.galleryProgress} aria-hidden="true"><span style={{width:`${100/scenes.length}%`,transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene+1}<span>/ {String(scenes.length).padStart(2,"0")}</span></span><button disabled={scene===0} aria-label="上一個生活場景" onClick={event=>moveScene(scene-1,event)}><ArrowLeft size={20}/></button><button disabled={scene===scenes.length-1} aria-label="下一個生活場景" onClick={event=>moveScene(scene+1,event)}><ArrowRight size={20}/></button></div>
    </section>

    <section id="olago" className={styles.pairing} aria-labelledby="pairing-title">
      <div className={styles.pairHeading} data-reveal=""><p className={styles.eyebrow}>04 / 隨行的陪伴</p><h2 id="pairing-title">在家聊。<br/>出門，也帶著。</h2><p className={styles.body}>LumiqOlaGo，隨每台 LumiqOla 提供。<br/>把熟悉的角色，帶進身邊的小小圓盤。</p><a className={styles.textLink} href={`/${locale}/products/ola-go`}>認識 LumiqOlaGo<ArrowUpRight size={17}/></a></div>
      <div className={styles.pairVisual}><div className={styles.pairOrbit} aria-hidden="true"/><figure className={styles.pairOla} data-pair-ola=""><Image src={assets.ola} width={1800} height={2411} alt="在家的 LumiqOla" sizes="(max-width:700px) 40vw, 340px"/></figure><figure className={styles.pairGo} data-pair-go=""><Image src={assets.go} width={1254} height={1254} alt="可隨身攜帶的 LumiqOlaGo 圓盤" sizes="(max-width:700px) 60vw, 480px"/></figure><span className={styles.pairLabel}>LumiqOla<span>+</span>LumiqOlaGo</span></div>
      <div className={styles.pairFoot}><span><Check size={15}/>隨 LumiqOla 提供</span><span>熟悉的角色，延續日常對話。</span></div>
    </section>

    <section id="reserve" className={styles.reserve} aria-labelledby="reserve-title">
      <div className={styles.reserveTop} data-reveal=""><div><p className={styles.eyebrow}>LumiqOla</p><h2 id="reserve-title">讓每一天，<br/>多一點陪伴。</h2><p className={styles.body}>加入候補名單，<br/>接收開放訂購與產品的最新消息。</p></div><div className={styles.reserveAction}><p className={styles.reservePrice}><span>建議售價</span><strong>USD {price}</strong><small>VIP 起價 USD 539</small></p><a href={waitlist} className={styles.primary}>加入候補名單<ArrowUpRight size={17}/></a><p className={styles.reserveNote}>上市前預覽 · 供貨與配送資訊將於開放訂購時公布。</p></div></div>
      <footer className={styles.footer}><a href={`/${locale}`} aria-label="LUMIQ 首頁"><Image src={assets.logoWhite} width={120} height={40} alt="LUMIQ Studio"/></a><p>讓貼心創新，走進生活。</p><a href={`/${locale}/products`}>探索所有產品<ArrowUpRight size={14}/></a><a href={`/${locale}/faq`}>常見問題</a></footer>
    </section>
  </main>;
}
