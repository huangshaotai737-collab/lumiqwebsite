"use client";

import {useEffect, useRef, type CSSProperties, type ReactNode} from "react";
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

export function ProductHero({name, title, image, backLabel, actions, options, highlights=[], preservePunctuation, sideActions=false}: {
  name:string; title:string; image:ProductVisual; backLabel:string; actions:ReactNode; options?:ReactNode; highlights?:string[]; preservePunctuation?:boolean; sideActions?:boolean;
}) {
  return <section className={`${styles.hero}${sideActions ? ` ${styles.heroSideActions}` : ""}`} data-product-hero="" aria-labelledby="product-title">
    <Link href="/products" className={styles.back}>{backLabel}</Link>
    <div className={styles.heroStage}>
      <header className={styles.heroCopy} data-hero-copy="">
        <p className={styles.productName}>{name}</p>
        <Heading as="h1" id="product-title" className={styles.heroTitle} preservePunctuation={preservePunctuation}><span className={styles.srOnly}>{name} — </span>{title}</Heading>
      </header>
      <figure className={styles.heroProduct} data-hero-product="">
        <Image src={image.src} alt={image.alt} width={1600} height={1200} sizes="(max-width: 700px) 100vw, 80vw" loading="eager" fetchPriority="high" unoptimized={image.unoptimized} style={{objectPosition:image.position ?? "center"}} />
      </figure>
      <div className={styles.heroBottom}>
        {options}
        <div className={styles.actions}>{actions}</div>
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
