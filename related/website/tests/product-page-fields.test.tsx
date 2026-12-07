import React, {type ComponentType, type AnchorHTMLAttributes} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {createTranslator} from "next-intl";
import {describe, expect, it, vi} from "vitest";
import {parseDisplaySnapshot, parseSnapshot} from "@/lib/content/parse";
import seed from "@/lib/content/initial-snapshot.json";
import {friendsCardImage, friendsImages} from "@/lib/generated/platform/brand-friends-media";
import {canvasSelectionPaths} from "@/lib/generated/platform/visual-editor";
import {activeContentFields} from "@/lib/content/inventory";
import {characters} from "@/lib/companions-data";
import type {Locale} from "@/i18n/routing";
import type {MessageTree} from "@/lib/generated/platform/content";
import SiteContentProvider from "@/components/content/SiteContentProvider";
import ProductsShowcase from "@/components/ProductsShowcase";
import ProductNavigation from "@/components/ProductNavigation";
import SiteFooter from "@/components/SiteFooter";
import CompanionsPage from "@/components/CompanionsPage";
import TabletDetail from "@/components/TabletDetail";
import OlaGoDetail from "@/components/OlaGoDetail";

let locale: Locale = "en";
let snapshot = parseDisplaySnapshot(seed);
vi.stubGlobal("React", React);
vi.mock("next-intl", async original => ({
  ...await original<typeof import("next-intl")>(),
  useLocale: () => locale,
  useTranslations: (namespace:string) => createTranslator({locale, namespace, messages: snapshot.messages[locale]}),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: (props:AnchorHTMLAttributes<HTMLAnchorElement> & {"data-cms-path"?: string}) =>
    <a href={props.href} className={props.className} data-cms-path={props["data-cms-path"]}>{props.children}</a>,
}));
vi.mock("@/components/content/useSitePathname", () => ({useSitePathname: () => "/"}));
vi.mock("@/components/cart/CartProvider", () => ({useCart: () => ({ready: true, add: vi.fn()})}));

function render(Page:ComponentType, preview = false) {
  return renderToStaticMarkup(<SiteContentProvider snapshot={snapshot} preview={preview}><Page/></SiteContentProvider>);
}
const titles = {
  en: ["Make screen time<br/>story time.", "Your companion,<br/>on the go.", "A little friend.<br/>A world of love."],
  "zh-hant": ["讓螢幕時間，<br/>變成故事時間。", "把陪伴，<br/>帶在身邊。", "每一種心情，<br/>都有陪伴。"],
  ja: ["スクリーンの時間を、<br/>物語の時間に。", "いつもの仲間を、<br/>そばに。", "どんな気持ちにも、<br/>寄り添う仲間。"],
};
const pastTabletTitle = {
  en: "Read the story. Shape what happens next.",
  "zh-hant": "讀進故事，決定接下來的發展。",
  ja: "物語を読もう。その先を選ぼう。",
};
const routes = [
  {slug: "tablet", Page: TabletDetail, titleKey: "BrandTablet.hero.title"},
  {slug: "ola-go", Page: OlaGoDetail, titleKey: "OlaGo.title"},
  {slug: "friends", Page: CompanionsPage, titleKey: "BrandFriends.hero.title"},
];

