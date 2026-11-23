import type {Metadata} from "next";
import {readContentAdapter} from "@/lib/content/server-adapter";
import {NextIntlClientProvider} from "next-intl";
import SiteContentProvider from "@/components/content/SiteContentProvider";
import CartProvider from "@/components/cart/CartProvider";
import SiteHeader from "@/components/SiteHeader";
import LocaleDocument from "@/components/LocaleDocument";
import {withBrandContent} from "@/lib/generated/platform/brand-content";
import OlaPreview from "@/components/preview/OlaPreview";

export const metadata: Metadata = {
  title: "LumiqOla — 全息 AI 陪伴裝置",
  robots: {index:false, follow:false},
};

export default async function OlaPreviewPage() {
  const cms = await readContentAdapter();
  const snapshot = withBrandContent(cms.snapshot);
  const product = cms.snapshot.products.ola;
  return <NextIntlClientProvider locale={cms.locale} messages={snapshot.messages[cms.locale]} timeZone="Asia/Taipei">
    <SiteContentProvider snapshot={snapshot} preview={cms.preview}>
      <CartProvider>
        <LocaleDocument locale={cms.locale}/>
        <div className={`lumiq-root locale-${cms.locale}`} style={{...cms.css(),minHeight:0,overflow:"visible",zIndex:1000}}><SiteHeader/></div>
        <OlaPreview locale={cms.locale}
          price={product.price.kind === "usd" ? product.price.amount : 899}
          assets={{
            logoWhite:cms.url("/assets/brand/lumiq-logo-white-transparent-v2.png"),
            ola:cms.url("/assets/web/ola-hero-front.webp"),
            olaHero:cms.url("/assets/ola-detail/generated/ola-hero-b-original-cutout-20261119.png"),
            olaAngle:cms.url("/assets/ola-detail/original-20260915/ola-high-angle-crop.png"),
            detailProjection:cms.url("/assets/ola-detail/features-window-20261120/projection-right-v2.png"),
            detailProjectionAlt:cms.url("/assets/ola-detail/crossfade-20261123/projection-center-upward.png"),
            detailVoice:cms.url("/assets/ola-detail/features-window-20261120/conversation-front.png"),
            detailVoiceAlt:cms.url("/assets/ola-detail/crossfade-20261123/voice-alternative.png"),
            detailCharacter:cms.url("/assets/ola-detail/crossfade-20261123/character-empty-shell.png"),
            detailCharacterAvatar:cms.url("/assets/ola-detail/crossfade-20261123/character-avatar.png"),
            living:cms.url("/assets/western-scenes-20260908/ola-bedtime-story-v2.webp"),
            go:cms.url("/assets/products/lumiq-ola-go.png"),
            background:cms.url("/assets/subpage-backgrounds-20260915/products.webp"),
            family:cms.url("/assets/ola-scenes-20261103/adult-senior-companion.webp"),
            conversation:cms.url("/assets/western-scenes-20260908/ola-family-kitchen-v2.webp"),
            work:cms.url("/assets/ola-scenes-20261119/ola-work-companion.png"),
            reading:cms.url("/assets/ola-scenes-20261119/ola-reading-companion.png"),
          }}/>
      </CartProvider>
    </SiteContentProvider>
  </NextIntlClientProvider>;
}
