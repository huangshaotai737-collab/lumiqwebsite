"use client";

import {useLocale} from "next-intl";
import {companionsContent} from "@/lib/companions-content";

export default function CompanionsPage() {
  const content = companionsContent(useLocale());
  return (
    <main id="lumiq-companions" className="companions-page">
      {/* HTML is generated exclusively from the brand's bundled static copy. */}
      <div dangerouslySetInnerHTML={{__html: content.body}} />
      <p className="companions-disclaimer">{content.footer}</p>
    </main>
  );
}
