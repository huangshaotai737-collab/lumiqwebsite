"use client";

import {useRef, useState, type CSSProperties} from "react";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowRight} from "lucide-react";
import Image from "@/components/content/ContentImage";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {Link} from "@/i18n/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import OrbDeviceScene from "@/components/OrbDeviceScene";
import ProductFeatureShowcase from "./ProductFeatureShowcase";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import styles from "./OrbDetail.module.css";

const features = [
  {key:"recipes", screen:"cook", scene:"kitchen"},
  {key:"calendar", screen:"calendar", scene:"calendar"},
  {key:"chores", screen:"tasks", scene:"chores"},
  {key:"photos", screen:"gallery", scene:"closeup"},
] as const;

const pageCopy = {
  "zh-hant": {
    features:"一家人的日常，在這裡安排。",
    gallery:"家中的大小事，一起照顧。",
    previous:"上一個場景", next:"下一個場景", scenes:"家庭使用場景",
    explore:"探索 Orb", price:"建議售價",
  },
  en: {
    features:"A shared place for everyday life.", gallery:"At home, together.",
    previous:"Previous scene", next:"Next scene", scenes:"Family scenes",
    explore:"Explore Orb", price:"Suggested price",
  },
  ja: {
    features:"家族の毎日を、この画面に。", gallery:"家の中で、一緒に過ごす時間に。",
    previous:"前のシーン", next:"次のシーン", scenes:"家族の利用シーン",
    explore:"Orbを見る", price:"希望小売価格",
  },
};

