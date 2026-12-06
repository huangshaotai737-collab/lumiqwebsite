import 'server-only';
import {pageRenderers} from './page-renderers';

export const previewPages = pageRenderers({
  '/': () => import('@/app/page'),
  '/story': () => import('@/app/story/page'),
  '/contact': () => import('@/app/contact/page'),
});
