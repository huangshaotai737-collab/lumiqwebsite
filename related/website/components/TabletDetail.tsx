"use client";

import {ProductSectionGuide, ProductSpecifications} from "@/components/ProductSectionGuide";

import {useRef, type CSSProperties} from "react";
import {useLocale, useTranslations} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowUpRight, Check} from "lucide-react";
import Image from "@/components/content/ContentImage";
import ContentLines from "@/components/content/ContentLines";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import AddToCartButton from "@/components/cart/AddToCartButton";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import {Link} from "@/i18n/navigation";
import ProductFeatureShowcase from "./ProductFeatureShowcase";
import ProductFeatureVideo from "./ProductFeatureVideo";
import ProductSceneCarousel from "./ProductSceneCarousel";
import TabletDetailBranching from "./TabletDetailBranching";
import TabletDetailAdFree from "./TabletDetailAdFree";
import styles from "./TabletDetail.module.css";

const hero = "/assets/tablet-detail/original-20260915/tablet-hero-original-transparent.png";
const angle = "/assets/tablet-detail/original-20260915/tablet-three-quarter-transparent.png";
const reading = "/assets/tablet-detail/generated/tablet-reading-lifestyle-v2.png";
const family = "/assets/tablet-detail/generated/tablet-family-new-scene-20261026.png";
const imagime = "/assets/tablet-detail/five-ways/imagime-v1.jpg";
const parents = "/assets/western-scenes-20260908/tablet-parent-controls-v2.webp";

