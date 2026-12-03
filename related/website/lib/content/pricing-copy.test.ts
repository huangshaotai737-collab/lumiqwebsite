import {describe, expect, it} from 'vitest';
import {currentSnapshot} from './current-snapshot';
import {withBrandContent} from '../../../../contracts/brand-content';
import type {MessageTree} from '../../../../contracts/content';

describe('published pricing copy', () => {
  it('updates legacy prices without mutating the stored snapshot', () => {
    const saved = structuredClone(withBrandContent(currentSnapshot));
    (saved.messages['zh-hant'].BrandFaq as Record<string, string>).a8 = 'LumiqTablet：建議售價 USD599，VIP USD359 起。LumiqOla：建議售價 USD899，VIP USD539 起。';
    (saved.messages['zh-hant'].BrandPlans as MessageTree).annualTotal = '每年實付 {amount}';
    const before = structuredClone(saved);
    const display = withBrandContent(saved);
    expect((display.messages['zh-hant'].BrandFaq as Record<string, string>).a8).toBe('LumiqTablet：建議售價 USD599。LumiqOla：建議售價 USD899。');
    expect((display.messages['zh-hant'].BrandPlans as MessageTree).annualTotal).toBe('建議年費 {amount}');
    expect(saved).toEqual(before);
  });
  it('preserves explicitly edited pricing copy', () => {
    const saved = structuredClone(withBrandContent(currentSnapshot));
    (saved.messages.en.BrandFaq as Record<string, string>).a8 = 'Custom suggested pricing';
    (saved.messages.en.BrandPlans as MessageTree).annualTotal = 'Custom annual price {amount}';
    const display = withBrandContent(saved);
    expect((display.messages.en.BrandFaq as Record<string, string>).a8).toBe('Custom suggested pricing');
    expect((display.messages.en.BrandPlans as MessageTree).annualTotal).toBe('Custom annual price {amount}');
  });
});
