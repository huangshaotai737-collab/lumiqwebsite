import {notFound} from 'next/navigation';
import VisualCanvas from '@/components/content/visual/VisualCanvas';
import type {Locale} from '@/lib/generated/platform/core';
import {isVisualPage, previewOrigin, visualChannel} from '@/lib/generated/platform/visual-editor';

export const dynamic = 'force-dynamic';
export const metadata = {robots: {index: false, follow: false}};

// The shell contains no draft. Only the authenticated editor in the configured
// parent origin supplies content, using the same channel as subsequent edits.
export default async function EditorCanvasPage({params, searchParams}: {
  params: Promise<{locale: Locale}>;
  searchParams: Promise<{channel?: string; page?: string}>;
}) {
  const [{locale}, {channel, page}] = await Promise.all([params, searchParams]);
  const adminOrigin = previewOrigin(process.env.ADMIN_ORIGIN);
  if (!adminOrigin || typeof channel !== 'string' || !visualChannel.test(channel) || !isVisualPage(page)) notFound();
  return <VisualCanvas locale={locale} page={page} channel={channel} adminOrigin={adminOrigin}/>;
}
