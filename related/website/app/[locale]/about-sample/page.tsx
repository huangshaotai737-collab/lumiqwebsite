import type {Metadata} from "next";
import {notFound} from "next/navigation";
import SiteContentBoundary from "@/components/content/SiteContentBoundary";
import AboutSample from "@/components/preview/AboutSample";

export const metadata: Metadata = {
  title: "關於我們｜文案與版面樣例 — LUMIQ Studio",
  robots: {index: false, follow: false},
};

export default async function AboutSamplePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  // Keep the review draft local until its copy and layout are approved.
  if (process.env.NODE_ENV !== "development" || locale !== "zh-hant") notFound();

  return <SiteContentBoundary><AboutSample /></SiteContentBoundary>;
}
