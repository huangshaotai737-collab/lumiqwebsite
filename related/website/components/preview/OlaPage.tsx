import {readContentAdapter} from "@/lib/content/server-adapter";
import {NextIntlClientProvider} from "next-intl";
import SiteContentProvider from "@/components/content/SiteContentProvider";
import CartProvider from "@/components/cart/CartProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import LocaleDocument from "@/components/LocaleDocument";
import {withBrandContent} from "@/lib/generated/platform/brand-content";
import OlaPreview from "@/components/preview/OlaPreview";

export default async function OlaPage() {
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
            ola:cms.url("/assets/web/ola-hero-front.webp"),
            olaHero:cms.url("/assets/ola-detail/generated/ola-hero-b-original-cutout-20261119.png"),
            olaAngle:cms.url("/assets/ola-detail/original-20260915/ola-high-angle-crop.png"),
            detailProjection:cms.url("/assets/ola-detail/lighting-20261124/projection-right.png"),
            detailProjectionAlt:cms.url("/assets/ola-detail/lighting-20261124/projection-close.png"),
            detailVoice:cms.url("/assets/ola-detail/lighting-20261126/conversation-front-bright.png"),
            detailCharacter:cms.url("/assets/ola-detail/crossfade-20261123/character-empty-shell.png"),
            detailCharacterAvatar:cms.url("/assets/ola-detail/crossfade-20261123/character-avatar.png"),
            living:cms.url("/assets/ola-scenes-20261126/conversation-neutral.png"),
            go:cms.url("/assets/products/lumiq-ola-go.png"),
            background:cms.url("/assets/subpage-backgrounds-20260915/products.webp"),
            family:cms.url("/assets/ola-scenes-20261124/family-v2.webp"),
            conversation:cms.url("/assets/ola-scenes-20261124/conversation-v2.webp"),
            work:cms.url("/assets/ola-scenes-20261124/work-v2.webp"),
            reading:cms.url("/assets/ola-scenes-20261124/reading-v2.webp"),
          }}/>
        <div className={`lumiq-root locale-${cms.locale}`} style={{...cms.css(),minHeight:0}}><SiteFooter/></div>
      </CartProvider>
    </SiteContentProvider>
  </NextIntlClientProvider>;
}
