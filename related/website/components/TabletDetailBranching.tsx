"use client";
import {useLocale} from "next-intl";
import Image from "next/image";
import {Route, House} from "lucide-react";
import styles from "./TabletDetailBranching.module.css";

export default function TabletDetailBranching({active}:{active:boolean}) {
  const locale=useLocale();
  const labels=locale==="zh-hant"?["走過小木橋","穿過森林光徑","探訪蘑菇小屋"]:locale==="ja"?["木の橋を渡る","木漏れ日の道へ","きのこの家へ"]:["Cross the little bridge","Follow the sunlit trail","Visit the mushroom house"];
  const icons=[<svg key="bridge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 19V5m18 14V5M3 8c5 8 13 8 18 0M3 17h18M7 12v5m5-3v3m5-5v5"/></svg>,<Route key="path" strokeWidth={1.5}/>,<House key="house" strokeWidth={1.5}/>];
  return <div className={styles.scene} data-active={active} aria-label={locale==="zh-hant"?"三條路，三種故事走向":locale==="ja"?"3つの道から選ぶ、童話の森の物語":"Three paths through a fairy tale forest"}>
    <div className={styles.tablet}><Image src="/assets/tablet-detail/branching-20261201/forest-tablet.png" alt={locale==="zh-hant"?"稍微後傾的橙色平板，螢幕呈現森林三岔路":locale==="ja"?"少し後ろに傾いたオレンジ色のタブレット。画面には森の3つの道":"Orange tablet leaning gently back, displaying three forest paths"} width={1536} height={1024} sizes="(max-width:760px) 88vw, 58vw"/></div>
    <div className={styles.choices}>{labels.map((label,index)=><div className={styles.choice} key={label}><span className={styles.icon} aria-hidden="true">{icons[index]}</span><span className={styles.label}>{label}</span></div>)}</div>
  </div>;
}
