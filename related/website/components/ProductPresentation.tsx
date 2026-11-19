"use client";

import {useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Heading from "@/components/Heading";
import Image from "@/components/content/ContentImage";
import {Link} from "@/i18n/navigation";
import type {ProductVisual} from "@/components/ProductFeatureSection";
import styles from "./ProductPresentation.module.css";

gsap.registerPlugin(ScrollTrigger);

/** Native scrolling controls the product stage; no wheel listeners or scroll locks. */
export function ProductPageFrame({slug, accent, children}: {slug:string; accent:string; children:ReactNode}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-product-chapter]", root.current).forEach(chapter => {
          gsap.from(chapter.querySelector("[data-product-heading]"), {
            y:28, opacity:.3, duration:.8, ease:"power3.out",
            scrollTrigger:{trigger:chapter, start:"top 88%", once:true},
          });
          const visual = chapter.querySelector("[data-product-visual]");
          if (visual) gsap.fromTo(visual, {y:24}, {y:-24, ease:"none", scrollTrigger:{trigger:chapter, start:"top bottom", end:"bottom top", scrub:.6}});
        });
      });
      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const hero = root.current!.querySelector("[data-product-hero]");
        const timeline = gsap.timeline({scrollTrigger:{trigger:hero, start:"top top", end:"bottom bottom", scrub:.7}});
        timeline.to("[data-hero-copy]", {y:-38, opacity:0, duration:.6}, .15)
          .to("[data-hero-product]", {scale:1.1, y:-18, duration:1, ease:"none"}, 0)
          .fromTo("[data-hero-highlights]", {y:16, opacity:0}, {y:0, opacity:1, duration:.35}, .6);
      });
    }, root);
    return () => {media.revert();context.revert();};
  }, []);

  return <main ref={root} className={`product-detail-light pd-${slug} ${styles.root}`} style={{"--product-accent":accent} as CSSProperties} data-product-presentation="">
    {children}
  </main>;
}

export function ProductHero({name, title, image, backLabel, actions, options, highlights=[], preservePunctuation}: {
  name:string; title:string; image:ProductVisual; backLabel:string; actions:ReactNode; options?:ReactNode; highlights?:string[]; preservePunctuation?:boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const host = stage.current!;
    const figure = host.querySelector<HTMLElement>("[data-hero-product]")!;
    const img = figure.querySelector("img");
    if (!img) return;
    const slot = host.querySelector<HTMLElement>("[data-hero-actions-slot]")!;
    const controls = slot.firstElementChild as HTMLElement;
    const desktop = window.matchMedia("(min-width:1200px) and (min-aspect-ratio:6/5)");
    let bounds: {right:number;bottom:number} | undefined;
    let slotHeight = 0;
    const position = () => {
      if (!desktop.matches) { delete host.dataset.sideReady; slotHeight = 0; return; }
      if (!bounds) return;
      if (!slotHeight) slotHeight = slot.getBoundingClientRect().height;
      host.style.setProperty("--hero-action-slot-height", `${slotHeight}px`);
      const scale = Math.min(figure.offsetWidth / img.naturalWidth, figure.offsetHeight / img.naturalHeight);
      const width = img.naturalWidth * scale, height = img.naturalHeight * scale;
      const right = figure.offsetLeft + (figure.offsetWidth - width) / 2 + bounds.right * width;
      const bottom = figure.offsetTop + (figure.offsetHeight - height) / 2 + bounds.bottom * height;
      const left = Math.min(right + 80, host.clientWidth - 178);
      host.style.setProperty("--hero-action-left", `${left}px`);
      host.style.setProperty("--hero-action-width", `${host.clientWidth - left - 32}px`);
      host.dataset.sideReady = "";
      // Ola's existing 40px container inset, adjusted for its transparent image margin.
      const referenceHeight = figure.offsetHeight - (79.2 - slotHeight);
      const bottomInset = 40 - referenceHeight * (104 / 2411);
      host.style.setProperty("--hero-action-top", `${bottom - bottomInset - controls.getBoundingClientRect().height}px`);
    };
    const readImageBounds = () => {
      if (!img.naturalWidth) return;
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const context = canvas.getContext("2d")!;
      context.drawImage(img, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let right = 0, bottom = 0;
      for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
        if (pixels[(y * canvas.width + x) * 4 + 3] > 128) { right = Math.max(right, x + 1); bottom = Math.max(bottom, y + 1); }
      }
      bounds = {right:right / canvas.width, bottom:bottom / canvas.height};
      position();
    };
    const observer = new ResizeObserver(position);
    observer.observe(host); observer.observe(figure); observer.observe(controls);
    img.addEventListener("load", readImageBounds);
    desktop.addEventListener("change", position);
    if (img.complete) readImageBounds();
    return () => { observer.disconnect(); img.removeEventListener("load", readImageBounds); desktop.removeEventListener("change", position); };
  }, [image.src]);
  return <section className={styles.hero} data-product-hero="" aria-labelledby="product-title">
    <Link href="/products" className={styles.back}>{backLabel}</Link>
    <div ref={stage} className={styles.heroStage}>
      <header className={styles.heroCopy} data-hero-copy="">
        <p className={styles.productName}>{name}</p>
        <Heading as="h1" id="product-title" className={styles.heroTitle} preservePunctuation={preservePunctuation}><span className={styles.srOnly}>{name} — </span>{title}</Heading>
      </header>
      <figure className={styles.heroProduct} data-hero-product="">
        <Image src={image.src} alt={image.alt} width={1600} height={1200} sizes="(max-width: 700px) 100vw, 80vw" loading="eager" fetchPriority="high" unoptimized={image.unoptimized} style={{objectPosition:image.position ?? "center"}} />
      </figure>
      <div className={styles.heroBottom}>
        {options}
        <div className={styles.actionSlot} data-hero-actions-slot=""><div className={styles.actions}>{actions}</div></div>
        {!!highlights.length && <ul className={styles.highlights} data-hero-highlights="">{highlights.slice(0,3).map((item,index)=><li key={`${item}-${index}`}>{item}</li>)}</ul>}
        <a className={styles.scrollCue} href="#product-explore" aria-label={highlights[0] || title}><span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>;
}

export function ProductClosing({name, title, body, image, children}: {name:string; title:string; body?:ReactNode; image:ProductVisual; children:ReactNode}) {
  return <section className={styles.closing} data-product-chapter="">
    <div data-product-heading=""><p className={styles.productName}>{name}</p><Heading as="h2" className={styles.closingTitle}>{title}</Heading></div>
    <Image src={image.src} alt={image.alt} width={1000} height={750} sizes="(max-width:700px) 80vw, 480px" className={styles.closingProduct} unoptimized={image.unoptimized}/>
    <div className={styles.closingActions}>{children}</div>
    {body && <div className={styles.footnote}>{body}</div>}
  </section>;
}
