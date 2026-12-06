import BrandPrivacy from "@/components/BrandPrivacy";
import Heading from "@/components/Heading";
import SubPage from "@/components/SubPage";
import DraftNotice from "@/components/DraftNotice";
import {useLocale, useTranslations} from "next-intl";

export default function PrivacyPage() {
  const locale = useLocale();
  const t = useTranslations("Legal");
  return (
    <SubPage className="privacy-page" eyebrow={t("eyebrow")} title={t("privacy.title")} titlePath={`messages.${locale}.Legal.privacy.title`} intro={t("privacy.intro")}>
      <DraftNotice>{t("draft")}</DraftNotice>
      <BrandPrivacy />
      <Heading as="h2" data-cms-path={`messages.${locale}.Legal.privacy.waitlistHeading`}>{t("privacy.waitlistHeading")}</Heading>
      <p data-cms-path={`messages.${locale}.Legal.privacy.waitlistBody`}>{t("privacy.waitlistBody")}</p>
      <p>{t("privacy.p1")}</p>
      <Heading as="h2">{t("privacy.h1")}</Heading>
      <p>{t("privacy.p2")}</p>
      <Heading as="h2">{t("privacy.h2")}</Heading>
      <p>{t("privacy.p3")}</p>
      <Heading as="h2">{t("privacy.h3")}</Heading>
      <p>{t("privacy.p4")}</p>
    </SubPage>
  );
}
