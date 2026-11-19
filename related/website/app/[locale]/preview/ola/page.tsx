import type {Metadata} from "next";
import {readContentAdapter} from "@/lib/content/server-adapter";
import OlaPreview from "@/components/preview/OlaPreview";

export const metadata: Metadata = {
  title: "LumiqOla — 把陪伴，放進日常。",
  robots: {index:false, follow:false},
};

export default async function OlaPreviewPage() {
  const cms = await readContentAdapter();
  const product = cms.snapshot.products.ola;
  return <OlaPreview locale={cms.locale}
    price={product.price.kind === "usd" ? product.price.amount : 899}
    assets={{
      logo:cms.url("/assets/brand/lumiq-logo-transparent-dark.png"),
      logoWhite:cms.url("/assets/brand/lumiq-logo-white-transparent-v2.png"),
      ola:cms.url("/assets/web/ola-hero-front.webp"),
      go:cms.url("/assets/products/lumiq-ola-go.png"),
      background:cms.url("/assets/subpage-backgrounds-20260915/products.webp"),
      family:cms.url("/assets/ola-scenes-20261103/adult-senior-companion.webp"),
      conversation:cms.url("/assets/western-scenes-20260908/ola-family-kitchen-v2.webp"),
      reminder:cms.url("/assets/western-scenes-20260908/ola-senior-reminder-v2.webp"),
    }}/>
}
