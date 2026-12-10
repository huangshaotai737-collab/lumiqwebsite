"use client";

import OlaGoVoice from "./OlaGoVoice";

import {useRef, type CSSProperties} from "react";
import Image from "@/components/content/ContentImage";
import ContentLines from "@/components/content/ContentLines";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowUpRight} from "lucide-react";
import {Link} from "@/i18n/navigation";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import AddToCartButton from "@/components/cart/AddToCartButton";
import styles from "./OlaGoDetail.module.css";
import ProductFeatureShowcase from "./ProductFeatureShowcase";
import ProductFeatureVideo from "./ProductFeatureVideo";
import OlaGoDetailSos from "./OlaGoDetailSos";
import ProductSceneCarousel from "./ProductSceneCarousel";

const companionCopy = {
  "zh-hant": {
    title: "角色隨行",
    body: "可將角色從 Ola 帶到 OlaGo 並帶回；電子寵物僅支援在 Go 上餵養。",
  },
  en: {
    title: "Character transfer",
    body: "Bring your character from Ola to OlaGo and back. Virtual pets are fed exclusively on OlaGo.",
  },
  ja: {
    title: "キャラクター連携",
    body: "キャラクターを Ola から OlaGo へ連れ出して戻せます。バーチャルペットのお世話は Go 専用です。",
  },
} as const;

