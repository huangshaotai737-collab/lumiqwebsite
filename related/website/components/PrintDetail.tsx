"use client";

import {Fragment, useRef, useState, type CSSProperties} from "react";
import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowRight, BookOpen, Package, Sparkles} from "lucide-react";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import AddToCartButton from "@/components/cart/AddToCartButton";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import type {Locale} from "@/i18n/routing";
import styles from "./PrintDetail.module.css";

const copy = {
  "zh-hant": {
    title: ["你的孩子，", "故事主角。"], intro: "將 LumiqTablet 上的 ImagiMe 故事，製作成專屬的精裝書。", price: "建議售價", explore: "探索 Lumiq Print",
    detailLabel: "01 / 專屬故事書", detailTitle: "把自己的故事，\n捧在手心。",
    labels: ["ImagiMe 專屬故事", "高品質精裝", "配送到家"],
    descriptions: ["以孩子為故事主角，將 LumiqTablet 上的 ImagiMe 故事印成實體書。熟悉的身影，也出現在喜歡的跨頁裡。", "彩色插畫從封面延續到內頁，以精裝裝幀保存孩子的故事。", "將專屬故事製作成精裝書，配送到家。"],
    galleryLabel: "02 / 閱讀時光", galleryTitle: "留住一個故事，\n珍藏一段回憶。", galleryIntro: "和家人一起翻閱，也把喜歡的故事留在書架上。", scenes: ["一起翻閱", "送給故事裡的主角", "重溫喜歡的跨頁"],
    galleryAria: "閱讀場景，可橫向滑動或使用左右方向鍵", previous: "上一個閱讀場景", next: "下一個閱讀場景",
    specsLabel: "03 / 製作與規格", specsTitle: "一冊精裝，\n收藏孩子的想像。", specs: ["裝幀", "故事來源", "個人化", "交付方式", "書本尺寸", "頁數"], values: ["高品質精裝", "LumiqTablet 上的 ImagiMe", "以孩子為故事主角", "配送到家", "19.5 × 19.5 cm*", "20 頁*"], note: "* 以上為初步規格。正式生產前，最終書本尺寸與頁數可能調整。",
    heroAlt: "Lumiq Print 精裝故事書，封面是孩子與冰雪城堡", alts: ["攤開的個人化故事書與彩色跨頁插畫", "精裝書封面、書脊與內頁細節", "孩子收到以自己為主角的 Lumiq Print 故事書", "家長和孩子一起閱讀 Lumiq Print 故事書"],
  },
  en: {
    title: ["Your child,", "the story’s star."], intro: "Turn an ImagiMe story from LumiqTablet into a personalized hardcover book.", price: "Suggested price", explore: "Explore Lumiq Print",
    detailLabel: "01 / A PERSONAL STORY", detailTitle: "Their own story.\nIn their hands.", labels: ["An ImagiMe story", "Quality hardcover", "Delivered to your door"], descriptions: ["Make your child the main character in a printed ImagiMe story from LumiqTablet, with a familiar face on every spread.", "Keep their story in hardcover, with colorful illustrations from the cover through the pages.", "Your personalized story is made into a hardcover book and delivered to your door."],
    galleryLabel: "02 / READING TOGETHER", galleryTitle: "Keep a story.\nSave a memory.", galleryIntro: "Read together, revisit a favorite page, and give the story a place on the bookshelf.", scenes: ["Read together", "A gift for the story’s star", "Return to a favorite spread"], galleryAria: "Reading scenes, swipe or use left and right arrow keys", previous: "Previous reading scene", next: "Next reading scene",
    specsLabel: "03 / CRAFT & SPECIFICATIONS", specsTitle: "A hardcover for\ntheir imagination.", specs: ["Binding", "Story source", "Personalization", "Delivery", "Book size", "Pages"], values: ["Quality hardcover", "ImagiMe on LumiqTablet", "Your child as the main character", "Home delivery", "19.5 × 19.5 cm*", "20 pages*"], note: "* Preliminary specifications. Final book size and page count may change before production.", heroAlt: "Lumiq Print hardcover featuring a child and an ice castle", alts: ["An open personalized book with full-color illustrated pages", "Hardcover, spine and page details", "A child receiving a personalized Lumiq Print book", "A parent and child reading Lumiq Print together"],
  },
  ja: {
    title: ["お子さまが、", "物語の主人公に。"], intro: "LumiqTablet の ImagiMe の物語を、お子さまだけのハードカバー絵本に。", price: "参考価格", explore: "Lumiq Print を見る",
    detailLabel: "01 / 自分だけの物語", detailTitle: "自分の物語を、\n手のひらに。", labels: ["ImagiMe の物語", "上質なハードカバー", "ご自宅へお届け"], descriptions: ["LumiqTablet の ImagiMe の物語を、お子さまが主人公の本に。お気に入りの見開きにも、見慣れた顔が登場します。", "表紙から本文まで続くカラーイラストを、ハードカバーの一冊に仕立てます。", "お子さまだけの物語をハードカバーに仕立て、ご自宅へお届けします。"],
    galleryLabel: "02 / 一緒に読む時間", galleryTitle: "物語を残し、\n思い出をしまう。", galleryIntro: "家族でページをめくり、お気に入りの物語を本棚に。", scenes: ["一緒に読む", "主人公への贈りもの", "好きなページをもう一度"], galleryAria: "読書シーン。横スワイプまたは左右の矢印キーで移動", previous: "前の読書シーン", next: "次の読書シーン",
    specsLabel: "03 / 製作と仕様", specsTitle: "想像の世界を、\n一冊の本に。", specs: ["製本", "物語", "パーソナライズ", "お届け方法", "本のサイズ", "ページ数"], values: ["上質なハードカバー", "LumiqTablet の ImagiMe", "お子さまが物語の主人公に", "ご自宅へ配送", "19.5 × 19.5 cm*", "20 ページ*"], note: "* 初期仕様です。正式な生産前に、本のサイズやページ数が変更される場合があります。", heroAlt: "子どもと氷の城が描かれた Lumiq Print のハードカバー", alts: ["開いた絵本とカラーイラストの見開き", "表紙、背表紙、本文の仕上がり", "自分が主人公の Lumiq Print を受け取る子ども", "親子で Lumiq Print を読む様子"],
  },
};

