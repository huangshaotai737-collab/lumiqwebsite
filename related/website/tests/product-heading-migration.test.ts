import {describe, expect, it} from 'vitest';
import {initialSnapshot} from '@/lib/content/initial-snapshot';
import {parseDisplaySnapshot} from '@/lib/content/parse';
import type {MessageTree} from '@/lib/generated/platform/content';

describe('historical product heading defaults', () => {
  it('updates old headings once while allowing a later draft to choose the original text', () => {
    const current = parseDisplaySnapshot(initialSnapshot);
    for (const locale of ['en','zh-hant','ja'] as const) {
      for (const namespace of ['Pal','Book'] as const) {
        const original = initialSnapshot.messages[locale][namespace] as MessageTree;
        const edited = current.messages[locale][namespace] as MessageTree;
        expect(edited.titleEm).not.toBe(original.titleEm);
        edited.titleEm = original.titleEm;
        expect((parseDisplaySnapshot(current).messages[locale][namespace] as MessageTree).titleEm).toBe(original.titleEm);
      }
    }
  });
});
