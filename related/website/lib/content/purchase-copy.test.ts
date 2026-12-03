import {describe, expect, it} from 'vitest';
import {currentSnapshot} from './current-snapshot';
import {withBrandContent} from '../../../../contracts/brand-content';
import {withPurchaseContent} from '../../../../contracts/purchase-copy';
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
  it('preserves unrelated custom copy', () => {
    const source = withBrandContent(structuredClone(currentSnapshot));
    (source.messages.en.BrandFaq as MessageTree).a5 = 'Custom privacy details';
    expect((withPurchaseContent(source).messages.en.BrandFaq as MessageTree).a5).toBe('Custom privacy details');
  });
});