export default function OlaGoDetail() {
  const cms = useContentAdapter();
  const prices = useTranslations("BrandPlans.hardware");
  const locale = useLocale();
  const t = useTranslations("OlaGo");
  const detail = useTranslations("BrandOlaGoDetail");
  const path = (key:string) => `messages.${locale}.BrandOlaGoDetail.${key}`;
  const root = useRef<HTMLElement>(null);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const product = cms.snapshot.products["ola-go"];
  const features = [
    {id: "today", video: "weather"}, {id: "companion", video: "transfer"},
    {id: "voice", video: "voice"},
    {id: "charging", video: "dock-front-flash"}, {id: "sos", video: "sos"},
  ];
  const pairImage = cms.url("/assets/product-scenes-20261103/olago-home.webp");
  const sceneImages = [
    {id:"weather",slot:"asset_94e4cb094cba33cf",src:"/assets/product-scenes-20261103/olago-weather.webp"},
    {id:"outdoor",slot:"asset_92fd3c30968cbc37",src:"/assets/product-scenes-20261103/olago-outdoor.webp"},
    {id:"journal",slot:"asset_5f21bf6c2f500259",src:"/assets/product-scenes-20261103/olago-journal.webp"},
    {id:"home",slot:"asset_017e7987ef331c24",src:"/assets/product-scenes-20261103/olago-home.webp"},
  ];

  return <main ref={root} className={styles.page} style={{"--pearl-image":`url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="olago-title">
      <Link href="/products" className={styles.back} data-cms-path={`messages.${locale}.OlaGo.all`}><ArrowLeft size={20}/>{t("all").replace(/^←\s*/, "")}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroVisual} data-cms-path="media.asset_d4055fda93896dd6.assetId"><Image src={cms.url("/assets/ola-go-detail/original-20260915/ola-go-three-quarter.png")} alt={detail("deviceAlt")} fill preload sizes="(max-width:900px) 80vw, 36vw"/></figure>
        <div className={styles.heroCopy}><div className={styles.heroHeading}><p className={styles.productName} data-cms-path="products.ola-go.name">{product.name}</p><h1 id="olago-title" data-cms-path={`messages.${locale}.OlaGo.title`}><ContentLines text={t("title")}/></h1></div>
          <div className={styles.purchase}>
            {product.price.kind === "usd"
              ? <span><span data-cms-path={`messages.${locale}.BrandPlans.hardware.msrp`}>{prices("msrp")}</span> <span data-cms-path="products.ola-go.price.kind">USD {product.price.amount}</span></span>
              : <span data-cms-path={path("included")}>{detail("included")}</span>}
            <AddToCartButton productId="ola-go" variant="buy-now" className={styles.primary} label={detail("buyNow")} labelPath={path("buyNow")}/>
          </div></div>
      </div>
      <a href="#olago-design" className={styles.scrollCue} aria-label={detail("explore")} data-cms-path={path("explore")}><ArrowDown size={17}/></a>
    </section>

    <ProductFeatureShowcase id="olago-design" title={detail("features.title")} titlePath={path("features.title")} label={detail("features.label")}
      slides={features.map(({id, video}) => {
        const isCompanion = id === "companion";
        const extra = companionCopy[(locale as keyof typeof companionCopy) in companionCopy ? (locale as keyof typeof companionCopy) : "en"];
        const titleKey = `features.${id}.title`;
        const bodyKey = `features.${id}.body`;
        const label = isCompanion ? extra.title : detail(titleKey);
        return {id, label, labelPath: isCompanion ? undefined : path(titleKey), description: <p>{isCompanion ? extra.body : detail(bodyKey)}</p>, descriptionPath: isCompanion ? undefined : path(bodyKey),
          media: (active:boolean) => <div className={id === "sos" ? styles.sosVideo : styles.featureVideo}>
            {id === "sos" ? <OlaGoDetailSos active={active} label={label}/> : id === "voice" ? <OlaGoVoice active={active} label={label}/> :
              id === "companion" ? <ProductFeatureVideo src="/assets/ola-go-detail/transfer-video-20261208/ola-to-go-transfer-4s-v4.mp4"
                poster="/assets/ola-go-detail/transfer-video-20261208/ola-to-go-transfer-poster.png" label={label} active={active} fit="contain"/> :
              <ProductFeatureVideo src={`/assets/ola-go-detail/videos-720p-20261201/${video}-transparent.webm`}
                poster={`/assets/ola-go-detail/videos-720p-20261201/${video}-transparent.png`} label={label} active={active} fit="contain"/>}
          </div>,
        };
      })}/>

    <ProductSceneCarousel id="olago-scenes" eyebrow={`02 / ${detail("scenes.label")}`} eyebrowPath={path("scenes.label")}
      title={detail("scenes.title")} titlePath={path("scenes.title")} label={detail("scenes.label")}
      previousLabel={detail("scenes.previous")} nextLabel={detail("scenes.next")}
      slides={sceneImages.map(item => {
        const resolved = cms.url(item.src);
        const src = item.id === "home" ? "/assets/ola-go-detail/scenes-20261202/home-close-16x9.png"
          : `/assets/ola-go-detail/scenes-wide-20261201/${item.id}${item.id === "journal" ? "-v2" : ""}.png`;
        return {id: item.id, src: resolved === item.src ? src : resolved, alt: detail(`scenes.${item.id}Alt`), hidden: cms.hidden(item.src), mediaPath: `media.${item.slot}.assetId`};
      })}/>

    <section className={styles.pair} aria-labelledby="olago-pair-title">
      <div className={styles.pairVisual} data-cms-path="media.asset_017e7987ef331c24.assetId"><Image src={pairImage==="/assets/product-scenes-20261103/olago-home.webp"?"/assets/ola-go-detail/cutout-20261202/ola-and-go-transparent.png":pairImage} alt={detail("pair.alt")} width={1090} height={1034} sizes="(max-width:900px) 92vw, 45vw"/></div>
      <div className={styles.pairCopy}><p className={styles.eyebrow} data-scroll-copy="" data-cms-path={path("pair.eyebrow")}>{detail("pair.eyebrow")}</p><h2 id="olago-pair-title" data-cms-path={path("pair.title")}>{detail("pair.title")}</h2><p data-scroll-copy="" data-cms-path={path("pair.body")}>{detail("pair.body")}</p><Link href="/products/ola" className={styles.textLink} data-cms-path={path("pair.link")}>{detail("pair.link")}<ArrowUpRight size={17}/></Link></div>
    </section>
  </main>;
}
