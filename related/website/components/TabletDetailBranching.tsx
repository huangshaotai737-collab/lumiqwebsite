"use client";
import {useLocale} from "next-intl";
import Image from "next/image";
import {Leaf, Trees, House, Route} from "lucide-react";
import styles from "./TabletDetailBranching.module.css";

export default function TabletDetailBranching({active}:{active:boolean}) {
  const locale=useLocale();
  const labels=locale==="zh-hant"?["走過小木橋","穿過森林光徑","探訪蘑菇小屋"]:locale==="ja"?["木の橋を渡る","木漏れ日の道へ","きのこの家へ"]:["Cross the little bridge","Follow the sunlit trail","Visit the mushroom house"];
  const icons=[Route,Trees,House];
  return <div className={styles.scene} data-active={active} aria-label={locale==="zh-hant"?"三條路，三種故事走向":"Three paths through a fairy tale forest"}>
    <div className={styles.tablet}><Image src="/assets/tablet-detail/branching-20261201/forest-tablet.png" alt={locale==="zh-hant"?"稍微後傾的橙色平板，螢幕呈現森林三岔路":"Orange tablet leaning gently back, displaying three forest paths"} width={1536} height={1024} sizes="(max-width:760px) 88vw, 58vw"/></div>
    <div className={styles.choices}>{labels.map((label,index)=>{const Icon=icons[index];return <div className={styles.choice} key={label}><Leaf className={styles.leaf} size={21}/><Icon className={styles.symbol} strokeWidth={1.3}/><span>{label}</span><small>0{index+1}</small></div>;})}</div>
  </div>;
}
