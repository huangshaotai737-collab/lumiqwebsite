import {describe, expect, it} from 'vitest';
import {currentSnapshot} from './current-snapshot';
import {withBrandContent} from '../../../../contracts/brand-content';
import {withPurchaseContent} from '../../../../contracts/purchase-copy';
import {displayContent} from '../../../../contracts/display-content';
import {initialSnapshot} from './initial-snapshot';
import type {MessageTree} from '../../../../contracts/content';

describe('public purchase copy', () => {
  it('replaces retired public copy across locales without rewriting stored releases', () => {
    const source = withBrandContent(structuredClone(currentSnapshot));
    const before = structuredClone(source);
    const display = withPurchaseContent(source);
    for (const locale of ['en', 'zh-hant', 'ja'] as const) {
      const faq = display.messages[locale].BrandFaq as MessageTree;
      const privacy = (display.messages[locale].Legal as MessageTree).privacy as MessageTree;
      const plans = display.messages[locale].BrandPlans as MessageTree;
      for (const text of [faq.a5, faq.a6, faq.a7, faq.q17, privacy.waitlistHeading, privacy.waitlistBody, plans.previewNotice]) {
        expect(text).not.toMatch(/waitlist|候補名單|ウェイトリスト/i);
      }
    }
    expect(source).toEqual(before);
    expect(withPurchaseContent(display)).toEqual(display);
  });
  it('uses the same effective subscription and privacy titles in all display contexts', () => {
    const expected = {en: ['Subscribe to product updates','Product update emails'], 'zh-hant': ['訂閱產品消息','產品消息訂閱'], ja: ['製品ニュースを購読','製品ニュースの購読']};
    const display = displayContent(initialSnapshot);
    for (const locale of ['en','zh-hant','ja'] as const) {
      expect((display.messages[locale].Prelaunch as MessageTree).title).toBe(expected[locale][0]);
      const privacy=(display.messages[locale].Legal as MessageTree).privacy as MessageTree;
      expect(privacy.waitlistHeading).toBe(expected[locale][1]);
    }
    expect(displayContent(display)).toEqual(display);
    expect((initialSnapshot.messages.en.Prelaunch as MessageTree).title).toBe('Coming soon.');
  });
  it('preserves custom copy which mentions the previous terminology or quotes a retired sentence', () => {
    const source = structuredClone(initialSnapshot);
    const text = {en:'Waitlist for our next workshop', 'zh-hant':'工作坊候補名單', ja:'イベントのウェイトリスト'};
    for (const locale of ['en','zh-hant','ja'] as const) {
      (source.messages[locale].Prelaunch as MessageTree).title = text[locale];
      ((source.messages[locale].Legal as MessageTree).privacy as MessageTree).waitlistHeading = text[locale];
    }
    const messages = displayContent(source).messages;
    for (const locale of ['en','zh-hant','ja'] as const) {
      expect((messages[locale].Prelaunch as MessageTree).title).toBe(text[locale]);
      expect(((messages[locale].Legal as MessageTree).privacy as MessageTree).waitlistHeading).toBe(text[locale]);
    }
    const faq = (source.messages.en.BrandFaq = {...withBrandContent(source).messages.en.BrandFaq as MessageTree});
    faq.a6 = 'Joining the waitlist does not start a paid plan. Ask our team about workshops.';
    expect((displayContent(source).messages.en.BrandFaq as MessageTree).a6).toBe(faq.a6);
  });
  it('upgrades only the untouched lines of historical Ola and Print headings', () => {
    const source = structuredClone(initialSnapshot);
    (source.messages.en.Pal as MessageTree).titleEm = 'Custom companion line';
    (source.messages.en.Book as MessageTree).titleBefore = 'A personalized cover,';
    const display = displayContent(source);
    expect(display.messages.en.Pal).toMatchObject({titleBefore:'Holographic AI', titleEm:'Custom companion line'});
    expect(display.messages.en.Book).toMatchObject({titleBefore:'A personalized cover,', titleEm:'the story’s star.'});
    expect(source.messages.en.Pal).toMatchObject({titleBefore:'Holographic'});
  });
  it('preserves unrelated custom copy', () => {
    const source = withBrandContent(structuredClone(currentSnapshot));
    (source.messages.en.BrandFaq as MessageTree).a5 = 'Custom privacy details';
    expect((withPurchaseContent(source).messages.en.BrandFaq as MessageTree).a5).toBe('Custom privacy details');
  });
  it('uses the collection tagline on the Ola page and retains later editor choices', () => {
    const display = displayContent(structuredClone(initialSnapshot));
    const heading = display.messages['zh-hant'].Pal as MessageTree;
    expect(heading).toMatchObject({titleBefore: '讓陪伴，', titleEm: '有了真實的模樣'});
    heading.titleBefore = '全息 AI';
    heading.titleEm = '陪伴裝置。';
    expect(displayContent(display).messages['zh-hant'].Pal).toMatchObject(heading);
    heading.titleEm = '';
    expect(displayContent(display).messages['zh-hant'].Pal).toMatchObject(heading);
  });
});
