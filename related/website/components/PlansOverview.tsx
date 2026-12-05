"use client";

import {useLocale, useTranslations} from "next-intl";
import {useEffect, useRef, useState} from "react";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import Heading from "@/components/Heading";
import {parsePlanPrice, type PlanPrice} from "@/lib/plan-price";
import styles from "./PlansOverview.module.css";

type Value = string | boolean | PlanPrice;
type Row = {id: string; label: string; values: Value[]};
type Column = {id: string; name: string; description: string};
type Props = {tabletRows: Row[]; olaRows: Row[]; oneRows: Row[]; tabletColumns: Column[]; olaColumns: Column[]};

export default function PlansOverview({tabletRows, olaRows, oneRows, tabletColumns, olaColumns}: Props) {
  const locale = useLocale();
  const t = useTranslations("Plans");
  const b = useTranslations("BrandPlans");
  const cms = useContentAdapter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [horizontalOverflow, setHorizontalOverflow] = useState(false);
  useEffect(() => {
    const region = scrollRef.current;
    if (!region) return;
    const measure = () => setHorizontalOverflow(region.scrollWidth > region.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(region);
    if (region.firstElementChild) observer.observe(region.firstElementChild);
    measure();
    return () => observer.disconnect();
  }, []);
  const L = (en: string, zh: string, ja: string) => locale === "zh-hant" ? zh : locale === "ja" ? ja : en;
  const name = (id: "tablet" | "ola" | "print" | "nest") => cms.snapshot.products[id].name;
  const none = "—";
  const hardwarePrice = (id: "tablet" | "ola" | "print" | "nest") => {
    const price = cms.snapshot.products[id].price;
    return price.kind === "usd" ? `USD ${price.amount}` : t("pricePending");
  };
  const fee = (rows: Row[], index: number, period: keyof PlanPrice) => {
    const value = rows.find(r => r.id === "monthlyFee")?.values[index];
    const price = typeof value === "object" ? value : typeof value === "string" ? parsePlanPrice(value) : null;
    return price ? `USD ${price[period]}` : none;
  };
  const format = (value: Value | undefined) => {
    if (typeof value === "boolean") return value ? b("included") : b("notIncluded");
    if (typeof value !== "string" || value === "-" || !value) return none;
    if (value === "Unlimited") return t("unlimited");
    const days = value.match(/^(\d+) days$/);
    if (days) return t("days", {count: days[1]});
    const minutes = value.match(/^(\d+) min \/ month$/);
    if (minutes) return b("ola.minutesPerMonth", {count: minutes[1]});
    return value.replace(/^\$(\d)/, "USD $1");
  };
  const row = (id: string, label: string, values: (Value | undefined)[]) => (
    <tr key={id} data-feature={id}>
      <th scope="row">{label}</th>
      {values.map((value, index) => <td key={index} className={index === 5 ? styles.one : undefined}>{format(value)}</td>)}
    </tr>
  );
  const group = (id: string, label: string) => <tr className={styles.group}><th colSpan={9}><span>{id}</span>{label}</th></tr>;
  const rule = (label: string, body: string) => <tr className={styles.rule}><th scope="row">{label}</th><td colSpan={8}>{body}</td></tr>;
  const trial = (rows: Row[], index: number) => rows.find(r => r.id === "freeTrial")?.values[index];

  return (
    <section id="plans-overview" className={`container ${styles.section}`} aria-labelledby="plans-overview-title">
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker}>LUMIQ · {L("AT A GLANCE", "方案總覽", "プラン一覧")}</span>
          <Heading as="h2" id="plans-overview-title">{L("All your options, together", "裝置與訂閱方案總表", "デバイスとプランをまとめて比較")}</Heading>
          <p>{b("one.intro")}</p>
        </div>
        <span id="plans-overview-hint" className={styles.hint}>
          {horizontalOverflow ? L("Swipe horizontally to compare plans", "左右滑動比較所有方案", "左右にスクロールしてプランを比較") : L("Scroll vertically to view all details", "上下滾動查看完整內容", "上下にスクロールして詳細を確認")}
          <span aria-hidden>{horizontalOverflow ? "↔" : "↕"}</span>
        </span>
      </div>
      <div ref={scrollRef} className={styles.scroll} role="region" tabIndex={0} aria-labelledby="plans-overview-title" aria-describedby="plans-overview-hint">
        <table className={styles.table}>
          <caption className="plan-sr-only">{L("Device prices, subscriptions and included features", "裝置價格、訂閱費用與完整權益", "デバイス価格、利用料金と機能の比較")}</caption>
          <colgroup><col className={styles.labelColumn} />{Array.from({length: 8}, (_,i) => <col key={i} />)}</colgroup>
          <thead><tr>
            <th scope="col">{L("Compare", "比較項目", "比較項目")}</th>
            {tabletColumns.map(c => <th scope="col" key={c.id}><small>LumiqTablet</small><strong>{c.name}</strong></th>)}
            {olaColumns.map(c => <th scope="col" key={c.id}><small>LumiqOla</small><strong>{c.name}</strong></th>)}
            <th scope="col" className={styles.one}><small>Tablet Pro + Ola Pro</small><strong>{b("one.name")}</strong></th>
            <th scope="col"><small>{L("Personalized book", "個人化故事書", "パーソナライズ絵本")}</small><strong>{name("print")}</strong></th>
            <th scope="col"><small>{L("Family display", "家庭共享螢幕", "家族用ディスプレイ")}</small><strong>{name("nest")}</strong></th>
          </tr></thead>
          <tbody>
            {group("01", L("Devices & prices", "裝置與價格", "デバイスと価格"))}
            {row("device", L("Device", "對應裝置", "対応デバイス"), [name("tablet"),name("tablet"),name("tablet"),t("palTitle"),t("palTitle"),"Tablet + Ola",name("print"),name("nest")])}
            {row("audience", L("Experience", "產品內容", "体験"), [b("tablet.audience"),b("tablet.audience"),b("tablet.audience"),b("ola.audience"),b("ola.audience"),b("tierDescriptions.one"),t("printBlurb"),t("nestBlurb")])}
            {row("hardware-price", L("Device suggested price", "裝置建議售價", "デバイス希望小売価格"), [hardwarePrice("tablet"),hardwarePrice("tablet"),hardwarePrice("tablet"),hardwarePrice("ola"),hardwarePrice("ola"),none,hardwarePrice("print"),hardwarePrice("nest")])}
            {row("vip-price", L("Device VIP price from", "裝置 VIP 起價", "デバイス VIP 最低価格"), [0,0,0,1,1,2,2,2].map(i => i === 2 ? none : `USD ${b(i === 0 ? "hardware.tabletVip" : "hardware.olaVip")}`))}
            {group("02", L("Subscriptions & trial", "訂閱費用與試用", "料金と無料体験"))}
            {row("monthly", L("Suggested monthly price", "建議月費", "月額参考価格"), [fee(tabletRows,0,"monthly"),fee(tabletRows,1,"monthly"),fee(tabletRows,2,"monthly"),fee(olaRows,0,"monthly"),fee(olaRows,1,"monthly"),fee(oneRows,0,"monthly"),none,none])}
            {row("yearly", L("Suggested annual total", "建議年費（全年）", "年間参考価格（総額）"), [fee(tabletRows,0,"yearly"),fee(tabletRows,1,"yearly"),fee(tabletRows,2,"yearly"),fee(olaRows,0,"yearly"),fee(olaRows,1,"yearly"),fee(oneRows,0,"yearly"),none,none])}
            {row("trial", t("freeTrial"), [trial(tabletRows,0),trial(tabletRows,1),trial(tabletRows,2),trial(olaRows,0),trial(olaRows,1),trial(oneRows,0),none,none])}
            {row("plan", L("Plan", "方案內容", "プラン内容"), [...tabletColumns.map(c=>c.description),...olaColumns.map(c=>c.description),b("tierDescriptions.one"),none,none])}
            {group("03", L("Tablet stories & creativity", "Tablet 故事與創作權益", "Tablet の物語と創作"))}
            {tabletRows.filter(r=>!["monthlyFee","freeTrial"].includes(r.id)).map(r => row(`tablet-${r.id}`,r.label,[...r.values,none,none,r.values[2],none,none]))}
            {group("04", L("Ola companionship", "Ola 陪伴權益", "Ola のコンパニオン機能"))}
            {olaRows.filter(r=>!["monthlyFee","freeTrial"].includes(r.id)).map(r => row(`ola-${r.id}`,r.label,[none,none,none,...r.values,r.values[1],none,none]))}
            {group("05", L("Included in LumiqOne", "LumiqOne 整合內容", "LumiqOne に含まれるプラン"))}
            {row("one-tablet", b("one.tablet"), [none,none,none,none,none,b("one.tabletIncluded"),none,none])}
            {row("one-ola", b("one.ola"), [none,none,none,none,none,b("one.olaIncluded"),none,none])}
            {group("06", L("Trial & payment details", "試用與付款說明", "無料体験とお支払い"))}
            {rule(L("Trial & payment", "試用與付款規則", "無料体験とお支払い"), b("trialNotice"))}
            {rule(L("Reading this table", "表格說明", "表の見方"), L("Device prices and subscription fees are listed separately. LumiqOne includes Tablet Pro and Ola Pro. A dash means not applicable or not specified.", "裝置售價與訂閱費用分列。LumiqOne 包含 Tablet Pro 與 Ola Pro。「—」表示不適用或未提供該項資料。", "デバイス価格と利用料金は別々に表示しています。LumiqOne は Tablet Pro と Ola Pro を含みます。「—」は対象外または情報未提供を示します。"))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
