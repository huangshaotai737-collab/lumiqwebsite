import React, {type ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {NextIntlClientProvider} from 'next-intl';
import {describe, expect, it, vi} from 'vitest';
import PlansContent from '@/components/PlansContent';
import SiteContentProvider from '@/components/content/SiteContentProvider';
import type {Locale} from '@/i18n/routing';
import {currentSnapshot} from '@/lib/content/current-snapshot';
import {activeContentFields} from '@/lib/content/inventory';
import {parseDisplaySnapshot} from '@/lib/content/parse';
import type {ContentSnapshot, MessageTree} from '@/lib/generated/platform/content';

vi.stubGlobal('React', React);
vi.mock('@/components/content/ContentImage', () => ({default: () => null}));
vi.mock('@/components/cart/AddToCartButton', () => ({default: () => null}));
vi.mock('@/i18n/navigation', () => ({Link: ({children, href}: {children: ReactNode; href: string}) => <a href={href}>{children}</a>}));

function renderPlans(input: ContentSnapshot, locale: Locale) {
  const snapshot = parseDisplaySnapshot(input);
  const page = renderToStaticMarkup(
    <NextIntlClientProvider locale={locale} messages={snapshot.messages[locale]} timeZone="UTC">
      <SiteContentProvider snapshot={snapshot}><PlansContent /></SiteContentProvider>
    </NextIntlClientProvider>,
  );
  const overview = page.match(/<section id="plans-overview"[\s\S]*?<\/section>/)![0];
  return {page, overview};
}

function cells(table: string, feature: string) {
  const row = table.match(new RegExp(`<tr data-feature="${feature}">(.*?)</tr>`))![1];
  return Array.from(row.matchAll(/<td[^>]* data-cms-path="([^"]*)">(.*?)<\/td>/g), ([, path, value]) => ({path, value}));
}

describe('editable plans comparison', () => {
  it.each([
    ['en', 'All your options, together', 'Device suggested price'],
    ['zh-hant', '裝置與訂閱方案總表', '裝置建議售價'],
    ['ja', 'デバイスとプランをまとめて比較', 'デバイス希望小売価格'],
  ] as const)('%s maps the full table in a pre-overview draft to active fields', (locale, title, priceLabel) => {
    const legacy = structuredClone(currentSnapshot);
    for (const language of ['en', 'zh-hant', 'ja'] as const) delete legacy.messages[language].BrandPlansOverview;
    legacy.products.nest.price = {kind: 'pending'};
    legacy.products.print.price = {kind: 'usd', amount: 70.5};
    const {overview} = renderPlans(legacy, locale);
    const prefix = `messages.${locale}.BrandPlansOverview`;
    expect(overview).toContain(`data-cms-path="${prefix}.title">${title}</h2>`);
    expect(overview).toContain(`data-cms-path="${prefix}.rows.hardwarePrice">${priceLabel}</th>`);
    expect(overview).toContain(`data-cms-path="${prefix}.verticalHint"`);
    expect(cells(overview, 'hardware-price').slice(-3)).toEqual([
      {path: '', value: '—'}, {path: 'products.nest.price.kind', value: 'USD 289'},
      {path: 'products.print.price.kind', value: 'USD 70.5'},
    ]);
    expect(cells(overview, 'vip-price')).toEqual(Array(8).fill({path: '', value: ''}));
    expect(legacy.products.nest.price).toEqual({kind: 'pending'});
    expect(legacy.messages[locale].BrandPlansOverview).toBeUndefined();

    const editable = new Set(activeContentFields.filter(f => f.editable && f.pages.includes('/plans')).map(f => f.path));
    for (const [, attributes] of overview.matchAll(/<(?:th|td|small|strong|caption|h2|p)\b([^>]*)>/g)) {
      expect(attributes).toContain('data-cms-path=');
    }
    const paths = new Set(Array.from(overview.matchAll(/data-cms-path="([^"]+)"/g), match => match[1]).flatMap(paths => paths.split(' ')));
    for (const path of paths) {
      expect(editable.has(path), path).toBe(true);
      if (path.startsWith('messages.')) expect(path).toMatch(new RegExp(`^messages\\.${locale}\\.`));
    }
  });

  it('renders saved edits through the real page, filtered Ola tiers and repeated LumiqOne benefits', () => {
    const saved = structuredClone(currentSnapshot);
    (saved.messages.en.BrandPlansOverview as MessageTree).title = 'Compare the family plans';
    (saved.messages.en.Plans as MessageTree).dayLimit = 'Monthly conversation time';
    saved.products.nest.price = {kind: 'usd', amount: 291.25};
    saved.plans[1].tiers[2] = 'Companion Plus';
    saved.plans[1].rows[0].values[2] = '$0.29 yr / $0.39 mo';
    saved.plans[1].rows[7].values[2] = '731 min / month';
    const brand = saved.messages.en.BrandPlans as MessageTree;
    ((brand.prices as MessageTree).one as MessageTree).monthly = '46.99';
    ((brand.prices as MessageTree).one as MessageTree).yearly = '415.99';
    const {page, overview} = renderPlans(saved, 'en');

    expect(overview).toContain('data-cms-path="messages.en.BrandPlansOverview.title">Compare the family plans</h2>');
    expect(overview).toContain('data-cms-path="plans.1.tiers.2">Companion Plus</strong>');
    expect(overview).toContain('data-cms-path="messages.en.Plans.dayLimit">Monthly conversation time</th>');
    expect(cells(overview, 'hardware-price')[6]).toEqual({path: 'products.nest.price.kind', value: 'USD 291.25'});
    expect(page.split('id="plans-overview"')[0]).toMatch(/data-product="nest"[\s\S]*?data-cms-path="products.nest.price.kind"[\s\S]*?291\.25/);
    expect(cells(overview, 'monthly').slice(4, 6)).toEqual([
      {path: 'plans.1.rows.0.values.2', value: 'USD 0.39'}, {path: 'messages.en.BrandPlans.prices.one.monthly', value: 'USD 46.99'},
    ]);
    expect(cells(overview, 'yearly').slice(4, 6)).toEqual([
      {path: 'plans.1.rows.0.values.2', value: 'USD 3.48'}, {path: 'messages.en.BrandPlans.prices.one.yearly', value: 'USD 415.99'},
    ]);
    expect(cells(overview, 'ola-dayLimit').slice(4, 6)).toEqual(Array(2).fill({path: 'plans.1.rows.7.values.2', value: '731 minutes / month'}));
  });

  it('preserves an explicitly pending current price and a custom text fee', () => {
    const saved = structuredClone(currentSnapshot);
    saved.products.nest.price = {kind: 'pending'};
    saved.plans[0].rows[0].values[1] = 'Contact us for pricing';
    const {overview} = renderPlans(saved, 'en');
    expect(cells(overview, 'hardware-price')[6]).toEqual({path: 'products.nest.price.kind', value: (saved.messages.en.Plans as MessageTree).pricePending});
    for (const period of ['monthly', 'yearly']) {
      expect(cells(overview, period)[1]).toEqual({path: 'plans.0.rows.0.values.1', value: 'Contact us for pricing'});
    }
    delete saved.messages.en.BrandPlansOverview;
    delete saved.messages['zh-hant'].BrandPlansOverview;
    expect(cells(renderPlans(saved, 'en').overview, 'hardware-price')[6]).toEqual(cells(overview, 'hardware-price')[6]);
  });

  it.each([
    ['en', 'Join the waitlist', 'Buy now', 'Choose a workshop waitlist'],
    ['zh-hant', '加入候補名單', '立即購買', '登記本場工作坊候補名單'],
    ['ja', 'ウェイトリストに登録', '今すぐ購入', '講座のウェイトリストを見る'],
  ] as const)('%s binds all desktop and mobile purchase buttons to Plans.choose and preserves custom offers', (locale, legacy, current, custom) => {
    for (const [stored, shown] of [[legacy, current], [custom, custom]]) {
      const saved = structuredClone(currentSnapshot);
      (saved.messages[locale].Plans as MessageTree).choose = stored;
      const {page} = renderPlans(saved, locale);
      const buttons = Array.from(page.matchAll(/<button\b([^>]*\bplan-choose\b[^>]*)>(.*?)<\/button>/g), ([, attributes, text]) => ({
        path: attributes.match(/data-cms-path="([^"]*)"/)?.[1], text,
      }));
      expect(buttons).toEqual(Array(8).fill({path: `messages.${locale}.Plans.choose`, text: shown}));
      expect((saved.messages[locale].Plans as MessageTree).choose).toBe(stored);
    }
  });
});
