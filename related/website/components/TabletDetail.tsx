"use client";

import {useRef, useState, type CSSProperties, type KeyboardEvent} from "react";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus} from "lucide-react";
import Image from "@/components/content/ContentImage";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import AddToCartButton from "@/components/cart/AddToCartButton";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import {Link} from "@/i18n/navigation";
import type {Locale} from "@/i18n/routing";
import styles from "./TabletDetail.module.css";

const copy = {
  "zh-hant": {
    title: ["讓螢幕時間，", "變成故事時間。"],
    intro: "故事、互動與想像，都在這裡。",
    everyday: "一起讀，也能自己探索。", everydayBody: "一個人的冒險，或全家人的故事時光。",
    explore: "探索故事世界", previous: "上一個場景", next: "下一個場景", scene: "故事場景", choices: "選擇故事體驗",
    printTitle: "把自己的故事，\n留在書頁裡。", printBody: "Lumiq Print 將 Tablet 上的 ImagiMe 故事製成精裝書。孩子的名字與樣貌，成為書中熟悉的主角。", printLink: "認識 Lumiq Print",
    specs: "為閱讀而設計", specsTitle: "專心讀，也自在探索。", privacy: "家人的資料", faq: "常見問題",
    scenes: ["自己讀，跟著好奇心探索。", "靠在一起，讀一段故事。", "和爸爸一起，聊聊故事裡的選擇。", "一個故事，連起不同世代。"],
    alts: ["孩子在家中使用橙色 LumiqTablet 閱讀", "母親與孩子一起使用橙色 LumiqTablet", "父親和孩子一起讀故事", "祖母和孩子們一起使用 LumiqTablet"],
    deviceAlt: "LumiqTablet 橙色機身正面與背面", angleAlt: "LumiqTablet 螢幕與橙色邊框", imagimeAlt: "孩子展示以自己為主角的 ImagiMe 故事", parentAlt: "家長與孩子一起查看 Tablet 閱讀管理畫面",
  },
  en: {
    title: ["Make screen time", "story time."], intro: "Stories, choices, and a little imagination.",
    everyday: "Read together. Explore on their own.", everydayBody: "An adventure for one, or story time for the whole family.",
    explore: "Explore the stories", previous: "Previous scene", next: "Next scene", scene: "Story scenes", choices: "Choose a story experience",
    printTitle: "Their own story,\nbound to keep.", printBody: "Lumiq Print turns ImagiMe stories from Tablet into hardcover books, with your child’s name and likeness as the hero.", printLink: "Discover Lumiq Print",
    specs: "Designed for reading", specsTitle: "Room to read and explore.", privacy: "Family data", faq: "Frequently asked questions",
    scenes: ["Follow their curiosity, one page at a time.", "Settle in for a story together.", "Talk through the story’s choices with Dad.", "Share a story across generations."],
    alts: ["A child reading with an orange LumiqTablet at home", "A mother and child reading with an orange LumiqTablet", "A father and child sharing a story", "A grandmother and children using LumiqTablet together"],
    deviceAlt: "Front and back of the orange LumiqTablet", angleAlt: "LumiqTablet display and orange frame", imagimeAlt: "A child showing an ImagiMe story with herself as the hero", parentAlt: "A parent and child reviewing reading controls on Tablet",
  },
  ja: {
    title: ["スクリーンの時間を、", "物語の時間に。"], intro: "物語と選択、そして想像する楽しさ。",
    everyday: "一緒に読んで、自分でも探検。", everydayBody: "ひとりの冒険にも、家族の読み聞かせにも。",
    explore: "物語の世界へ", previous: "前のシーン", next: "次のシーン", scene: "読書のシーン", choices: "物語の体験を選ぶ",
    printTitle: "自分だけの物語を、\n一冊の本に。", printBody: "Lumiq Print は、Tablet の ImagiMe ストーリーをハードカバーの本に仕上げます。お子さまの名前と姿が、物語の主人公になります。", printLink: "Lumiq Print を見る",
    specs: "読書のためのデザイン", specsTitle: "読むこと、探ることに集中。", privacy: "家族のデータ", faq: "よくある質問",
    scenes: ["好奇心のままに、ページをめくる。", "寄り添って、一緒に物語を読む。", "パパと物語の選択について話す。", "世代を超えて、一緒に楽しむ物語。"],
    alts: ["自宅でオレンジ色の LumiqTablet を読む子ども", "LumiqTablet で一緒に読む親子", "物語を読む父親と子ども", "LumiqTablet を一緒に使う祖母と子どもたち"],
    deviceAlt: "オレンジ色の LumiqTablet の前面と背面", angleAlt: "LumiqTablet の画面とオレンジ色のフレーム", imagimeAlt: "自分が主人公の ImagiMe ストーリーを見せる子ども", parentAlt: "Tablet の読書管理画面を見る親子",
  },
};

