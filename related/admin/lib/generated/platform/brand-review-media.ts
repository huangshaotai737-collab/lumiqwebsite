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
  {id: "asset_ae08e0897f0650ee", url: "/assets/companions-20261205/six-friends.webp", alt: "LUMIQ Friends", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_e4920e7576b9422a", url: "/assets/home-collection-20261207/zh-hant-learn.webp", alt: "繁中・親子共讀", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_2b380b00604b28a0", url: "/assets/home-collection-20261207/zh-hant-connect.webp", alt: "繁中・日常對話", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_9f1fc7e226616b34", url: "/assets/home-collection-20261207/zh-hant-care.webp", alt: "繁中・家庭生活", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_d9a7f0a96b417136", url: "/assets/home-collection-20261207/en-learn.webp", alt: "英文・親子共讀", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_7fb02b53eec25a0f", url: "/assets/home-collection-20261207/en-connect.webp", alt: "英文・日常對話", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_91286ae3f192e3b0", url: "/assets/home-collection-20261207/en-care.webp", alt: "英文・家庭生活", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_8fb48def13c748f1", url: "/assets/home-collection-20261207/ja-learn.webp", alt: "日文・親子共讀", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_b61f8af3b7d34200", url: "/assets/home-collection-20261207/ja-connect.webp", alt: "日文・日常對話", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_8ff5c367534eb9b6", url: "/assets/home-collection-20261207/ja-care.webp", alt: "日文・家庭生活", kind: "image", profile: "public-content", page: "/"},
  {id: "asset_97a2d64f0d455ec5", url: "/assets/ola-detail/character-composite-20261202/character-gold.webp", alt: "金髮角色示範", kind: "image", profile: "public-content", page: "/products/ola"},
  {id: "asset_1f66db15b93c020d", url: "/assets/ola-detail/character-composite-20261202/character-blue.webp", alt: "藍髮角色示範", kind: "image", profile: "public-content", page: "/products/ola"},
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
