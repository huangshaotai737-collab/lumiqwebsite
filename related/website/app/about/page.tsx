import {useLocale, useTranslations} from "next-intl";
import AboutContent, {type AboutContentCopy} from "@/components/AboutContent";
import type {Locale} from "@/i18n/routing";

export default function AboutPage() {
  const t = useTranslations("BrandAbout");
  const locale = useLocale() as Locale;
  const copy: AboutContentCopy = {
    eyebrow: t("eyebrow"),
    title: [1, 2, 3].map((index) => t(`title${index}`)),
    subtitle: t("subtitle"),
    introduction: {
      label: t("introductionLabel"), title: t("introductionTitle"),
      paragraphs: [1, 2].map((index) => t(`introductionP${index}`)),
    },
    foundations: {
      label: t("foundationsLabel"), title: t("foundationsTitle"),
      items: [1, 2, 3, 4].map((index) => ({title: t(`foundation${index}Title`), text: t(`foundation${index}Text`)})),
    },
    everyday: {
      label: t("everydayLabel"), title: t("everydayTitle"),
      items: [1, 2, 3, 4].map((index) => ({title: t(`everyday${index}Title`), text: t(`everyday${index}Text`)})),
    },
    moments: {
      label: t("momentsLabel"), title: t("momentsTitle"),
      items: [1, 2, 3].map((index) => ({title: t(`moment${index}Title`), products: t(`moment${index}Products`), text: t(`moment${index}Text`)})),
    },
    closing: {
      label: t("closingLabel"), lines: [t("closingLine1"), t("closingLine2")], action: t("action"),
    },
  };
  return <AboutContent copy={copy} locale={locale} videoLabels={{eyebrow: t("videoEyebrow"), label: t("videoLabel"), playLabel: t("videoPlayLabel")}} />;
}
