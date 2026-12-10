"use client";
import {useLocale, useTranslations} from "next-intl";
import Image from "@/components/content/ContentImage";
import {Route, House} from "lucide-react";
import styles from "./TabletDetailBranching.module.css";

export default function TabletDetailBranching({active}:{active:boolean}) {
  const locale=useLocale();
  const t = useTranslations("BrandTabletDetail.branching");
  const choices = ["bridge", "trail", "house"];
  const icons=[<svg key="bridge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 19V5m18 14V5M3 8c5 8 13 8 18 0M3 17h18M7 12v5m5-3v3m5-5v5"/></svg>,<Route key="path" strokeWidth={1.5}/>,<House key="house" strokeWidth={1.5}/>];
  return <div className={styles.scene} data-active={active} aria-label={t("label")}>
    <div className={styles.tablet}><Image src="/assets/tablet-detail/branching-20261201/forest-tablet.png" alt={t("alt")} width={1536} height={1024} sizes="(max-width:760px) 88vw, 58vw"/></div>
    <div className={styles.choices}>{choices.map((id,index)=><div className={styles.choice} key={id}><span className={styles.icon} aria-hidden="true">{icons[index]}</span><span className={styles.label} data-cms-path={`messages.${locale}.BrandTabletDetail.branching.${id}`}>{t(id)}</span></div>)}</div>
  </div>;
}
