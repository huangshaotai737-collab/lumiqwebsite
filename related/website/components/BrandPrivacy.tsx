"use client";
import {useLocale,useTranslations} from "next-intl";
export default function BrandPrivacy(){
 const locale=useLocale();
 const t=useTranslations("BrandUpdate");
 return <section id="family-data" className="brand-family-data"><h2 id="family-data-title" data-cms-path={`messages.${locale}.BrandUpdate.privacy.title`}>{t("privacy.title")}</h2><p data-cms-path={`messages.${locale}.BrandUpdate.privacy.p1`}>{t("privacy.p1")}</p><p data-cms-path={`messages.${locale}.BrandUpdate.privacy.p2`}>{t("privacy.p2")}</p><a href="mailto:support@lumiq.studio">support@lumiq.studio</a></section>;
}
