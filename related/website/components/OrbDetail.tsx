"use client";

import {useRef, useState, type CSSProperties} from "react";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft} from "lucide-react";
import Image from "@/components/content/ContentImage";
import {mediaFieldFor} from "@/lib/content/adapter";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useVisualPreview} from "@/components/content/SiteContentProvider";
import {Link} from "@/i18n/navigation";
import AddToCartButton from "@/components/cart/AddToCartButton";
import OrbDeviceScene from "@/components/OrbDeviceScene";
import OrbDetailFeatureVideo from "./OrbDetailFeatureVideo";
import ProductFeatureShowcase from "./ProductFeatureShowcase";
import ProductSceneCarousel from "./ProductSceneCarousel";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import styles from "./OrbDetail.module.css";

const features = [
  {key:"recipes", screen:"cook", scene:"kitchen"},
  {key:"calendar", screen:"calendar", scene:"calendar"},
  {key:"chores", screen:"tasks", scene:"calendar"},
  {key:"photos", screen:"gallery", scene:"closeup"},
] as const;

const pageCopy = {
  "zh-hant": {
    features:"一家人的日常，在這裡安排。",
    gallery:"家中的大小事，一起照顧。",
    previous:"上一個場景", next:"下一個場景", scenes:"家庭使用場景",
    explore:"探索 Orb", price:"建議售價",
    photoFrame:"常亮家庭相框",
    photoFrameBody:"螢幕日夜常亮，讓家人的照片一直陪在身邊。",
    checkInBoard:"打卡看板",
    checkInBoardBody:"可自訂日常項目，完成後按規則集點並獲得獎勵。",
  },
  en: {
    features:"A shared place for everyday life.", gallery:"At home, together.",
    previous:"Previous scene", next:"Next scene", scenes:"Family scenes",
    explore:"Explore Orb", price:"Suggested price",
    photoFrame:"Always-On Family Photo Frame",
    photoFrameBody:"The screen stays on day and night, keeping family photos in view.",
    checkInBoard:"Check-in Board",
    checkInBoardBody:"Customize everyday tasks, earn points by your rules, and unlock rewards.",
  },
  ja: {
    features:"家族の毎日を、この画面に。", gallery:"家の中で、一緒に過ごす時間に。",
    previous:"前のシーン", next:"次のシーン", scenes:"家族の利用シーン",
    explore:"Orbを見る", price:"希望小売価格",
    photoFrame:"常時表示の家族フォトフレーム",
    photoFrameBody:"昼も夜も画面を表示し続け、家族の写真をいつでも楽しめます。",
    checkInBoard:"チェックインボード",
    checkInBoardBody:"毎日の項目を自由に設定し、ルールに沿ってポイントを貯めてごほうびを獲得できます。",
  },
};

