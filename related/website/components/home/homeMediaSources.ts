import loadingImages from "@/lib/home-loading-image-manifest.json";

export const loadingLogo = "/assets/brand/review-20261205/lumiq-logo.svg";
export const flowVideoSource = "/assets/site-backgrounds-20261108/pearl-flow-scroll.mp4";
export const flowPoster = "/assets/site-backgrounds-20261108/pearl-flow-poster.webp";
export const legacyBackgroundVideo = "/assets/background-variants-20260911/version-5-tail-wave-20260914.mp4";
const images: Record<string, string> = loadingImages;
export const homeImageSources = Object.keys(images);

/** Never append parameters to a signed CMS URL. Local CMS media goes through
 * the same-origin optimizer; bundled artwork uses committed 480px files. */
export function homeLowSource(source: string) {
  if (source === '/assets/content/empty-image.svg' || source.startsWith('/api/content/preview-media/')) return source;
  if (source.startsWith('/assets/home-reference-20261207/')) return source;
  // These small collection thumbnails are already shipped at their display size.
  if (source.startsWith('/assets/home-collection-20261207/') || source === '/assets/companions-20261205/six-friends.webp') return source;
  return images[source] ?? (source.startsWith("/")
    ? `/_next/image?url=${encodeURIComponent(source)}&w=480&q=75` : source);
}

/** Keep replacements and cleared media slots from existing CMS drafts intact. */
export function brandArtwork(cms: {url: (path: string) => string}, original: string, artwork: string) {
  const selected = cms.url(original);
  return selected === original ? `/assets/home-reference-20261207/${artwork}.webp` : selected;
}

export function resolveFlowVideo(source: string) {
  return source === legacyBackgroundVideo ? flowVideoSource : source;
}
