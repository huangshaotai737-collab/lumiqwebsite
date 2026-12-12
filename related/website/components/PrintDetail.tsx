"use client";

import {printCopy, type printFieldsByLocale} from "@/lib/generated/platform/brand-quick-edit";
import {Fragment, useRef, type CSSProperties} from "react";
import Image from "@/components/content/ContentImage";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft} from "lucide-react";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import AddToCartButton from "@/components/cart/AddToCartButton";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import type {Locale} from "@/i18n/routing";
import styles from "./PrintDetail.module.css";
import ProductFeatureShowcase from "./ProductFeatureShowcase";
import ProductSceneCarousel from "./ProductSceneCarousel";
import PrintDetailStoryVideo from "./PrintDetailStoryVideo";

function PrintDetailTitle({text}: {text: string}) {
  return text.split("\n").map((phrase, index) => <Fragment key={phrase}>{index > 0 && <br/>}<span className={styles.titlePhrase}>{phrase}</span></Fragment>);
}

export default function PrintDetail() {
  const locale = useLocale() as Locale;
  const cms = useContentAdapter();
  const c = printCopy(locale, cms.snapshot.messages[locale].BrandPrintPage as typeof printFieldsByLocale[Locale]);
  const path = (key:string) => `messages.${locale}.BrandPrintPage.${key}`;
  const panelKeys = ["story", "hardcover", "delivery"];
  const t = useTranslations("Book");
  const cartCopy = useCartCopy();
  const product = cms.snapshot.products.print;
  const root = useRef<HTMLElement>(null);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const asset = (name: string) => cms.url(`/assets/print-detail/consistent-20260907/${name}.webp`);
  const details = [
    {id: "imagime", image: asset("pages"), alt: c.alts[0]},
    {id: "hardcover", image: asset("craft"), alt: c.alts[1]},
    {id: "delivery", image: asset("gift"), alt: c.alts[2]},
  ];
  const originalPages = asset("pages");
  const specificationImage = cms.url("/assets/products/lumiq-print.png");
  const galleryImages = [
    "/assets/print-detail/scenes-wide-20261201/solo-reading.webp",
    "/assets/print-detail/scenes-wide-20261201/bookshelf.webp",
    "/assets/print-detail/scenes-wide-20261201/table-reading.webp",
  ];
  const scenes: import("./ProductSceneCarousel").ProductSceneSlide[] = [
    {id: "reading", src: asset("reading"), alt: c.alts[3]},
    {id: "gift", src: asset("gift"), alt: c.alts[2]},
    {id: "pages", src: originalPages, alt: c.alts[0]},
  ].map((item, index) => {
    const useGalleryImage = Boolean(cms.media(galleryImages[index])?.assetId) || item.src === `/assets/print-detail/consistent-20260907/${item.id}.webp`;
    return {...item, mediaPath: cms.field(galleryImages[index]), src: useGalleryImage ? cms.url(galleryImages[index]) : item.src, alt: useGalleryImage ? c.galleryAlts[index] : item.alt};
  });
  scenes.push({id: "tablet-book", mediaPath: cms.field("/assets/print-detail/scenes-wide-20261201/tablet-book.webp"), src: cms.url("/assets/print-detail/scenes-wide-20261201/tablet-book.webp"), alt: c.galleryAlts[3]});

  return <main ref={root} className={styles.page} style={{"--pearl-image": `url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="print-title">
      <a className={styles.back} href={`/${locale}/products`}><ArrowLeft size={20}/>{t("all").replace(/^←\s*/, "")}</a>
      <div className={styles.heroStage}>
        <figure className={styles.heroPortrait} data-cms-path="media.asset_a13cd8b7515ae501.assetId"><Image src={cms.url("/assets/products/lumiq-print.png")} alt={c.heroAlt} width={1254} height={1254} preload unoptimized sizes="(max-width:900px) 88vw, 38vw"/></figure>
        <div className={styles.heroCopy}>
          <div className={styles.heroHeading}><p className={styles.productName} data-cms-path="products.print.name">{product.name}</p>
          <h1 id="print-title" data-cms-path={`messages.${locale}.Book.titleBefore messages.${locale}.Book.titleEm`}>
            <span data-cms-path={`messages.${locale}.Book.titleBefore`}>{t("titleBefore")}</span><br/>
            <span data-cms-path={`messages.${locale}.Book.titleEm`}>{t("titleEm")}</span>
          </h1></div>
          <div className={styles.purchase}><div className={styles.price}><span>{c.price}</span><strong data-cms-path="products.print.price.kind">{product.price.kind === "usd" ? `USD ${product.price.amount}` : cartCopy.pending}</strong></div><AddToCartButton productId="print" variant="buy-now" className={styles.primary}/></div>
        </div>
      </div>
      <a className={styles.scrollCue} href="#print-details" aria-label={c.explore}><ArrowDown size={17}/></a>
    </section>

    <ProductFeatureShowcase id="print-details" titlePath={path("detailTitle")} title={<PrintDetailTitle text={c.detailTitle}/>} label={c.detailLabel}
      slides={details.map((item, index) => ({
        id: item.id,
        labelPath: path(panelKeys[index]+"Title"),
        descriptionPath: path(panelKeys[index]+"Body"),
        label: c.labels[index],
        description: c.descriptions[index],
        media: index < 2 && item.image === `/assets/print-detail/consistent-20260907/${index === 0 ? "pages" : "craft"}.webp`
          ? (active: boolean) => <PrintDetailStoryVideo active={active} label={c.labels[index]} kind={index === 0 ? "story" : "hardcover"}/>
          : <Image className={styles.featureImage} src={item.image} alt={item.alt} width={1800} height={1344} unoptimized sizes="(max-width:900px) 92vw, 62vw"/>,
      }))}/>

    <ProductSceneCarousel id="print-gallery" eyebrow={c.galleryLabel} titlePath={path("galleryTitle")} title={<PrintDetailTitle text={c.galleryTitle}/>} label={c.galleryAria}
      previousLabel={c.previous} nextLabel={c.next} slides={scenes}/>

    <section id="print-specifications" className={styles.specifications} aria-label={c.specsLabel}>
      <figure className={styles.closedBook}>
        <Image src={specificationImage === "/assets/products/lumiq-print.png" ? cms.url("/assets/print-detail/specifications-20261201/book-angle-reference.png") : specificationImage} alt={locale === "zh-hant" ? "一本閉合的 Lumiq Print 精裝故事書，直立並稍微後傾的斜側視角" : locale === "ja" ? "立てて少し後ろに傾けた、一冊の Lumiq Print 絵本" : "One closed Lumiq Print hardcover standing upright and leaning gently back in three-quarter view"} width={1254} height={1254} unoptimized sizes="(max-width:900px) 88vw, 40vw"/>
      </figure>
      <div><dl>{c.specs.map((label, index) => <div key={label}><dt>{label}</dt><dd>{c.values[index]}</dd></div>)}</dl><p className={styles.note}>{c.note}</p></div>
    </section>
  </main>;
}
