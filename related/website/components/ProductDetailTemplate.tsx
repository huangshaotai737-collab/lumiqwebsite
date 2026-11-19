"use client";
import {useTranslations} from "next-intl";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useCartCopy} from "@/components/content/useCartCopy";
import {isProductId} from "@/lib/cart";
import {ProductPageFrame, ProductHero, ProductClosing} from "@/components/ProductPresentation";
import AddToCartButton from "@/components/cart/AddToCartButton";


import { type ReactNode } from "react";
import { preload } from "react-dom";
import { Link } from "@/i18n/navigation";

import ProductFeatureSection, {type ProductVisual, type ProductIndexItem} from "@/components/ProductFeatureSection";
export type {ProductVisual, ProductIndexItem} from "@/components/ProductFeatureSection";
export type ProductScene = {eyebrow?:string;title:string;preserveTitlePunctuation?:boolean;body:string;image:ProductVisual;items:ProductIndexItem[]};
type ProductStory = ProductScene;
type ProductSection = {eyebrow?:string;title:string;preserveTitlePunctuation?:boolean;intro?:string;items:ProductIndexItem[];image?:ProductVisual};

type ProductDetailTemplateProps = {
  slug: string;
  accent: string;
  accentSoft: string;
  backLabel: string;
  productName: string;
  title: string;
  preserveTitlePunctuation?: boolean;
  lede: string;
  conceptNotice?: string;
  priceLabel: string;
  priceQualifier?: string;
  compactHeroPriceLabel?: boolean;
  ctaLabel: string;
  heroImage: ProductVisual;
  heroOptions?: ReactNode;
  story: ProductStory;
  scenes: ProductScene[];
  features: ProductSection;
  darkSection?: ProductSection;
  extraSection?: ProductSection;
  finalTitle: string;
  finalBody: string;
  secondaryAction?: { href: string; label: string };
  afterFeatures?: ReactNode;
  hideDarkSection?: boolean;
  afterFeaturesCount?:number;
  afterContent?:ReactNode;
};

export default function ProductDetailTemplate({
  slug,
  accent,
  backLabel,
  productName,
  title,
  preserveTitlePunctuation,
  conceptNotice,
  priceLabel,
  priceQualifier,
  compactHeroPriceLabel = false,
  ctaLabel,
  heroImage,
  heroOptions,
  story,
  scenes,
  features,
  darkSection,
  extraSection,
  finalTitle,
  finalBody,
  secondaryAction,
  afterFeatures,
  hideDarkSection = false,
  afterContent,
}: ProductDetailTemplateProps) {
  const cms = useContentAdapter();
  const copy = useCartCopy();
  const prices = useTranslations("BrandPlans");
  const vip = slug === "tablet" || slug === "ola" ? prices(`hardware.${slug}Vip`) : null;
  if (vip) priceQualifier=prices("hardware.msrp");
  if (isProductId(slug)) {
    const product = cms.snapshot.products[slug];
    productName = product.name;
    priceLabel = product.price.kind === "usd" ? `USD ${product.price.amount}` : product.price.kind === "included" || slug === "nest" ? priceLabel : copy.pending;
  }

  preload("/assets/fonts/barlow-condensed-semibold.ttf", {
    as: "font", type: "font/ttf", crossOrigin: "anonymous",
  });
  const usdPrice = priceLabel.startsWith("USD ");
  if (usdPrice && !priceQualifier) priceQualifier = prices("hardware.msrp");
  const price = <p className={`pd-price${usdPrice ? " pd-price--usd" : ""}${compactHeroPriceLabel ? " pd-price--compact" : ""}`}>
    {priceQualifier && <span className="pd-price-qualifier">{priceQualifier}</span>}
    <span className="pd-price-value">{priceLabel}</span>
    {vip && <span className="pd-vip-price"><span>{prices("hardware.vip")}</span><span>USD {vip}</span></span>}
  </p>;

  return <ProductPageFrame slug={slug} accent={accent}>
    <ProductHero name={productName} title={title} image={heroImage} backLabel={backLabel}
      preservePunctuation={preserveTitlePunctuation} options={heroOptions} sideActions={slug === "ola"}
      highlights={features.items.map(item=>item.title)}
      actions={<>{price}<Link href="/prelaunch" className="pd-primary-action">{ctaLabel}</Link></>}/>
    <ProductFeatureSection id="product-explore" {...story} intro={story.body}/>
    {scenes.map(scene=><ProductFeatureSection key={scene.title} {...scene} intro={scene.body}/>)}
    <ProductFeatureSection {...features}/>
    {afterFeatures}
    {darkSection && !hideDarkSection && <ProductFeatureSection {...darkSection}/>}
    {extraSection && <ProductFeatureSection {...extraSection}/>}
    <ProductClosing name={productName} title={finalTitle} image={heroImage}
      body={<>{finalBody}{conceptNotice && <p>{conceptNotice}</p>}</>}>
      {price}
      <Link href="/prelaunch" className="pd-primary-action">{ctaLabel}</Link>
      <AddToCartButton productId={slug}/>
      {secondaryAction && <Link href={secondaryAction.href} className="pd-secondary-action">{secondaryAction.label}</Link>}
    </ProductClosing>
    {afterContent}
  </ProductPageFrame>;
}
