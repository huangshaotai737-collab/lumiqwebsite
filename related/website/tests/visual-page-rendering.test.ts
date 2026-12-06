import React, {createElement, type ComponentType, type ReactNode} from 'react';
import {renderToReadableStream} from 'react-dom/server';
import {createTranslator} from 'next-intl';
import {describe, expect, it, vi} from 'vitest';
import {initialSnapshot} from '@/lib/content/initial-snapshot';
import {displayContent} from '@/lib/generated/platform/display-content';
import {createContentAdapter} from '@/lib/content/adapter';
import {activeContentFields, fieldManifest} from '@/lib/content/inventory';
import {canvasSelectionPaths, visualPages, type VisualPagePath} from '@/lib/generated/platform/visual-editor';
import {pageRenderers} from '@/lib/content/page-renderers';
import {previewPages} from '@/lib/content/preview-pages';
import type {Locale} from '@/lib/generated/platform/core';
import type {MessageTree} from '@/lib/generated/platform/content';

vi.stubGlobal('React', React);
vi.mock('server-only', () => ({}));
vi.mock('@/lib/metadata', () => ({localizedMetadata: () => async () => ({})}));
vi.mock('@/components/content/SiteContentBoundary', () => ({
  default: ({children}: {children: ReactNode}) => children,
  withSiteContent: (Page: ComponentType) => Page,
}));
let locale: Locale = 'en';
let snapshot = displayContent(initialSnapshot);
const translate = (namespace?: string) => createTranslator({locale, messages: snapshot.messages[locale], namespace});
vi.mock('next-intl', async original => ({
  ...await original<typeof import('next-intl')>(), useTranslations: (namespace?: string) => translate(namespace), useLocale: () => locale,
}));
vi.mock('next-intl/server', () => ({getTranslations: async (namespace: string) => translate(namespace), getLocale: async () => locale}));
vi.mock('@/lib/content/server-adapter', () => ({readContentAdapter: async () => createContentAdapter(snapshot, locale)}));
vi.mock('@/components/content/useContentAdapter', () => ({useContentAdapter: () => createContentAdapter(snapshot, locale)}));
vi.mock('@/i18n/navigation', () => ({Link: ({children, href}: {children: ReactNode; href: string}) => createElement('a', {href}, children)}));
vi.mock('@/components/cart/CartProvider', () => ({useCart: () => ({ready: true})}));
vi.mock('next/dynamic', () => ({default: () => () => null}));
// The page heading does not depend on WebGL, scroll animation, or home media preloading.
vi.mock('@/components/home/HomeMotion', () => ({default: ({children}: {children: ReactNode}) => children}));
vi.mock('@/components/home/HomeBackgrounds', () => ({default: () => null}));
vi.mock('@/components/home/HomeGlassProducts', () => ({default: () => null}));
vi.mock('@/components/home/HomeFilms', () => ({default: () => null}));
vi.mock('@/components/home/HomeExperiences', () => ({default: () => null}));
vi.mock('@/components/home/HomeFamily', () => ({default: () => null}));
vi.mock('@/components/home/HomeWaitlist', () => ({default: () => null}));
vi.mock('@/components/home/HomeImage', () => ({default: () => null}));

const inlinePages = pageRenderers({
  '/': () => import('@/components/content/visual/generated/Home'),
  '/story': () => import('@/components/content/visual/generated/Story'),
  '/contact': () => import('@/components/content/visual/generated/Contact'),
});
const fields = activeContentFields.filter(field => field.editable);
async function heading(page: VisualPagePath, source: 'public' | 'inline' | 'saved') {
  const entry = `../app/[locale]${page === '/' ? '' : page}/page.tsx`;
  const {default: Page} = source === 'public'
    ? await import(/* @vite-ignore */ entry) : await (source === 'inline' ? inlinePages : previewPages)[page]();
  const stream = await renderToReadableStream(createElement(Page));
  await stream.allReady;
  const markup = await new Response(stream).text();
  const match = /<h1\b([^>]*)>([\s\S]*?)<\/h1>/.exec(markup);
  expect(match, `${page} ${locale} H1`).not.toBeNull();
  const paths = /data-cms-path="([^"]+)"/.exec(match![1])?.[1].split(/\s+/) ?? [];
  return {paths, text: match![2].replace(/<[^>]*>/g, '')};
}

describe('all visual pages bind their actual current headings', () => {
  it('registers each page exactly once in the staff page menu and both renderers', () => {
    expect(visualPages).toHaveLength(19);
    expect(fieldManifest.pages.filter(page => page.startsWith('/'))).toEqual([...visualPages]);
    expect(Object.keys(previewPages).sort()).toEqual([...visualPages].sort());
    expect(Object.keys(inlinePages).sort()).toEqual([...visualPages].sort());
  });
  for (const page of visualPages) it(`${page} renders the same selectable, editable title in each language`, async () => {
    for (const language of ['en','zh-hant','ja'] as const) {
      locale = language;
      snapshot = displayContent(structuredClone(initialSnapshot));
      const initial = await heading(page, 'public');
      expect(await heading(page, 'inline')).toEqual(initial);
      expect(await heading(page, 'saved')).toEqual(initial);
      expect(initial.paths.length).toBeGreaterThan(0);
      expect(canvasSelectionPaths(fields,snapshot,locale,page,initial.paths)).toEqual(initial.paths);
      const [path] = initial.paths;
      expect(path.startsWith(`messages.${locale}.`)).toBe(true);
      const keys = path.split('.').slice(2);
      const key = keys.pop()!;
      const owner = keys.reduce((tree, part) => tree[part] as MessageTree, snapshot.messages[locale]);
      owner[key] = `Edited ${language} heading`;
      const updated = await heading(page, 'public');
      expect(updated.text).toContain(owner[key]);
      expect(await heading(page, 'inline')).toEqual(updated);
      expect(await heading(page, 'saved')).toEqual(updated);
    }
  });
});
