import type {ComponentType} from 'react';
import type {VisualPagePath} from '@/lib/generated/platform/visual-editor';

type PageLoader = () => Promise<{default: ComponentType}>;
type ServerReadPages = '/' | '/story' | '/contact';

/** Only the three pages with server reads need a generated hook-based version inside the live iframe. */
export function pageRenderers(serverReads: Record<ServerReadPages, PageLoader>) {
  return {
    ...serverReads,
    '/products': () => import('@/components/ProductsShowcase'),
    '/products/ola': () => import('@/components/preview/OlaPreview'),
    '/products/ola-go': () => import('@/app/products/ola-go/page'),
    '/products/nest': () => import('@/components/NestProductPage'),
    '/products/tablet': () => import('@/app/products/tablet/page'),
    '/products/print': () => import('@/app/products/print/page'),
    '/products/friends': () => import('@/components/CompanionsPage'),
    '/about': () => import('@/app/about/page'),
    '/plans': () => import('@/components/PlansContent'),
    '/prelaunch': () => import('@/app/prelaunch/page'),
    '/members': () => import('@/app/[locale]/members/content'),
    '/faq': () => import('@/app/faq/page'),
    '/legal/privacy': () => import('@/app/legal/privacy/page'),
    '/legal/terms': () => import('@/app/legal/terms/page'),
    '/legal/cookies': () => import('@/app/legal/cookies/page'),
    '/legal/child-safety': () => import('@/app/legal/child-safety/page'),
  } satisfies Record<VisualPagePath, PageLoader>;
}
