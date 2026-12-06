"use client";

import Heading from "@/components/Heading";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useRef, useState, type KeyboardEvent } from "react";
import Image from "@/components/content/ContentImage";
import RevealObserver from "@/components/RevealObserver";
import AddToCartButton from "@/components/cart/AddToCartButton";
import { useContentAdapter } from "@/components/content/useContentAdapter";
import { comparisonTables, planValueForPeriod, planValueText, type Billing, type PlanCell, type PlanField, type PlanTable as TableData } from "@/lib/plan-comparison";
import PlansOverview from "@/components/PlansOverview";

type ProductTab = "one" | "tablet" | "ola";
type Labels = Record<string, string>;
const PRODUCT_TABS: ProductTab[] = ["one", "tablet", "ola"];

function cell(source: PlanCell, billing: Billing, labels: Labels) {
  const {value, path, fee} = planValueForPeriod(source, billing);
  if (typeof value === "boolean") {
    return (
      <span data-cms-path={path} className={value ? "plan-included" : "plan-unavailable"}>
        <span aria-hidden="true">{value ? "✓" : "—"}</span>
        <span className="plan-sr-only">{value ? labels.included : labels.notIncluded}</span>
      </span>
    );
  }
  if (fee) {
    return (
      <span className="fee-cell">
        <span className="hw-price-label">{labels.suggestedPrice}</span>
        <span className="plan-fee-amount"><strong data-cms-path={path} className="serif">${value}</strong> {billing === "yearly" ? labels.perYear : labels.perMonth}</span>
        {billing === "monthly" && <em>{labels.billedMonthly}</em>}
      </span>
    );
  }
  if (/^\$\d+(?:\.\d{1,2})?$/.test(value)) return <span><span className="hw-price-label">{labels.suggestedPrice}</span><span data-cms-path={path}>{value}</span></span>;
  return <span data-cms-path={path}>{planValueText(value, labels)}</span>;
}

function BillingToggle({ billing, setBilling, labels }: { billing: Billing; setBilling: (value: Billing) => void; labels: Labels }) {
  return (
    <div className="billing-toggle" role="group" aria-label={labels.billing}>
      <button type="button" className={billing === "yearly" ? "on" : ""} aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")}>
        {labels.yearly} <span className="billing-save">{labels.save}</span>
      </button>
      <button type="button" className={billing === "monthly" ? "on" : ""} aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
        {labels.monthly}
      </button>
    </div>
  );
}

