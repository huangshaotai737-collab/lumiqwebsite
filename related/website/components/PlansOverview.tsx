"use client";

import {useTranslations} from "next-intl";
import {useEffect, useRef, useState} from "react";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import Heading from "@/components/Heading";
import {planValueForPeriod, planValueText, type Billing, type PlanCell, type PlanField, type PlanTable} from "@/lib/plan-comparison";
import styles from "./PlansOverview.module.css";

type Product = "tablet" | "ola" | "nest" | "print";
type Props = {tables: Record<"tablet" | "ola" | "one", PlanTable>; labels: Record<string, string>};

const notApplicable = {value: "—", path: ""};
const blank = {value: "", path: ""};

function row(id: string, label: PlanField, values: PlanField[]) {
  return (
    <tr key={id} data-feature={id}>
      <th scope="row" data-cms-path={label.path}>{label.value}</th>
      {values.map((field, index) => <td key={index} className={index === 5 ? styles.one : undefined} data-cms-path={field.path}>{field.value}</td>)}
    </tr>
  );
}

function group(number: string, label: PlanField) {
  return <tr className={styles.group}><th colSpan={9} data-cms-path={label.path}><span>{number}</span>{label.value}</th></tr>;
}

function rule(label: PlanField, body: PlanField) {
  return <tr className={styles.rule}><th scope="row" data-cms-path={label.path}>{label.value}</th><td colSpan={8} data-cms-path={body.path}>{body.value}</td></tr>;
}

function column(id: string, description: PlanField, name: PlanField, className?: string) {
  return (
    <th key={id} scope="col" className={className} data-cms-path={`${description.path} ${name.path}`}>
      <small data-cms-path={description.path}>{description.value}</small>
      <strong data-cms-path={name.path}>{name.value}</strong>
    </th>
  );
}

export default function PlansOverview({tables: {tablet, ola, one}, labels}: Props) {
  const cms = useContentAdapter();
  const t = useTranslations();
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

  const message = (key: string): PlanField => ({value: t(key), path: `messages.${cms.locale}.${key}`});
  const overview = (key: string) => message(`BrandPlansOverview.${key}`);
  const productName = (id: Product): PlanField => ({value: cms.snapshot.products[id].name, path: `products.${id}.name`});
  const hardwarePrice = (id: Product): PlanField => {
    const {price} = cms.snapshot.products[id];
    return {value: price.kind === "usd" ? `USD ${price.amount}` : t("Plans.pricePending"), path: `products.${id}.price.kind`};
  };
  const display = (cell: PlanCell, billing: Billing = "monthly"): PlanField => {
    const {value, path, fee} = planValueForPeriod(cell, billing);
    if (fee) return {value: `USD ${value}`, path};
    const text = planValueText(value, labels);
    return {value: text && text !== "-" ? text.replace(/^\$(\d)/, "USD $1") : "—", path};
  };
  const subscriptionRow = (id: "monthlyFee" | "freeTrial", billing: Billing = "monthly") => [
    ...[tablet, ola, one].flatMap(table => {
      const cells = table.rows.find(item => item.id === id)!.values;
      return cells.map(cell => display(cell, billing));
    }), notApplicable, notApplicable,
  ];
  const featureRows = (table: PlanTable) => table.rows.filter(item => item.id !== "monthlyFee" && item.id !== "freeTrial");

  const eyebrow = overview("eyebrow");
  const title = overview("title");
  const intro = message("BrandPlans.one.intro");
  const hint = overview(horizontalOverflow ? "horizontalHint" : "verticalHint");
  const caption = overview("caption");
  const compare = overview("compare");

  return (
    <section id="plans-overview" className={`container ${styles.section}`} aria-labelledby="plans-overview-title">
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker} data-cms-path={eyebrow.path}>{eyebrow.value}</span>
          <Heading as="h2" id="plans-overview-title" data-cms-path={title.path}>{title.value}</Heading>
          <p data-cms-path={intro.path}>{intro.value}</p>
        </div>
        <span id="plans-overview-hint" className={styles.hint} data-cms-path={hint.path}>
          {hint.value}<span aria-hidden>{horizontalOverflow ? "↔" : "↕"}</span>
        </span>
      </div>
      <div ref={scrollRef} className={styles.scroll} role="region" tabIndex={0} aria-labelledby="plans-overview-title" aria-describedby="plans-overview-hint">
        <table className={styles.table}>
          <caption className="plan-sr-only" data-cms-path={caption.path}>{caption.value}</caption>
          <colgroup><col className={styles.labelColumn} />{Array.from({length: 8}, (_, i) => <col key={i} />)}</colgroup>
          <thead><tr>
            <th scope="col" data-cms-path={compare.path}>{compare.value}</th>
            {tablet.columns.map(c => column(`tablet-${c.id}`, productName("tablet"), c.name))}
            {ola.columns.map(c => column(`ola-${c.id}`, productName("ola"), c.name))}
            {column("one", overview("columns.one"), one.columns[0].name, styles.one)}
            {column("nest", overview("columns.orb"), productName("nest"))}
            {column("print", overview("columns.print"), productName("print"))}
          </tr></thead>
          <tbody>
            {group("01", overview("groups.devices"))}
            {row("device", overview("rows.device"), [
              ...tablet.columns.map(() => productName("tablet")), ...ola.columns.map(() => message("Plans.palTitle")),
              overview("oneDevices"), productName("nest"), productName("print"),
            ])}
            {row("audience", overview("rows.audience"), [
              ...tablet.columns.map(() => message("BrandPlans.tablet.audience")), ...ola.columns.map(() => message("BrandPlans.ola.audience")),
              one.columns[0].description, message("Plans.nestBlurb"), message("Plans.printBlurb"),
            ])}
            {row("hardware-price", overview("rows.hardwarePrice"), [
              ...tablet.columns.map(() => hardwarePrice("tablet")), ...ola.columns.map(() => hardwarePrice("ola")),
              notApplicable, hardwarePrice("nest"), hardwarePrice("print"),
            ])}
            {row("vip-price", overview("rows.vipPrice"), Array.from({length: 8}, () => blank))}
            {group("02", overview("groups.subscriptions"))}
            {row("monthly", overview("rows.monthly"), subscriptionRow("monthlyFee", "monthly"))}
            {row("yearly", overview("rows.yearly"), subscriptionRow("monthlyFee", "yearly"))}
            {row("trial", message("Plans.freeTrial"), subscriptionRow("freeTrial"))}
            {row("plan", overview("rows.plan"), [
              ...[...tablet.columns, ...ola.columns, ...one.columns].map(c => c.description), notApplicable, notApplicable,
            ])}
            {group("03", overview("groups.tablet"))}
            {featureRows(tablet).map(r => row(`tablet-${r.id}`, r.label, [
              ...r.values.map(cell => display(cell)), notApplicable, notApplicable, display(r.values[2]), notApplicable, notApplicable,
            ]))}
            {group("04", overview("groups.ola"))}
            {featureRows(ola).map(r => row(`ola-${r.id}`, r.label, [
              notApplicable, notApplicable, notApplicable, ...r.values.map(cell => display(cell)), display(r.values[1]), notApplicable, notApplicable,
            ]))}
            {group("05", overview("groups.one"))}
            {featureRows(one).map(r => row(`one-${r.id}`, r.label, [
              notApplicable, notApplicable, notApplicable, notApplicable, notApplicable, display(r.values[0]), notApplicable, notApplicable,
            ]))}
            {group("06", overview("groups.details"))}
            {rule(overview("trialLabel"), message("BrandPlans.trialNotice"))}
            {rule(overview("readingLabel"), overview("readingBody"))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