export default function OrbDetail() {
  const root = useRef<HTMLElement>(null);
  const cms = useContentAdapter();
  const visualPreview = useVisualPreview();
  const locale = useLocale() as keyof typeof pageCopy;
  const copy = pageCopy[locale];
  const t = useTranslations("BrandOrb");
  const screens = useTranslations("BrandUpdate.screens");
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

  return <main ref={root} className={styles.page} style={{"--orb-background":`url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="orb-title">
      <Link href="/products" className={styles.back}><ArrowLeft size={20} aria-hidden="true"/>{t("allProducts")}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroImage} data-cms-path={mediaFieldFor(`/assets/web/nest15-${finish}-angle.webp`)}>
          <Image src={currentFinish.image} alt={t("finishes.alt", {name:t(`finishes.${finish}`), productName:product.name})} width={1200} height={1200} priority unoptimized sizes="(max-width: 700px) 92vw, 46vw"/>
        </figure>
        <div className={styles.heroCopy}>
          <div className={styles.heroHeading}><p className={styles.productName} data-cms-path="products.nest.name">{product.name}</p>
          <h1 id="orb-title" data-cms-path={`messages.${locale}.BrandOrb.hero.title`}>{locale === "zh-hant" ? t("hero.title").split("，").map((line,index,lines) => <span className={styles.titleLine} key={line}>{line}{index < lines.length - 1 ? "，" : line.endsWith("。") ? "" : "。"}</span>) : t("hero.title")}</h1></div>
          <div className={styles.purchase}>
            {product.price.kind === "usd" && <div className={styles.price}><span>{copy.price}</span><strong data-cms-path="products.nest.price.kind">USD {product.price.amount}</strong></div>}
            <AddToCartButton productId="nest" variant="buy-now" className={styles.primary}/>
          </div>
        </div>
      </div>
      <a className={styles.scrollCue} href="#orb-features" aria-label={copy.explore}><ArrowDown size={17}/></a>
    </section>

    <ProductFeatureShowcase id="orb-features" title={copy.features} label={t("overview.navigation")} slides={features.map(feature => ({
      id:feature.key,
      label:feature.key === "photos" ? copy.photoFrame : feature.key === "chores" ? copy.checkInBoard : t(`${feature.key}.label`),
      description:<p><strong>{t(`${feature.key}.cardTitle`)}</strong><br/>{feature.key === "photos" ? copy.photoFrameBody : feature.key === "chores" ? copy.checkInBoardBody : t(`${feature.key}.cardBody`)}</p>,
      media:!visualPreview
        ? (active:boolean) => <OrbDetailFeatureVideo kind={feature.key} active={active} label={feature.key === "photos" ? copy.photoFrame : feature.key === "chores" ? copy.checkInBoard : t(`${feature.key}.label`)}/>
        : <div className={styles.featureMedia}><OrbDeviceScene screen={cms.url(`/assets/orb-ui-20261102/${feature.screen}.webp`)} label={screens(feature.screen)} scene={feature.scene}/></div>,
    }))}/>

    <ProductSceneCarousel id="orb-gallery" eyebrow={t("overview.eyebrow")} title={copy.gallery} label={copy.scenes} previousLabel={copy.previous} nextLabel={copy.next} slides={[
      {id:"recipes", src:cms.url("/assets/nest-detail/generated/nest-family-kitchen-v2.png"), alt:t("recipes.label"),
        hidden:cms.hidden("/assets/nest-detail/generated/nest-family-kitchen-v2.png"),
        media:cms.url("/assets/nest-detail/generated/nest-family-kitchen-v2.png") === "/assets/nest-detail/generated/nest-family-kitchen-v2.png" && !cms.hidden("/assets/orb-ui-20261102/cook.webp")
          ? <OrbDeviceScene scene="kitchen" screen="/assets/orb-ui-20261102/cook.webp" label={screens("cook")}/> : undefined},
      {id:"calendar", src:cms.url("/assets/product-scenes-20261103/orb-calendar.webp"), alt:t("calendar.label")},
      {id:"chores", src:cms.url("/assets/product-scenes-20261103/orb-chores.webp"), alt:t("chores.label")},
      {id:"photos", src:cms.url("/assets/nest-detail/generated/nest-routine-closeup-v2.png"), alt:copy.photoFrame},
    ]}/>

    <section className={styles.finishes} aria-labelledby="orb-finishes-title">
      <figure className={styles.finishImage} data-motion={finishMotion}>
        {finishes.map(item => <Image key={item.id} src={item.front} width={1200} height={1200} unoptimized sizes="(max-width: 700px) 92vw, 48vw" alt={t("finishes.alt", {name:t(`finishes.${item.id}`),productName:product.name})} aria-hidden={finish !== item.id} data-active={finish === item.id}/>)}
      </figure>
      <div className={styles.finishCopy}>
        <p className={styles.eyebrow}>{t("finishes.eyebrow")}</p>
        <h2 id="orb-finishes-title">{locale === "zh-hant" ? <><span className={styles.titleLine}>找到家庭空間</span><span className={styles.titleLine}>合適的配色</span></> : t("finishes.title")}</h2>
        <div className={styles.finishPicker} role="group" aria-label={t("finishes.choose")}>
          {finishes.map(item => <button key={item.id} type="button" aria-label={t("finishes.show", {name:t(`finishes.${item.id}`)})} aria-pressed={finish === item.id} onClick={event => {setFinishMotion(event.detail > 0);setFinish(item.id);}}><span style={{background:item.swatch}}/></button>)}
        </div>
        <div className={styles.finishNote} aria-live="polite"><strong>{t(`finishes.${finish}`)}</strong><span>{t(`finishes.${finish}Note`)}</span></div>
      </div>
    </section>
  </main>;
}
