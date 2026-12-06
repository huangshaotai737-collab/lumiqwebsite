import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createTranslator} from 'next-intl';
import {describe, expect, it, vi} from 'vitest';
import AboutFilm from '@/components/AboutFilm';
import SiteContentProvider from '@/components/content/SiteContentProvider';
import {parseDisplaySnapshot} from '@/lib/content/parse';
import {initialSnapshot} from '@/lib/content/initial-snapshot';
import {aboutFilm} from '@/lib/generated/platform/brand-review-media';
import type {Locale} from '@/i18n/routing';

vi.stubGlobal('React', React);
let locale: Locale = 'zh-hant';
let snapshot = parseDisplaySnapshot(initialSnapshot);
vi.mock('next-intl', async original => ({
  ...await original<typeof import('next-intl')>(),
  useLocale: () => locale,
  useTranslations: (namespace: string) => createTranslator({locale, namespace, messages: snapshot.messages[locale]}),
}));

describe('About film editing', () => {
  for (const language of ['en', 'zh-hant', 'ja'] as const) it('selects the film, poster and captions in ' + language, () => {
    locale = language;
    snapshot = parseDisplaySnapshot(initialSnapshot);
    snapshot.messages[locale].BrandAboutFilm = {quote: 'Our saved film caption'};
    const videoId = '6b89b1cb-74a3-4722-b53d-c4d9b983a2f1';
    const posterId = 'cf5a1213-fa71-4ed1-8f6b-66f7ae900d20';
    for (const [slot, id] of [[aboutFilm.video, videoId], [aboutFilm.poster, posterId]]) {
      snapshot.media[slot] = {...snapshot.media[slot], assetId: id, url: '/api/media/' + id};
    }
    for (const preview of [true, false]) {
      const html = renderToStaticMarkup(<SiteContentProvider snapshot={snapshot} preview={preview}>
        <AboutFilm eyebrow="About" label="Brand film" playLabel="Play"/>
      </SiteContentProvider>);
      const path = preview ? '/api/content/preview-media/' : '/api/media/';
      expect(html).toContain('src="' + path + videoId + '"');
      expect(html).toContain('poster="' + path + posterId + '"');
      expect(html).toMatch(new RegExp('<video[^>]*data-cms-path="media\\.' + aboutFilm.poster + '\\.assetId"'));
      expect(html).toMatch(new RegExp('<button[^>]*data-cms-path="media\\.' + aboutFilm.video + '\\.assetId"'));
      expect(html).toContain('data-cms-path="messages.' + locale + '.BrandAbout.videoEyebrow">About');
      expect(html).toContain('data-cms-path="messages.' + locale + '.BrandAboutFilm.quote">Our saved film caption');
    }
  });
});