function PrintDetailTitle({text}: {text: string}) {
  return text.split("\n").map((phrase, index) => <Fragment key={phrase}>{index > 0 && <br/>}<span className={styles.titlePhrase}>{phrase}</span></Fragment>);
}

export default function PrintDetail() {
  const locale = useLocale() as Locale;
  const c = copy[locale];
  const t = useTranslations("Book");
  const cartCopy = useCartCopy();
  const cms = useContentAdapter();
  const product = cms.snapshot.products.print;
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [scene, setScene] = useState(0);
  const [motion, setMotion] = useState(true);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const asset = (name: string) => cms.url(`/assets/print-detail/consistent-20260907/${name}.webp`);
  const details = [
    {image: asset("pages"), icon: Sparkles, alt: c.alts[0]},
    {image: asset("craft"), icon: BookOpen, alt: c.alts[1]},
    {image: asset("gift"), icon: Package, alt: c.alts[2]},
  ];
  const scenes = [
    {image: asset("reading"), alt: c.alts[3]},
    {image: asset("gift"), alt: c.alts[2]},
    {image: asset("pages"), alt: c.alts[0]},
  ];
  function moveScene(direction: number, animate: boolean) {
    const gallery = rail.current!;
    const next = Math.max(0, Math.min(scenes.length - 1, scene + direction));
    const step = (gallery.children[1] as HTMLElement).offsetLeft - (gallery.children[0] as HTMLElement).offsetLeft;
    gallery.scrollTo({left: next * step, behavior: animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"});
  }

  return <main ref={root} className={styles.page} style={{"--pearl-image": `url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="print-title">
      <a className={styles.back} href={`/${locale}/products`}><ArrowLeft size={20}/>{t("all").replace(/^←\s*/, "")}</a>
      <div className={styles.heroStage}>
        <figure className={styles.heroPortrait}><Image src={cms.url("/assets/products/lumiq-print.png")} alt={c.heroAlt} width={1254} height={1254} preload unoptimized sizes="(max-width:900px) 88vw, 38vw"/></figure>
        <div className={styles.heroCopy}>
          <p className={styles.productName}>{product.name}</p>
          <h1 id="print-title">{c.title[0]}<br/>{c.title[1]}</h1>
          <p className={styles.lede}>{c.intro}</p>
          <div className={styles.purchase}><div className={styles.price}><span>{c.price}</span><strong>{product.price.kind === "usd" ? `USD ${product.price.amount}` : cartCopy.pending}</strong></div><AddToCartButton productId="print" variant="buy-now" className={styles.primary}/></div>
        </div>
      </div>
      <a className={styles.scrollCue} href="#print-details" aria-label={c.explore}><ArrowDown size={17}/></a>
    </section>

    <section id="print-details" className={styles.detailChapter} aria-labelledby="print-detail-title">
      <div className={styles.heading}><p className={styles.eyebrow} data-scroll-copy="">{c.detailLabel}</p><h2 id="print-detail-title"><PrintDetailTitle text={c.detailTitle}/></h2></div>
      <div className={styles.showcase} data-motion={motion}>
        <div className={styles.visual}>
          {details.map((item, index) => <figure key={item.image} className={styles.detailImage} data-active={selected === index} aria-hidden={selected !== index}><Image src={item.image} alt={item.alt} width={1800} height={1344} unoptimized sizes="(max-width:900px) 92vw, 62vw"/></figure>)}
        </div>
        <div className={styles.detailCopy}>
          <div className={styles.buttons}>
            {details.map((item, index) => <button key={item.image} id={`print-option-${index}`} aria-pressed={selected === index} aria-controls="print-detail-description" onClick={event => {setMotion(event.detail !== 0);setSelected(index);}}><item.icon size={20} aria-hidden="true"/>{c.labels[index]}<span aria-hidden="true">{selected === index ? "−" : "+"}</span></button>)}
          </div>
          <div id="print-detail-description" className={styles.description} aria-live="polite"><p>{c.descriptions[selected]}</p></div>
        </div>
      </div>
    </section>

    <section className={styles.gallery} aria-labelledby="print-gallery-title">
      <div className={styles.galleryHeading}><p className={styles.eyebrow} data-scroll-copy="">{c.galleryLabel}</p><h2 id="print-gallery-title"><PrintDetailTitle text={c.galleryTitle}/></h2><p className={styles.galleryIntro} data-scroll-copy="">{c.galleryIntro}</p></div>
      <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label={c.galleryAria} onKeyDown={event => {if(event.key === "ArrowLeft" || event.key === "ArrowRight") {event.preventDefault();moveScene(event.key === "ArrowLeft" ? -1 : 1, false);}}} onScroll={() => {const gallery = rail.current!;const step = (gallery.children[1] as HTMLElement).offsetLeft - (gallery.children[0] as HTMLElement).offsetLeft;setScene(Math.max(0, Math.min(scenes.length - 1, Math.round(gallery.scrollLeft / step))));}}>
        {scenes.map((item, index) => <article className={styles.scene} key={item.image} aria-label={c.scenes[index]}><figure><Image src={item.image} alt={item.alt} width={1800} height={1344} unoptimized sizes="(max-width:900px) 88vw, 72vw"/></figure><p>{c.scenes[index]}</p></article>)}
      </div>
      <div className={styles.galleryControls}><div className={styles.galleryProgress} aria-hidden="true"><span style={{transform:`translateX(${scene * 100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene + 1}<span>/ 03</span></span><button aria-label={c.previous} disabled={scene === 0} onClick={event => moveScene(-1, event.detail > 0)}><ArrowLeft size={20}/></button><button aria-label={c.next} disabled={scene === scenes.length - 1} onClick={event => moveScene(1, event.detail > 0)}><ArrowRight size={20}/></button></div>
    </section>

    <section className={styles.specifications} aria-labelledby="print-specs-title">
      <div><p className={styles.eyebrow} data-scroll-copy="">{c.specsLabel}</p><h2 id="print-specs-title"><PrintDetailTitle text={c.specsTitle}/></h2></div>
      <div><dl>{c.specs.map((label, index) => <div key={label}><dt>{label}</dt><dd>{c.values[index]}</dd></div>)}</dl><p className={styles.note}>{c.note}</p></div>
    </section>
  </main>;
}