describe("product detail editing", () => {
  it("keeps withdrawn demonstration fields out of the editor while preserving saved drafts", () => {
    const saved = parseDisplaySnapshot(seed);
    const olaDemo = (saved.messages.en.BrandTryout as MessageTree).ola as MessageTree;
    olaDemo.title = "Previous demonstration";
    expect(((parseDisplaySnapshot(saved).messages.en.BrandTryout as MessageTree).ola as MessageTree).title).toBe(olaDemo.title);
    expect(activeContentFields.filter(field => field.path.includes(".BrandTryout"))).toHaveLength(0);
    for (const id of ["asset_97a2d64f0d455ec5", "asset_1f66db15b93c020d"]) {
      expect(saved.media[id]).toBeDefined();
      expect(activeContentFields.some(field => field.path.startsWith(`media.${id}`))).toBe(false);
    }
  });

  it("respects saved Tablet media replacements and handles a fully hidden scene gallery", () => {
    locale = "en";
    snapshot = parseDisplaySnapshot(seed);
    const id = "dab630aa-6329-466f-9785-c6b6e75997e0";
    const slot = snapshot.media.asset_27bcf70b57b916d5;
    Object.assign(slot, {assetId: id, url: `/api/media/${id}`});
    for (const key of ["asset_27170c74f4cc762f", "asset_4f5fb66ba7dc95fe", "asset_036ff7d78dd5ef35", "asset_60e4bc7ccaae7717"])
      snapshot.media[key].hidden = true;
    snapshot = parseDisplaySnapshot(snapshot);
    const html = render(TabletDetail, true);
    expect(html).toContain(`src="/api/content/preview-media/${id}"`);
    expect(html).toContain('id="tablet-everyday"');
    expect(html).not.toContain("data-carousel-card");
    expect(html).not.toContain("data-carousel-counter");
    expect(html).not.toContain('side-reading.png');
  });

  for (const language of ["en", "zh-hant", "ja"] as const) {
    it(`keeps the signed-off ${language} headings and all marked controls selectable`, () => {
      locale = language;
      snapshot = parseDisplaySnapshot(seed);
      for (const [index, {slug, Page, titleKey}] of routes.entries()) {
        const markup = render(Page);
        expect(markup).toContain(`data-cms-path="messages.${locale}.${titleKey}">${titles[locale][index]}</h1>`);
        const marked = [...new Set([...markup.matchAll(/data-cms-path="([^"]+)"/g)].map(match => match[1]))];
        expect(canvasSelectionPaths(activeContentFields, snapshot, locale, `/products/${slug}`, marked)).toEqual(marked);
      }
    });

    it(`keeps the Friends listing, comparison and navigation on the same ${language} edits`, () => {
      locale = language;
      const old = parseSnapshot(structuredClone(seed));
      (old.messages[locale].Products as MessageTree).lineupTitle = "A custom lineup";
      snapshot = parseDisplaySnapshot(old);
      expect(render(ProductsShowcase)).toContain(">A custom lineup</h2>");
      const card = snapshot.messages[locale].BrandFriendsCard as MessageTree;
      card.name = "Our friends"; card.tag = "VII"; card.pill = "Soft companions"; card.islands = "Explore together";
      const hero = (snapshot.messages[locale].BrandFriends as MessageTree).hero as MessageTree;
      hero.title = "New title"; hero.body = "New shared description";
      const id = "e5d07ed3-a4c6-4ef1-b63b-f4d5968ddf6d";
      Object.assign(snapshot.media[friendsCardImage.id], {assetId: id, url: `/api/media/${id}`});
      snapshot = parseDisplaySnapshot(snapshot);
      for (const preview of [false, true]) {
        const html = render(ProductsShowcase, preview);
        const paths = [...new Set([...html.matchAll(/data-cms-path="([^"]+)"/g)].flatMap(m => m[1].split(" ")))];
        expect(canvasSelectionPaths(activeContentFields, snapshot, locale, "/products", paths)).toEqual(paths);
        expect(html).toContain(">New shared description</p>");
        expect(html).toContain(">New shared description</td>");
        expect(html).toContain(">Soft companions</span>");
        expect(html).toContain(">New title</div>");
        expect(html).toContain("Explore together</li>");
        expect(html).toContain(`data-cms-path="media.${friendsCardImage.id}.assetId"`);
        const images = [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map(match => {
          const src = new URL(match[1].replaceAll("&amp;", "&"), "https://lumiq.example");
          return !preview && src.pathname === "/_next/image" ? src.searchParams.get("url") : src.pathname;
        });
        expect(images.filter(src => src === `/api/${preview ? "content/preview-media" : "media"}/${id}`)).toHaveLength(2);
      }
      expect(render(CompanionsPage)).toContain(">New shared description</p>");
      const nav = render(() => <ProductNavigation label="Products" active={false} onNavigate={() => {}} onIntent={() => {}}/>);
      const footer = render(SiteFooter);
      for (const html of [nav, footer]) expect(html).toContain(`data-cms-path="messages.${locale}.BrandFriendsCard.name">Our friends`);
      expect(canvasSelectionPaths(activeContentFields, snapshot, locale, "/", [`messages.${locale}.BrandFriendsCard.name`])).toEqual([`messages.${locale}.BrandFriendsCard.name`]);
    });

    it(`retains the original six characters, twenty-four places and fourteen assets in ${language}`, () => {
      locale = language;
      snapshot = parseDisplaySnapshot(seed);
      const markup = render(CompanionsPage);
      const lang = {"zh-hant": 0, en: 1, ja: 2}[locale];
      for (const character of characters) {
        expect(markup).toContain(`>${character.name[lang]}</h3>`);
        const places = character.scenes[lang].map(scene => scene.split(/｜| · /)[0]).join("・");
        expect(markup).toContain(`>${places}</p>`);
      }
      for (const image of Object.values(friendsImages)) {
        expect(markup).toContain(`data-cms-path="media.${image.id}.assetId"`);
        expect(markup).toContain(`src="${image.url}"`);
      }
      expect(markup.match(/<figcaption\b/g)).toHaveLength(7);
    });

    it(`renders saved ${language} titles, feature text, and Friends artwork in draft and public views`, () => {
      locale = language;
      snapshot = parseDisplaySnapshot(seed);
      const languageMessages = snapshot.messages[locale];
      ((languageMessages.BrandTablet as MessageTree).hero as MessageTree).title = "A saved\nTablet heading";
      (languageMessages.OlaGo as MessageTree).title = "A saved OlaGo heading";
      (((languageMessages.BrandOlaGoDetail as MessageTree).features as MessageTree).today as MessageTree).body = "A saved feature";
      ((languageMessages.BrandFriends as MessageTree).hero as MessageTree).title = "A saved\nFriends heading";
      ((languageMessages.BrandFriends as MessageTree).screens as MessageTree).ball = "Saved screen caption";
      const id = "dab630aa-6329-466f-9785-c6b6e75997e0";
      const slot = snapshot.media[friendsImages.lumi.id];
      Object.assign(slot, {assetId: id, url: `/api/media/${id}`, alt: "Saved portrait description"});
      snapshot = parseDisplaySnapshot(snapshot);
      expect(render(TabletDetail)).toContain(">A saved<br/>Tablet heading</h1>");
      expect(render(OlaGoDetail)).toContain(">A saved OlaGo heading</h1>");
      expect(render(OlaGoDetail)).toContain(">A saved feature</p>");
      for (const preview of [false, true]) {
        const html = render(CompanionsPage, preview);
        expect(html).toContain(">A saved<br/>Friends heading</h1>");
        expect(html).toContain(">Saved screen caption</figcaption>");
        expect(html).toContain('alt="Saved portrait description"');
        expect(html).toContain(`src="/api/${preview ? "content/preview-media" : "media"}/${id}"`);
      }
      snapshot.media[friendsImages.lumi.id].hidden = true;
      expect(render(CompanionsPage, true)).not.toContain(`/preview-media/${id}`);
    });

    it(`upgrades only the previous default and allows an editor to restore it in ${language}`, () => {
      locale = language;
      const old = parseSnapshot(structuredClone(seed));
      const brand = structuredClone(parseDisplaySnapshot(old).messages[locale].BrandTablet as MessageTree);
      old.messages[locale].BrandTablet = brand;
      (brand.hero as MessageTree).title = pastTabletTitle[locale];
      snapshot = parseDisplaySnapshot(old);
      expect(render(TabletDetail)).toContain(`>${titles[locale][0]}</h1>`);
      (brand.hero as MessageTree).title = "Custom pre-redesign heading";
      expect(((parseDisplaySnapshot(old).messages[locale].BrandTablet as MessageTree).hero as MessageTree).title).toBe("Custom pre-redesign heading");

      ((snapshot.messages[locale].BrandTablet as MessageTree).hero as MessageTree).title = pastTabletTitle[locale];
      (snapshot.messages[locale].OlaGo as MessageTree).title = seed.messages[locale].OlaGo.title;
      snapshot = parseDisplaySnapshot(snapshot);
      expect(render(TabletDetail)).toContain(`>${pastTabletTitle[locale]}</h1>`);
      expect(render(OlaGoDetail)).toContain(`>${seed.messages[locale].OlaGo.title}</h1>`);
    });

    it(`preserves edited legacy and intentionally blank headings in ${language}`, () => {
      locale = language;
      const old = parseSnapshot(structuredClone(seed));
      const languageMessages = old.messages[locale];
      (languageMessages.Tablet as MessageTree).titleBefore = "Edited first line";
      (languageMessages.Tablet as MessageTree).titleEm = "Edited second line";
      (languageMessages.OlaGo as MessageTree).title = "Edited legacy OlaGo";
      (languageMessages.OlaGo as MessageTree).included = "Edited bundle";
      snapshot = parseDisplaySnapshot(old);
      expect(render(TabletDetail)).toContain(">Edited first line<br/>Edited second line</h1>");
      expect(render(OlaGoDetail)).toContain(">Edited legacy OlaGo</h1>");
      expect(render(OlaGoDetail)).toContain(">Edited bundle</span>");
      expect(old.messages[locale].BrandTablet).toBeUndefined();

      ((snapshot.messages[locale].BrandTablet as MessageTree).hero as MessageTree).title = "";
      (snapshot.messages[locale].OlaGo as MessageTree).title = "";
      snapshot = parseDisplaySnapshot(snapshot);
      expect(render(TabletDetail)).toContain(`data-cms-path="messages.${locale}.BrandTablet.hero.title"></h1>`);
      expect(render(OlaGoDetail)).toContain(`data-cms-path="messages.${locale}.OlaGo.title"></h1>`);
    });
  }
});