const hero = "/assets/tablet-detail/original-20260915/tablet-hero-original-transparent.png";
const angle = "/assets/tablet-detail/original-20260915/tablet-three-quarter-transparent.png";
const reading = "/assets/tablet-detail/generated/tablet-reading-lifestyle-v2.png";
const family = "/assets/tablet-detail/generated/tablet-family-new-scene-20261026.png";
const imagime = "/assets/tablet-detail/five-ways/imagime-v1.jpg";
const parents = "/assets/western-scenes-20260908/tablet-parent-controls-v2.webp";

export default function TabletDetail() {
  const locale = useLocale() as Locale;
  const c = copy[locale];
  const t = useTranslations("Tablet");
  const brand = useTranslations("BrandTablet");
  const presentation = useTranslations("BrandPresentation.tablet");
  const prices = useTranslations("BrandPlans.hardware");
  const cart = useCartCopy();
  const cms = useContentAdapter();
  const product = cms.snapshot.products.tablet;
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [scene, setScene] = useState(0);
  const [withMotion, setWithMotion] = useState(true);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");

  const experiences = [
    {image: angle, alt: c.angleAlt, contain: true},
    {image: imagime, alt: c.imagimeAlt, contain: false},
    {image: reading, alt: c.alts[0], contain: false},
    {image: "/assets/tablet-detail/generated/tablet-active-story-time-back-muted-20261001.png", alt: c.alts[1], contain: false},
  ];
  const scenes = [reading, family, "/assets/product-scenes-20261103/tablet-growth.webp", "/assets/product-scenes-20261103/tablet-stages.webp"];

  function selectExperience(index: number, animate: boolean) {
    setWithMotion(animate);
    setSelected(index);
  }

  function moveExperience(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % experiences.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + experiences.length - 1) % experiences.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = experiences.length - 1;
    else return;
    event.preventDefault();
    selectExperience(next, false);
    document.getElementById(`tablet-experience-${next}`)!.focus();
  }

  function moveScene(direction: number, animate: boolean) {
    const gallery = rail.current!;
    const target = gallery.children[scene + direction] as HTMLElement;
    gallery.scrollTo({left: target.offsetLeft - (gallery.clientWidth - target.offsetWidth) / 2,
      behavior: animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"});
  }

  return <main ref={root} className={styles.page} style={{"--tablet-background": `url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="tablet-title">
      <Link href="/products" className={styles.back}><ArrowLeft size={19}/>{t("all").replace(/^←\s*/, "")}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroProduct}><Image src={hero} alt={c.deviceAlt} width={2400} height={1376} priority sizes="(max-width: 900px) 88vw, 45vw"/></figure>
        <div className={styles.heroCopy}>
          <p className={styles.productName}>{product.name}</p>
          <h1 id="tablet-title">{c.title[0]}<br/>{c.title[1]}</h1>
          <p className={styles.heroBody}>{brand("hero.body")}</p>
          <div className={styles.purchase}>
            <div className={styles.price}><span>{prices("msrp")}</span><strong>{product.price.kind === "usd" ? `USD ${product.price.amount}` : cart.pending}</strong></div>
            <div className={styles.price}><span>{prices("vip")}</span><strong>USD {prices("tabletVip")}</strong></div>
            <AddToCartButton productId="tablet" variant="buy-now" className={styles.primary}/>
          </div>
        </div>
      </div>
      <a href="#tablet-stories" className={styles.scrollCue} aria-label={c.explore}><ArrowDown size={17}/></a>
    </section>

    <section id="tablet-stories" className={styles.stories} aria-labelledby="tablet-stories-title">
      <header className={styles.sectionHeading}><p className={styles.eyebrow}>{brand("stories.eyebrow")}</p><h2 id="tablet-stories-title">{c.intro}</h2></header>
      <div className={styles.showcase} data-motion={withMotion}>
        <div className={styles.experienceVisual}>
          {experiences.map((experience, index) => <figure key={experience.image} id={`tablet-panel-${index}`} className={styles.experienceImage} data-active={selected === index} data-contain={experience.contain} role="region" aria-labelledby={`tablet-experience-${index}`} aria-hidden={selected !== index}>
            <Image src={experience.image} alt={experience.alt} fill sizes="(max-width: 760px) 88vw, 58vw"/>
            <figcaption><span>0{index + 1}</span>{brand(`stories.story${index + 1}Eyebrow`)}</figcaption>
          </figure>)}
        </div>
        <div className={styles.experienceCopy}>
          <div className={styles.experienceButtons} role="group" aria-label={c.choices}>
            {experiences.map((experience, index) => <button key={experience.image} id={`tablet-experience-${index}`} type="button" aria-pressed={selected === index} aria-controls={`tablet-panel-${index}`} onClick={event => selectExperience(index, event.detail > 0)} onKeyDown={event => moveExperience(event, index)}><span className={styles.buttonIcon}><Plus size={15} aria-hidden="true"/></span>{brand(`stories.story${index + 1}Title`)}</button>)}
          </div>
          <div className={styles.experienceDescription} aria-live="polite"><p>{brand(`stories.story${selected + 1}Body`)}</p></div>
        </div>
      </div>
    </section>

    <section className={styles.everyday} aria-labelledby="tablet-everyday-title" aria-roledescription="carousel">
      <header className={styles.galleryHeading}><p className={styles.eyebrow}>{t("activeTag")}</p><h2 id="tablet-everyday-title">{c.everyday}</h2><p className={styles.body} data-scroll-copy="">{c.everydayBody}</p></header>
      <div id="tablet-scene-rail" ref={rail} className={styles.rail} tabIndex={0} role="region" aria-label={c.scene} onScroll={() => {
        const gallery = rail.current!;
        const center = gallery.scrollLeft + gallery.clientWidth / 2;
        const cards = [...gallery.children] as HTMLElement[];
        const nearest = cards.reduce((best, card, index) => Math.abs(card.offsetLeft + card.offsetWidth / 2 - center) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center) ? index : best, 0);
        setScene(nearest);
      }}>
        {scenes.map((src, index) => <article className={styles.scene} key={src} aria-label={`${index + 1} / ${scenes.length}`}><figure><Image src={src} alt={c.alts[index]} width={1448} height={1086} sizes="(max-width: 760px) 88vw, 72vw"/></figure><p>{c.scenes[index]}</p></article>)}
      </div>
      <div className={styles.galleryControls}>
        <div className={styles.progress} aria-hidden="true"><span style={{transform: `scaleX(${(scene + 1) / scenes.length})`}}/></div>
        <p className={styles.counter} aria-live="polite">0{scene + 1}<span> / 0{scenes.length}</span></p>
        <button type="button" aria-label={c.previous} aria-controls="tablet-scene-rail" disabled={scene === 0} onClick={event => moveScene(-1, event.detail > 0)}><ArrowLeft size={19}/></button>
        <button type="button" aria-label={c.next} aria-controls="tablet-scene-rail" disabled={scene === scenes.length - 1} onClick={event => moveScene(1, event.detail > 0)}><ArrowRight size={19}/></button>
      </div>
    </section>

    <section className={styles.parents} aria-labelledby="tablet-parents-title">
      <header className={styles.sectionHeading}><p className={styles.eyebrow}>{brand("parents.eyebrow")}</p><h2 id="tablet-parents-title">{brand("parents.title")}</h2></header>
      <div className={styles.parentLayout}>
        <figure><Image src={parents} alt={c.parentAlt} width={3264} height={2448} sizes="(max-width: 900px) 88vw, 53vw"/></figure>
        <div className={styles.parentCopy}><p className={styles.body} data-scroll-copy="">{brand("parents.body")}</p><ul>{[1, 2, 3, 4, 5].map(number => <li key={number}><Check size={16} aria-hidden="true"/><div><h3>{brand(`parents.item${number}Title`)}</h3><p>{brand(`parents.item${number}Body`)}</p></div></li>)}</ul></div>
      </div>
    </section>

    <section className={styles.print} aria-labelledby="tablet-print-title">
      <figure><Image src={imagime} alt={c.imagimeAlt} width={1448} height={1086} sizes="(max-width: 760px) 88vw, 45vw"/></figure>
      <div><p className={styles.eyebrow}>LumiqTablet × Lumiq Print</p><h2 id="tablet-print-title">{c.printTitle.split("\n").map((line, index) => <span key={line}>{index > 0 && <br/>}{line}</span>)}</h2><p className={styles.body} data-scroll-copy="">{c.printBody}</p><Link href="/products/print" className={styles.textLink}>{c.printLink}<ArrowUpRight size={17}/></Link></div>
    </section>

    <section className={styles.specs} aria-labelledby="tablet-specs-title"><div><p className={styles.eyebrow}>{c.specs}</p><h2 id="tablet-specs-title">{c.specsTitle}</h2></div><dl>{[1, 2, 3, 4].map(number => <div key={number}><dt>{presentation(`spec${number}Title`)}</dt><dd>{t(`spec${number}`)}</dd></div>)}</dl></section>
    <aside className={styles.privacy}><div><h2>{brand("privacy.title")}</h2><p>{brand("privacy.body")}</p></div><nav aria-label={c.privacy}><Link href="/legal/privacy">{brand("privacy.link")}<ArrowUpRight size={15}/></Link><Link href="/faq#faq-question-9">{c.faq}<ArrowUpRight size={15}/></Link></nav></aside>
  </main>;
}