export default function TabletDetail() {
  const locale = useLocale();
  const detail = useTranslations("BrandTabletDetail");
  const path = (key:string) => `messages.${locale}.BrandTabletDetail.${key}`;
  const brandPath = (key:string) => `messages.${locale}.BrandTablet.${key}`;
  const t = useTranslations("Tablet");
  const brand = useTranslations("BrandTablet");
  const prices = useTranslations("BrandPlans.hardware");
  const cart = useCartCopy();
  const cms = useContentAdapter();
  const product = cms.snapshot.products.tablet;
  const root = useRef<HTMLElement>(null);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");

  const adFreeImage = cms.slot("asset_27bcf70b57b916d5");
  const experiences = [
    {image: angle, slot: "asset_20f8d29a9929cb10", alt: detail("angleAlt"), video:"classic-stories-720p-transparent.webm", poster:"classic-stories-720p-transparent.png"},
    {image: imagime, slot: "asset_8d201377bedb6b6b", alt: detail("imagimeAlt"), video:"imagime-720p.mp4", poster:"imagime-720p-poster.jpg"},
    {image: reading, alt: detail("scenes.readingAlt")},
    {image: adFreeImage.url, slot: "asset_27bcf70b57b916d5", alt: detail("adFreeAlt")},
  ];
  const scenes = [reading, family, "/assets/product-scenes-20261103/tablet-growth.webp", "/assets/product-scenes-20261103/tablet-stages.webp"];
  const sceneAlts = ["readingAlt", "familyAlt", "choicesAlt", "generationAlt"];
  const sceneSlots = ["asset_27170c74f4cc762f", "asset_4f5fb66ba7dc95fe", "asset_036ff7d78dd5ef35", "asset_60e4bc7ccaae7717"];
  const galleryReading = "/assets/tablet-detail/scenes-16x9-20261201/tablet-reading.png";
  const galleryGrowth = "/assets/tablet-detail/scenes-16x9-20261201/tablet-growth.png";
  const galleryImages = [galleryReading, "/assets/tablet-detail/scenes-16x9-20261201/tablet-retale-family.png", galleryGrowth, "/assets/tablet-detail/scenes-16x9-20261201/tablet-adfree-grandparent.png"];

  return <main ref={root} className={styles.page} style={{"--tablet-background": `url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="tablet-title">
      <Link href="/products" className={styles.back} data-cms-path={`messages.${locale}.Tablet.all`}><ArrowLeft size={19}/>{t("all").replace(/^←\s*/, "")}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroProduct} data-cms-path="media.asset_137d79f5442fc11a.assetId"><Image src={hero} alt={detail("deviceAlt")} width={2400} height={1376} priority sizes="(max-width: 900px) 88vw, 45vw"/></figure>
        <div className={styles.heroCopy}>
          <div className={styles.heroHeading}><p className={styles.productName} data-cms-path="products.tablet.name">{product.name}</p>
          <h1 id="tablet-title" data-cms-path={brandPath("hero.title")}><ContentLines text={brand("hero.title")}/></h1></div>
          <div className={styles.purchase}>
            <div className={styles.price}><span data-cms-path={`messages.${locale}.BrandPlans.hardware.msrp`}>{prices("msrp")}</span><strong data-cms-path="products.tablet.price.kind">{product.price.kind === "usd" ? `USD ${product.price.amount}` : cart.pending}</strong></div>
            <AddToCartButton productId="tablet" variant="buy-now" className={styles.primary} label={detail("buyNow")} labelPath={path("buyNow")}/>
          </div>
        </div>
      </div>
      <a href="#tablet-stories" className={styles.scrollCue} aria-label={detail("explore")} data-cms-path={path("explore")}><ArrowDown size={17}/></a>
    </section>

    <ProductSectionGuide product="tablet"/>
    <ProductFeatureShowcase id="tablet-stories" title={detail("features.title")} titlePath={path("features.title")} label={detail("features.label")}
      slides={experiences.map((experience, index) => ({
        id: `tablet-story-${index + 1}`,
        label: brand(`stories.story${index + 1}Title`),
        labelPath: brandPath(`stories.story${index + 1}Title`),
        description: brand(`stories.story${index + 1}Body`),
        descriptionPath: brandPath(`stories.story${index + 1}Body`),
        preview: index === 0 ? <Image src={angle} alt={experience.alt} fill sizes="(max-width: 760px) 88vw, 50vw" style={{objectFit:"contain",padding:"var(--tablet-preview-inset, 5%)"}}/> : undefined,
        mediaPath: experience.slot && `media.${experience.slot}.assetId`,
        media: index === 2 ? (active:boolean)=><TabletDetailBranching active={active}/> : index === 3
          ? (active:boolean)=><TabletDetailAdFree active={active} label={brand("stories.story4Title")}><Image data-cms-path="media.asset_27bcf70b57b916d5.assetId" src={adFreeImage.assetId || adFreeImage.hidden ? adFreeImage.url : "/assets/tablet-detail/adfree-20261201/side-reading.png"} alt={detail("adFreeAlt")} fill sizes="(max-width: 760px) 88vw, 58vw" style={{objectFit:"contain"}}/></TabletDetailAdFree>
          : experience.video && cms.url(experience.image) === experience.image
          ? (active:boolean)=><ProductFeatureVideo src={`/assets/tablet-detail/videos-20261201/${experience.video}`} poster={`/assets/tablet-detail/videos-20261201/${experience.poster}`} label={brand(`stories.story${index + 1}Title`)} active={active} fit={index === 0 ? "contain" : "cover"}/>
          : <Image src={experience.image} alt={experience.alt} fill sizes="(max-width: 760px) 88vw, 58vw" style={{objectFit: "contain"}}/>,
      }))}/>

    <ProductSceneCarousel id="tablet-everyday" eyebrow={t("activeTag")} eyebrowPath={`messages.${locale}.Tablet.activeTag`} title={detail("scenes.title")} titlePath={path("scenes.title")} label={detail("scenes.label")}
      previousLabel={detail("scenes.previous")} nextLabel={detail("scenes.next")}
      slides={scenes.map((src, index) => {
        const resolved = cms.url(src);
        const useGalleryImage = resolved === src;
        return {id: `tablet-scene-${index + 1}`, src: useGalleryImage ? galleryImages[index] : resolved,
          alt: detail(`scenes.${sceneAlts[index]}`), hidden: cms.hidden(src), mediaPath: `media.${sceneSlots[index]}.assetId`};
      })}/>

    <section className={styles.parents} aria-labelledby="tablet-parents-title">
      <header className={styles.sectionHeading}><p className={styles.eyebrow} data-cms-path={brandPath("parents.eyebrow")}>{brand("parents.eyebrow")}</p><h2 id="tablet-parents-title" data-cms-path={brandPath("parents.title")}>{brand("parents.title")}</h2></header>
      <div className={styles.parentLayout}>
        <figure data-cms-path="media.asset_b6773280778a1b03.assetId"><Image src={parents} alt={detail("parentAlt")} width={3264} height={2448} sizes="(max-width: 900px) 88vw, 53vw"/></figure>
        <div className={styles.parentCopy}><ul>{[1, 2, 3, 4, 5].map(number => <li key={number}><Check size={16} aria-hidden="true"/><div><h3 data-cms-path={brandPath(`parents.item${number}Title`)}>{brand(`parents.item${number}Title`)}</h3><p data-cms-path={brandPath(`parents.item${number}Body`)}>{brand(`parents.item${number}Body`)}</p></div></li>)}</ul></div>
      </div>
    </section>

    <section className={styles.print} aria-labelledby="tablet-print-title">
      <figure data-cms-path="media.asset_8d201377bedb6b6b.assetId"><Image src={imagime} alt={detail("imagimeAlt")} width={1448} height={1086} sizes="(max-width: 760px) 88vw, 45vw"/></figure>
      <div>
        <p className={styles.eyebrow} data-cms-path={path("print.eyebrow")}>{detail("print.eyebrow")}</p>
        <h2 id="tablet-print-title" data-cms-path={path("print.title")}><ContentLines text={detail("print.title")}/></h2>
        <p className={styles.body} data-scroll-copy="" data-cms-path={path("print.body")}>{detail("print.body")}</p>
        <Link href="/products/print" className={styles.textLink} data-cms-path={path("print.link")}>{detail("print.link")}<ArrowUpRight size={17}/></Link>
      </div>
    </section>

    <section id="tablet-reading-design" className={styles.specs} aria-labelledby="tablet-reading-title"><div className={styles.specsVideo}><ProductFeatureVideo src="/assets/tablet-detail/reading-design-20261202/tablet-turn-transparent.webm" poster="/assets/tablet-detail/reading-design-20261202/poster-transparent.png" label={detail("deviceAlt")} active fit="contain"/></div><h2 id="tablet-reading-title" data-cms-path={path("readingTitle")}>{detail("readingTitle")}</h2></section>
    <ProductSpecifications product="tablet"/>
    <aside className={styles.privacy}><div><h2 data-cms-path={brandPath("privacy.title")}>{brand("privacy.title")}</h2><p data-cms-path={brandPath("privacy.body")}>{brand("privacy.body")}</p></div><nav aria-label={detail("privacyLabel")}><Link href="/legal/privacy" data-cms-path={brandPath("privacy.link")}>{brand("privacy.link")}<ArrowUpRight size={15}/></Link><Link href="/faq#faq-question-9" data-cms-path={path("faq")}>{detail("faq")}<ArrowUpRight size={15}/></Link></nav></aside>
  </main>;
}
