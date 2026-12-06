import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it, vi} from 'vitest';
import HomeMotion from '@/components/home/HomeMotion';
import SiteContentProvider from '@/components/content/SiteContentProvider';
import {initialSnapshot} from '@/lib/content/initial-snapshot';
import {parseDisplaySnapshot} from '@/lib/content/parse';

vi.stubGlobal('React', React);
vi.mock('next-intl', () => ({useLocale: () => 'en'}));
vi.mock('@/components/home/HomeLoading', () => ({default: () => <div role="progressbar"/>}));
vi.mock('@/components/home/HomePageWarmup', () => ({default: () => null}));
const snapshot = parseDisplaySnapshot(initialSnapshot);

describe('homepage content during media loading', () => {
  it.each([
    {preview: false, visual: false, state: 'loading'},
    {preview: true, visual: false, state: 'loading'},
    {preview: true, visual: true, state: 'open'},
  ])('renders $state when preview=$preview, visual=$visual', ({preview, visual, state}) => {
    const markup = renderToStaticMarkup(<SiteContentProvider snapshot={snapshot} preview={preview} visual={visual}>
      <HomeMotion><h1>Home</h1></HomeMotion>
    </SiteContentProvider>);
    expect(markup).toContain('data-home-state="' + state + '"');
    expect(markup.includes('role="progressbar"')).toBe(!visual);
    expect(markup.includes('visibility:hidden')).toBe(!visual);
  });
});
