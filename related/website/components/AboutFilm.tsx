'use client';

import {useTranslations} from 'next-intl';
import StoryHeroVideo from './StoryHeroVideo';
import {useContentAdapter} from './content/useContentAdapter';
import {aboutFilm} from '@/lib/generated/platform/brand-review-media';

export default function AboutFilm({eyebrow, label, playLabel}: {eyebrow: string; label: string; playLabel: string}) {
  const cms = useContentAdapter();
  const t = useTranslations('BrandAboutFilm');
  const video = cms.slot(aboutFilm.video);
  const poster = cms.slot(aboutFilm.poster);
  return <StoryHeroVideo key={video.url} {...{eyebrow, label, playLabel}}
    src={video.url} poster={poster.hidden ? undefined : poster.url} quote={t('quote')} mediaSlots={aboutFilm}
    captionFields={{eyebrow: `messages.${cms.locale}.BrandAbout.videoEyebrow`, quote: `messages.${cms.locale}.BrandAboutFilm.quote`}} />;
}
