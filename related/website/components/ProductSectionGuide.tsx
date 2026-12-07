"use client";

import {useLocale, useTranslations} from "next-intl";
import styles from "./ProductSectionGuide.module.css";

type DetailProduct = "ola" | "tablet";
const featureIds = {ola: "design", tablet: "tablet-stories"};

export function ProductSectionGuide({product}: {product: DetailProduct}) {
  const locale = useLocale();
  const t = useTranslations("BrandDetailNavigation");
  const overview = useTranslations(product === "ola" ? "Pal" : "BrandTablet");
  const intro = product === "ola" ? "lede" : "hero.body";
  return <section id="product-introduction" className={styles.guide} aria-labelledby="product-intro-title">
    <h2 id="product-intro-title" data-cms-path={`messages.${locale}.BrandDetailNavigation.overview`}>{t("overview")}</h2>
    <p data-cms-path={`messages.${locale}.${product === "ola" ? "Pal" : "BrandTablet"}.${intro}`}>{overview(intro)}</p>
    <nav aria-label={t("overview")}>
      <a href={`#${featureIds[product]}`} data-cms-path={`messages.${locale}.BrandDetailNavigation.features`}>{t("features")} ↓</a>
      <a href="#product-specifications" data-cms-path={`messages.${locale}.BrandDetailNavigation.specifications`}>{t("specifications")} ↓</a>
    </nav>
  </section>;
}

export function ProductSpecifications({product}: {product: DetailProduct}) {
  const locale = useLocale();
  const t = useTranslations("BrandDetailNavigation");
  const tablet = useTranslations("Tablet");
  const rows = product === "ola"
    ? ["display", "interaction", "companion"].map(key => ({key, value: t(`ola.${key}`), path: `BrandDetailNavigation.ola.${key}`}))
    : [["display","spec1"], ["reading","spec3"], ["languages","spec4"]].map(([key,field]) => ({key, value: tablet(field), path: `Tablet.${field}`}));
  return <section id="product-specifications" className={styles.specs} aria-labelledby="specifications-title">
    <h2 id="specifications-title" data-cms-path={`messages.${locale}.BrandDetailNavigation.specifications`}>{t("specifications")}</h2>
    <dl>{rows.filter(row => row.value.trim()).map(row => <div key={row.key}>
      <dt data-cms-path={`messages.${locale}.BrandDetailNavigation.${row.key}`}>{t(row.key)}</dt>
      <dd data-cms-path={`messages.${locale}.${row.path}`}>{row.value}</dd>
    </div>)}</dl>
  </section>;
}
