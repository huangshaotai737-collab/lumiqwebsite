import {canvasCandidates, type CanvasField} from '@/lib/generated/platform/visual-editor';

const textContainer = 'h1,h2,h3,h4,h5,h6,p,button,a,label,li,dt,dd,td,th,figcaption';
const inlineText = 'span,em,strong,b,i,small,br,sub,sup';

export function findCanvasSelection(target: Element, fields: readonly CanvasField[], snapshot: unknown, locale: string, page: string) {
  if (target.closest('[data-visual-ui]')) return null;
  const marked = target.closest('[data-cms-path]');
  if (marked) {
    const paths = canvasCandidates(fields, snapshot, locale, page, {marker: marked.getAttribute('data-cms-path')!});
    return paths.length ? {element: target.matches('img,video') ? target : marked, paths} : null;
  }
  if (target instanceof HTMLImageElement) {
    const paths = canvasCandidates(fields, snapshot, locale, page, {src: target.currentSrc || target.src});
    return paths.length ? {element: target, paths} : null;
  }
  // Inline styling can split a label. Never walk into a layout container and select a neighbour's text.
  for (let element: Element | null = target; element; element = element.parentElement) {
    const textNodes = Array.from(element.childNodes).filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent || '');
    if (element.matches(textContainer) || (textNodes.some(text => text.trim()) && Array.from(element.children).every(child => child.matches(inlineText)))) {
      const paths = canvasCandidates(fields, snapshot, locale, page, {
        text: element.textContent || '',
        textNodes,
      });
      if (paths.length) return {element, paths};
    }
    if (!element.matches(inlineText)) break;
  }
  return null;
}