export default function OrbDetail() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const cms = useContentAdapter();
  const locale = useLocale() as keyof typeof pageCopy;
  const copy = pageCopy[locale];
  const t = useTranslations("BrandOrb");
  const screens = useTranslations("BrandUpdate.screens");
  const [scene, setScene] = useState(0);
  const [finishMotion, setFinishMotion] = useState(true);
  const [finish, setFinish] = useState("oak");
  useProductTextReveal(root, "h2, [data-scroll-copy]");

  const product = cms.snapshot.products.nest;
  const finishes = [
    {id:"oak", swatch:"#c79a62", image:cms.url("/assets/web/nest15-oak-angle.webp"), front:cms.url("/assets/web/nest15-oak-front.webp")},
    {id:"walnut", swatch:"#4a2b20", image:cms.url("/assets/web/nest15-walnut-angle.webp"), front:cms.url("/assets/web/nest15-walnut-front.webp")},
    {id:"black", swatch:"#17191d", image:cms.url("/assets/web/nest15-black-angle.webp"), front:cms.url("/assets/web/nest15-black-front.webp")},
  ];
  const currentFinish = finishes.find(item => item.id === finish)!;

  function moveScene(direction:number, animate:boolean) {
    const gallery = rail.current!;
    const next = Math.max(0, Math.min(features.length - 1, scene + direction));
    const first = gallery.children[0] as HTMLElement;
    const target = gallery.children[next] as HTMLElement;
    gallery.scrollTo({left:target.offsetLeft - first.offsetLeft,
      behavior:animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"});
  }

  return <main ref={root} className={styles.page} style={{"--orb-background":`url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="orb-title">
      <Link href="/products" className={styles.back}><ArrowLeft size={20} aria-hidden="true"/>{t("allProducts")}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroImage}>
          <Image src={currentFinish.image} alt={t("finishes.alt", {name:t(`finishes.${finish}`), productName:product.name})} width={1200} height={1200} priority unoptimized sizes="(max-width: 700px) 92vw, 46vw"/>
        </figure>
        <div className={styles.heroCopy}>
          <p className={styles.productName}>{product.name}</p>
          <h1 id="orb-title">{locale === "zh-hant" ? t("hero.title").split("，").map((line,index,lines) => <span className={styles.titleLine} key={line}>{line}{index < lines.length - 1 ? "，" : ""}</span>) : t("hero.title")}</h1>
          <div className={styles.purchase}>
            {product.price.kind === "usd" && <div className={styles.price}><span>{copy.price}</span><strong>USD {product.price.amount}</strong></div>}
            <AddToCartButton productId="nest" variant="buy-now" className={styles.primary}/>
          </div>
        </div>
      </div>
      <a className={styles.scrollCue} href="#orb-features" aria-label={copy.explore}><ArrowDown size={17}/></a>
    </section>

    <ProductFeatureShowcase id="orb-features" title={copy.features} label={t("overview.navigation")} slides={features.map(feature => ({
      id:feature.key,
      label:t(`${feature.key}.label`),
      description:<p><strong>{t(`${feature.key}.cardTitle`)}</strong><br/>{t(`${feature.key}.cardBody`)}</p>,
      media:<div className={styles.featureMedia}><OrbDeviceScene screen={cms.url(`/assets/orb-ui-20261102/${feature.screen}.webp`)} label={screens(feature.screen)} scene={feature.scene}/></div>,
    }))}/>

    <section className={styles.gallery} aria-labelledby="orb-gallery-title">
      <div className={styles.galleryHeading}>
        <p className={styles.eyebrow}>{t("overview.eyebrow")}</p>
        <h2 id="orb-gallery-title">{copy.gallery}</h2>
      </div>
      <div ref={rail} className={styles.rail} role="region" aria-roledescription="carousel" aria-label={copy.scenes} tabIndex={0} onScroll={() => {
        const gallery = rail.current!;
        const step = (gallery.children[1] as HTMLElement).offsetLeft - (gallery.children[0] as HTMLElement).offsetLeft;
        setScene(Math.round(gallery.scrollLeft / step));
      }}>
        {features.map((feature,index) => <figure className={styles.scene} key={feature.key} role="group" aria-roledescription="slide" aria-label={`${index+1} / ${features.length} — ${t(`${feature.key}.label`)}`}>
          <div className={styles.sceneImage}><OrbDeviceScene screen={cms.url(`/assets/orb-ui-20261102/${feature.screen}.webp`)} label={screens(feature.screen)} scene={feature.scene}/></div>
          <figcaption><span>{String(index + 1).padStart(2,"0")}</span>{t(`${feature.key}.label`)}</figcaption>
        </figure>)}
      </div>
      <div className={styles.galleryControls}>
        <div className={styles.galleryProgress} aria-hidden="true"><span style={{transform:`scaleX(${(scene + 1) / features.length})`}}/></div>
        <p className={styles.counter} aria-live="polite">{String(scene + 1).padStart(2,"0")}<span> / {String(features.length).padStart(2,"0")}</span></p>
        <button type="button" aria-label={copy.previous} disabled={scene === 0} onClick={event => moveScene(-1,event.detail > 0)}><ArrowLeft size={18}/></button>
        <button type="button" aria-label={copy.next} disabled={scene === features.length - 1} onClick={event => moveScene(1,event.detail > 0)}><ArrowRight size={18}/></button>
      </div>
    </section>

    <section className={styles.finishes} aria-labelledby="orb-finishes-title">
      <figure className={styles.finishImage} data-motion={finishMotion}>
        {finishes.map(item => <Image key={item.id} src={item.front} width={1200} height={1200} unoptimized sizes="(max-width: 700px) 92vw, 48vw" alt={t("finishes.alt", {name:t(`finishes.${item.id}`),productName:product.name})} aria-hidden={finish !== item.id} data-active={finish === item.id}/>)}
      </figure>
      <div className={styles.finishCopy}>
        <p className={styles.eyebrow}>{t("finishes.eyebrow")}</p>
        <h2 id="orb-finishes-title">{t("finishes.title")}</h2>
        <p className={styles.finishBody} data-scroll-copy="">{t("finishes.body")}</p>
        <div className={styles.finishPicker} role="group" aria-label={t("finishes.choose")}>
          {finishes.map(item => <button key={item.id} type="button" aria-label={t("finishes.show", {name:t(`finishes.${item.id}`)})} aria-pressed={finish === item.id} onClick={event => {setFinishMotion(event.detail > 0);setFinish(item.id);}}><span style={{background:item.swatch}}/></button>)}
        </div>
        <div className={styles.finishNote} aria-live="polite"><strong>{t(`finishes.${finish}`)}</strong><span>{t(`finishes.${finish}Note`)}</span></div>
      </div>
    </section>
  </main>;
}
