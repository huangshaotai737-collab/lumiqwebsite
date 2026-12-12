"use client";

import {ProductSectionGuide, ProductSpecifications} from "@/components/ProductSectionGuide";

import {useEffect, useRef, useState, type CSSProperties} from "react";
import Image from "@/components/content/ContentImage";
import {trustedProductImages} from "@/lib/generated/platform/content-legacy-media";
import {useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle} from "lucide-react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useOlaCopy} from "./ola-copy";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import styles from "./OlaPreview.module.css";
import OlaDesignImages from "./OlaDesignImages";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import AddToCartButton from "@/components/cart/AddToCartButton";
import {useOlaCoverLayout} from "./useOlaCoverLayout";

gsap.registerPlugin(ScrollTrigger);

export default function OlaPreview() {
  const cms = useContentAdapter();
  const locale = cms.locale;
  const product = cms.snapshot.products.ola;
  const title = useTranslations("Pal");
  const cart = useCartCopy();
  const heroId = trustedProductImages.ola.slotId;
  const heroSlot = cms.slot(heroId);
  const assets = {
    olaHero:heroSlot.assetId || heroSlot.hidden ? heroSlot.url : "/assets/ola-detail/generated/ola-hero-b-original-cutout-20261119.png",
    detailVoice:cms.url("/assets/ola-detail/lighting-20261126/conversation-front-bright.png"),
    living:cms.url("/assets/ola-scenes-20261126/conversation-neutral.png"),
    background:cms.url("/assets/subpage-backgrounds-20260915/products.webp"),
    family:cms.url("/assets/ola-scenes-20261124/family-v2.webp"),
    conversation:cms.url("/assets/ola-scenes-20261124/conversation-v2.webp"),
    work:cms.url("/assets/ola-scenes-20261124/work-v2.webp"),
    reading:cms.url("/assets/ola-scenes-20261124/reading-v2.webp"),
  };
  const c = useOlaCopy();
  const prices = useTranslations("BrandPlans.hardware");
  const root = useRef<HTMLElement>(null);
  useOlaCoverLayout(root);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const rail = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const [scene,setScene] = useState(1);
  const sceneIndex = useRef(1);
  const scenes = [
    {image:assets.family,title:c.family,alt:c.familyAlt},
    {image:assets.conversation,title:c.dining,alt:c.diningAlt},
    {image:assets.work,title:c.work,alt:c.workAlt},
    {image:assets.reading,title:c.reading,alt:c.readingAlt},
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

  return <main ref={root} className={styles.page} lang={locale === "zh-hant" ? "zh-Hant" : locale} style={{"--pearl-image":`url("${assets.background}")`} as CSSProperties}>
    <div className={styles.progress} aria-hidden="true"><span data-reading-progress=""/></div>

    <section id="overview" className={styles.hero} aria-labelledby="ola-title">
      <a className={styles.back} href={`/${locale}/products`}><ArrowLeft size={20}/>{c.all}</a>
      <div className={styles.heroStage}>
        <figure className={styles.heroPortrait} data-hero-portrait="" data-cms-path={`media.${heroId}.assetId`}><Image src={assets.olaHero} width={1728} height={2304} alt={c.heroAlt} priority sizes="(max-width:900px) 80vw, 42vw"/></figure>
        <div className={styles.heroCopyGroup}>
        <div className={styles.heroHeading} data-hero-heading=""><p className={styles.productName} data-cms-path="products.ola.name">{product.name}</p>
          <h1 id="ola-title" data-cms-path={`messages.${locale}.Pal.titleBefore messages.${locale}.Pal.titleEm`}>
            <span data-cms-path={`messages.${locale}.Pal.titleBefore`}>{title("titleBefore")}</span><br/>
            <span data-cms-path={`messages.${locale}.Pal.titleEm`}>{title("titleEm")}</span>
          </h1></div>
        <div className={styles.heroPurchase} data-hero-purchase=""><div className={styles.price}><span data-cms-path={`messages.${locale}.BrandPlans.hardware.msrp`}>{prices("msrp")}</span><strong data-cms-path="products.ola.price.kind">{product.price.kind === "usd" ? `USD ${product.price.amount}` : cart.pending}</strong></div><AddToCartButton productId="ola" variant="buy-now" className={styles.primary}/></div>
        </div>
      </div>
      <a href="#design" className={styles.scrollCue} aria-label={c.explore}><ArrowDown size={17}/></a>
    </section>

    <ProductSectionGuide product="ola"/>
    <section id="design" className={styles.designChapter} aria-labelledby="design-title">
      <OlaDesignImages slides={[
        {overview:heroSlot.assetId || heroSlot.hidden ? assets.olaHero : cms.url("/assets/web/ola-hero-front.webp"),image:"/assets/ola-detail/projection-video-20261126/projection-final-1080-poster.png",video:"/assets/ola-detail/projection-video-20261126/projection-final-1080-transparent.webm",projection:true,label:c.projection,alt:c.projectionAlt},
        {image:assets.detailVoice,label:c.voice,alt:c.voiceAlt,transparent:true},
        {image:"/assets/ola-detail/character-composite-20261202/character-poster.png",video:"/assets/ola-detail/character-composite-20261202/character-rotation.webm",label:c.character,alt:c.characterAlt,transparent:true},
      ]}/>

    </section>

    <section id="conversation" className={styles.conversation} aria-labelledby="conversation-title">
      <div className={styles.conversationHeading}><p className={styles.eyebrow} data-scroll-copy="">{c.interaction}</p><h2 id="conversation-title" data-cms-path={`messages.${locale}.BrandOlaPage.conversationLine1 messages.${locale}.BrandOlaPage.conversationLine2`}><span data-cms-path={`messages.${locale}.BrandOlaPage.conversationLine1`}>{c.conversationLine1}</span>{locale === "en" && " "}<br className={styles.mobileBreak}/><span data-cms-path={`messages.${locale}.BrandOlaPage.conversationLine2`}>{c.conversationLine2}</span></h2></div>
      <div className={styles.conversationStage}>
        <figure className={styles.conversationPhoto}><Image src={assets.living} width={1448} height={1086} alt={c.conversationAlt} sizes="(max-width:900px) 60vw, 40vw"/></figure>
        <div className={styles.conversationConsole} data-reveal="">
          <div ref={chat} className={styles.chat} aria-live="polite" data-chat="" data-animate="true">
            <div className={styles.question}><MessageCircle size={16}/>{c.chat1}</div>
            <div className={styles.answer}>{c.chat2}</div>
            <div className={styles.question}><MessageCircle size={16}/>{c.chat3}</div>
          </div>
        </div>
      </div>
    </section>

    <section id="everyday" className={styles.everyday} aria-labelledby="everyday-title">
      <div className={styles.galleryHeading}><div><p className={styles.eyebrow} data-scroll-copy="">{c.sceneEyebrow}</p><h2 id="everyday-title" data-cms-path={`messages.${locale}.BrandOlaPage.sceneLine1 messages.${locale}.BrandOlaPage.sceneLine2`}><span data-cms-path={`messages.${locale}.BrandOlaPage.sceneLine1`}>{c.sceneLine1}</span>{locale === "en" && " "}<br className={styles.mobileBreak}/><span data-cms-path={`messages.${locale}.BrandOlaPage.sceneLine2`}>{c.sceneLine2}</span></h2></div></div>
      <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label={c.galleryAria} onKeyDown={event=>{if(event.key === "ArrowLeft" || event.key === "ArrowRight") {event.preventDefault();moveScene(event.key === "ArrowLeft" ? -1 : 1,false);}}}>
        {loopingScenes.map((item,index)=><article key={`${index}-${item.title}`} className={styles.scene} aria-hidden={index < scenes.length || index >= scenes.length * 2}><figure><Image src={item.image} alt={item.alt} width={1664} height={936} sizes="(max-width:900px) 94vw, (max-width:1739px) 72vw, 1248px"/></figure></article>)}
      </div>
      <div className={styles.galleryControls}><button type="button" aria-label={c.previous} onClick={event=>moveScene(-1,event.detail>0)}><ArrowLeft size={20}/></button><div className={styles.galleryStatus}><div className={styles.galleryProgress} aria-hidden="true"><span style={{width:`${100/scenes.length}%`,transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene+1}<span>/ {String(scenes.length).padStart(2,"0")}</span></span></div><button type="button" aria-label={c.next} onClick={event=>moveScene(1,event.detail>0)}><ArrowRight size={20}/></button></div>
    </section>

    <section id="olago" className={styles.pairing} aria-labelledby="pairing-title">
      <div className={styles.pairStage}>
        <div className={styles.pairHeading}><p className={styles.eyebrow} data-scroll-copy="">04 / LumiqOlaGo</p><h2 id="pairing-title" data-cms-path={`messages.${locale}.BrandOlaPage.pairLine1 messages.${locale}.BrandOlaPage.pairLine2`}><span data-cms-path={`messages.${locale}.BrandOlaPage.pairLine1`}>{c.pairLine1}</span><br/><span data-cms-path={`messages.${locale}.BrandOlaPage.pairLine2`}>{c.pairLine2}</span></h2><a className={styles.textLink} href={`/${locale}/products/ola-go`}>{c.meetGo}<ArrowUpRight size={17}/></a></div>
        <div className={styles.pairVisual} role="img" aria-label={c.pairAlt}>
          <canvas data-pair-canvas="" className={styles.pairMovie} width={1664} height={1248} aria-hidden="true"/>
          <Image className={styles.pairPoster} src="/assets/ola-detail/go-scroll-20261201/start.png" width={1664} height={1248} alt="" unoptimized/>
          <Image className={styles.pairStill} src="/assets/ola-detail/go-scroll-20261201/end.png" width={1664} height={1248} alt={c.goAlt} unoptimized/>
        </div>
        <div className={styles.pairFoot}><span><Check size={15}/>{c.included}</span></div>
      </div>
    </section>

    <ProductSpecifications product="ola"/>
  </main>;
}
