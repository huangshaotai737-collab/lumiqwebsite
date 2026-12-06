// Generated from contracts/ by scripts/sync-platform-contracts.mjs. Do not edit.
import type {ContentField, MediaSlot} from './content';
import {friendsCardImage, friendsImages} from './brand-friends-media';

export const aboutFilm = {
  video: 'asset_7f3006d2b59646e4',
  poster: 'asset_20b2ef3c8c8e8f76',
} as const;

const slots: {id: string; url: string; alt: string; kind: MediaSlot['kind']; profile: string; page: string}[] = [
  {id: aboutFilm.video, url: '/assets/story/review-20261205/brand-film.mp4', alt: 'LUMIQ brand film', kind: 'video', profile: 'film', page: '/about'},
  {id: aboutFilm.poster, url: '/assets/story/review-20261205/brand-film-poster.jpg', alt: 'LUMIQ brand film poster', kind: 'image', profile: 'public-content', page: '/about'},
  {...friendsCardImage, kind: 'image', profile: 'public-content', page: '/products'},
  ...Object.values(friendsImages).map(image => ({...image, kind: 'image' as const, profile: 'public-content', page: '/products/friends'})),
];

export const reviewMediaDefaults: Record<string, MediaSlot> = Object.fromEntries(
  slots.map(({id, url, alt, kind, profile}) => [id, {url, alt, kind, profile, assetId: null}]),
);

export const reviewMediaFields = slots.flatMap(({id, url, alt, kind, profile, page}): (ContentField & {optionalGroup: string})[] => {
  const group = `media.${id}`;
  const base = {pages: [page], optionalGroup: group, owner: 'snapshot' as const, mediaPurpose: kind, adminOnly: false, editable: false, maxLength: null, icuSignature: null};
  return [
    {...base, path: group, type: 'object'},
    {...base, path: `${group}.assetId`, type: 'assetId', editable: true},
    {...base, path: `${group}.url`, type: 'string', maxLength: 2000, initialValue: url},
    {...base, path: `${group}.alt`, type: 'string', maxLength: 2000, initialValue: alt, editable: true},
    {...base, path: `${group}.kind`, type: 'string', fixedValue: kind},
    {...base, path: `${group}.profile`, type: 'string', fixedValue: profile},
  ];
});
