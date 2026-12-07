import {readContentAdapter} from "@/lib/content/server-adapter";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { htmlLang, routing } from "@/i18n/routing";

// Original import value for the immutable CMS seed. Public metadata uses settings.siteUrl.
export const SITE_URL = "https://lumiqstudio.com";

export type PageMetadataKey =
  | "home"
  | "story"
  | "products"
  | "productOla"
  | "productOlaGo"
  | "productTablet"
  | "productPrint"
  | "productNest"
  | "productFriends"
  | "plans"
  | "faq"
  | "about"
  | "contact"
  | "prelaunch"
  | "privacy"
  | "terms"
  | "cookies"
  | "childSafety";

const paths: Record<PageMetadataKey, string> = {
  home: "",
  story: "/story",
  products: "/products",
  productOla: "/products/ola",
  productOlaGo: "/products/ola-go",
  productTablet: "/products/tablet",
  productPrint: "/products/print",
  productNest: "/products/nest",
  productFriends: "/products/friends",
  plans: "/plans",
  faq: "/faq",
  about: "/about",
  contact: "/contact",
  prelaunch: "/prelaunch",
  privacy: "/legal/privacy",
  terms: "/legal/terms",
  cookies: "/legal/cookies",
  childSafety: "/legal/child-safety",
};

export async function pageMetadata(
  key: PageMetadataKey,
  locale?: Locale,
): Promise<Metadata> {
  const cms = await readContentAdapter();
  const activeLocale = locale ?? routing.defaultLocale;
  const namespace = key === "productFriends" ? "BrandFriends.hero" : key === "about" ? "BrandAbout.metadata" : `Metadata.${key}` as const;
  const t = await getTranslations({ locale: activeLocale, namespace });
  const title = key === "productFriends" ? cms.value(`messages.${activeLocale}.BrandFriendsCard.name`) : t("title");
  const description = key === "productFriends" ? t("body") : t("description");
  const path = paths[key];
  const canonical = `${cms.snapshot.settings.siteUrl}/${activeLocale}${path}`;
  const languages = Object.fromEntries([
    ...routing.locales.map(item => [htmlLang[item], `${cms.snapshot.settings.siteUrl}/${item}${path}`]),
    ["x-default", `${cms.snapshot.settings.siteUrl}/${routing.defaultLocale}${path}`],
  ]);

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: cms.text("field_ff38d2e683aca082"),
      title,
      description,
      url: canonical,
      locale:
        activeLocale === "zh-hant"
          ? "zh_TW"
          : activeLocale === "ja"
            ? "ja_JP"
            : "en_US",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    ...(new Set<PageMetadataKey>([
      "privacy",
      "terms",
      "cookies",
      "childSafety",
    ]).has(key)
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export function localizedMetadata(key: PageMetadataKey) {
  return async ({ params }: { params: Promise<{ locale: Locale }> }) => {
    const { locale } = await params;
    return pageMetadata(key, locale);
  };
}