function PlanTable({ id, columns, rows, billing, labels, choose, caption, featured = "Pro" }: TableData & { id: string; billing: Billing; labels: Labels; choose: PlanField; caption: string; featured?: string }) {
  const priceRow = rows.find(row => row.id === "monthlyFee");
  const featureRows = rows.filter(row => row.id !== "monthlyFee");
  return (
    <>
      <div className="pal-table-wrap">
        <table className="pal-table">
          <caption className="plan-sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{labels.subscription}</th>
              {columns.map(column => (
                <th scope="col" key={column.id} className={column.id === featured ? "is-featured" : ""}>
                  {column.id === featured && <span className="pop-tag">{labels.popular}</span>}
                  <span data-cms-path={column.name.path}>{column.name.value}</span>
                  <span className="plan-tier-description" data-cms-path={column.description.path}>{column.description.value}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id}>
                <th scope="row" data-cms-path={row.label.path}>{row.label.value}</th>
                {row.values.map((value, index) => (
                  <td key={columns[index].id} className={columns[index].id === featured ? "is-featured" : ""}>{cell(value, billing, labels)}</td>
                ))}
              </tr>
            ))}
            <tr className="cta-row">
              <th scope="row" data-cms-path={choose.path}><span className="plan-sr-only">{choose.value}</span></th>
              {columns.map(column => (
                <td key={column.id} className={column.id === featured ? "is-featured" : ""}>
                  {!column.free && <button type="button" data-cms-path={choose.path} className={`btn plan-choose${column.id === featured ? " is-dark" : ""}`}>{choose.value}</button>}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="pal-cards">
        {columns.map((column, index) => (
          <article key={column.id} className={`tier-card${column.id === featured ? " featured" : ""}`} aria-labelledby={`${id}-${column.id}-title`}>
            <Heading as="h3" id={`${id}-${column.id}-title`} className="kicker plan-tier-title" data-cms-path={column.name.path}>{column.name.value}</Heading>
            <p className="plan-tier-description" data-cms-path={column.description.path}>{column.description.value}</p>
            {priceRow && <div className="plan-card-price serif">{cell(priceRow.values[index], billing, labels)}</div>}
            <ul className="plan-list">
              {featureRows.map(row => <li key={row.id}><span data-cms-path={row.label.path}>{row.label.value}</span><span>{cell(row.values[index], billing, labels)}</span></li>)}
            </ul>
            {!column.free && <button type="button" data-cms-path={choose.path} className="btn plan-choose is-dark">{choose.value}</button>}
          </article>
        ))}
      </div>
    </>
  );
}

export default function PlansContent() {
  const cms = useContentAdapter();
  const {locale} = cms;
  const t = useTranslations("Plans");
  const brand = useTranslations("BrandPlans");
  const all = useTranslations();
  const [billing, setBilling] = useState<Billing>("yearly");
  const [activeTab, setActiveTab] = useState<ProductTab>("one");
  const tabRefs = useRef<Partial<Record<ProductTab, HTMLButtonElement | null>>>({});
  const message = (key: string) => ({value: all(key), path: `messages.${locale}.${key}`});
  const tables = comparisonTables(cms.snapshot.plans, message);
  const choose = message("Plans.choose");
  const labels: Labels = {
    ...Object.fromEntries(["billing", "yearly", "monthly", "save", "perMonth", "billedYearly", "billedMonthly", "subscription", "popular", "unlimited"].map(key => [key, t(key)])),
    days: t("days", { count: "__COUNT__" }),
    suggestedPrice: brand("hardware.msrp"),
    perYear: brand("perYear"),
    minutesPerMonth: brand("ola.minutesPerMonth", { count: "__COUNT__" }),
    included: brand("included"),
    notIncluded: brand("notIncluded"),
  };
  const hardware = (["tablet", "ola", "print", "nest"] as const).map((id, index) => {
    const product = cms.snapshot.products[id];
    return { id, name: product.name, price: product.price.kind === "usd" ? String(product.price.amount) : null, img: cms.url(product.image), href: product.href, imageFit: ["cover", "contain-ola", "contain-print", "cover"][index], blurbKey: ["tabletBlurb", "palBlurb", "printBlurb", "nestBlurb"][index] };
  });
  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, tab: ProductTab) {
    const index = PRODUCT_TABS.indexOf(tab);
    const next = event.key === "ArrowRight" ? PRODUCT_TABS[(index + 1) % PRODUCT_TABS.length] : event.key === "ArrowLeft" ? PRODUCT_TABS[(index - 1 + PRODUCT_TABS.length) % PRODUCT_TABS.length] : event.key === "Home" ? PRODUCT_TABS[0] : event.key === "End" ? PRODUCT_TABS[PRODUCT_TABS.length - 1] : null;
    if (!next) return;
    event.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  }
  const panels = [
    { id: "one" as const, kicker: brand("one.kicker"), title: brand("one.title"), audience: brand("one.intro"), ...tables.one, featured: "one" },
    { id: "tablet" as const, kicker: t("tabletKicker"), title: t("tabletTitle"), audience: brand("tablet.audience"), ...tables.tablet, featured: "Pro" },
    { id: "ola" as const, kicker: t("palKicker"), title: t("palTitle"), audience: brand("ola.audience"), ...tables.ola, featured: "Pro" },
  ];

  return (
    <main className="editorial-page plans-page brand-plans-page">
      <RevealObserver />
      <section className="container plans-intro">
        <span className="kicker">{t("eyebrow")}</span>
        <Heading as="h1" data-cms-path={`messages.${cms.locale}.Plans.title`} className="lq-h1 serif">{t("title")}</Heading>
        <p className="lq-body">{t("intro")}</p>
      </section>
      <section className="container reveal plans-hardware" aria-label={t("title")}>
        <div className="hw-grid">
          {hardware.map(item => (
            <article key={item.id} className="hw-card" data-product={item.id}>
              <div className={`hw-img${item.imageFit !== "cover" ? ` hw-img-${item.imageFit}` : ""}`}><Image src={item.img} alt={item.name} width={900} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" /></div>
              <Heading as="h2" className="serif hw-name" data-cms-path={`products.${item.id}.name`}>{item.name}</Heading>
              <p className="hw-copy">{t(item.blurbKey)}</p>
              <div className={`hw-price serif${item.price === null ? " hw-price-pending" : ""}`} data-cms-path={`products.${item.id}.price.kind`}>
                {item.price === null ? t("pricePending") : <><span className="hw-price-label" data-cms-path={`messages.${locale}.BrandPlans.hardware.msrp`}>{brand("hardware.msrp")}</span><span className="hw-currency">USD</span> {item.price}</>}
              </div>
              <div className="hw-actions"><AddToCartButton productId={item.id} className="btn btn-navy hw-reserve"/><Link href={item.href} className="hw-more">{t("learn")}</Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="container plans-comparison">
        <div className="plans-product-tabs" role="tablist" aria-label={brand("productTabs")}>
          {PRODUCT_TABS.map(tab => <button key={tab} ref={node => { tabRefs.current[tab] = node; }} id={`plans-tab-${tab}`} type="button" role="tab" aria-controls={`plans-panel-${tab}`} aria-selected={activeTab === tab} tabIndex={activeTab === tab ? 0 : -1} className={activeTab === tab ? "on" : ""} onClick={() => setActiveTab(tab)} onKeyDown={event => handleTabKey(event, tab)}>{brand(`tabs.${tab}`)}</button>)}
        </div>
        <div className="plans-billing"><BillingToggle billing={billing} setBilling={setBilling} labels={labels} /></div>
        {panels.map(panel => (
          <div key={panel.id} id={`plans-panel-${panel.id}`} role="tabpanel" aria-labelledby={`plans-tab-${panel.id}`} hidden={activeTab !== panel.id} tabIndex={0} className="plans-product-panel">
            <div className="plans-panel-heading"><span className="kicker">{panel.kicker}</span><Heading as="h2" className="lq-h2 serif">{panel.title}</Heading><p>{panel.audience}</p></div>
            <PlanTable id={panel.id} columns={panel.columns} rows={panel.rows} billing={billing} labels={labels} choose={choose} caption={`${panel.title} — ${billing === "yearly" ? labels.billedYearly : labels.billedMonthly}`} featured={panel.featured} />
          </div>
        ))}
        <p className="plans-trial-notice">{brand("trialNotice")}</p>
      </section>
      <PlansOverview tables={tables} labels={labels} />
    </main>
  );
}
