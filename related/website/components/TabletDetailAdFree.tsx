"use client";

import {useLocale, useTranslations} from "next-intl";
import type {ReactNode} from "react";
import styles from "./TabletDetailAdFree.module.css";

export default function TabletDetailAdFree({active, children, label}: {active:boolean; children:ReactNode; label:string}) {
  const t = useTranslations("BrandTabletDetail");
  const locale = useLocale();
  return <div className={styles.scene} data-active={active}>
    <div className={styles.picture}>{children}
    <div className={styles.badge} role="img" aria-label={label}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="2"/>
        <text x="32" y="40" textAnchor="middle" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="28" fontWeight="600">ad</text>
        <path d="M13 51 51 13" stroke="white" strokeWidth="5"/>
        <path d="M13 51 51 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span data-cms-path={`messages.${locale}.BrandTabletDetail.adFreeBadge`}>{t("adFreeBadge")}</span>
    </div></div>
  </div>;
}
