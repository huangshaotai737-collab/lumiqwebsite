'use client';
import {lazy, Suspense, type ComponentType} from 'react';
import {pageRenderers} from '@/lib/content/page-renderers';
import type {VisualPagePath} from '@/lib/generated/platform/visual-editor';

const loaders = pageRenderers({
  '/': () => import('./generated/Home'),
  '/story': () => import('./generated/Story'),
  '/contact': () => import('./generated/Contact'),
});
const pages = new Map(Object.entries(loaders).map(([path, load]) => [path, lazy<ComponentType>(load)]));

export default function VisualPage({page}: {page: VisualPagePath}) {
  const Page = pages.get(page)!;
  return <Suspense fallback={null}><Page/></Suspense>;
}
