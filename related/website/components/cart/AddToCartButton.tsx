"use client";
import { ShoppingCart } from "lucide-react";
import {useLocale} from "next-intl";
import type {Locale} from "@/i18n/routing";
import {useCartCopy} from "@/components/content/useCartCopy";
import {useContentPreview} from "@/components/content/SiteContentProvider";
import { isProductId } from "@/lib/cart";
import { useCart } from "./CartProvider";

export const buyNowLabels = {"zh-hant":"立即購買", en:"Buy now", ja:"今すぐ購入"};

export default function AddToCartButton({ productId, variant = "add", className = "cart-add-button", label, labelPath }: { productId: string; variant?:"add"|"buy-now"; className?:string; label?:string; labelPath?:string }) {
  const copy = useCartCopy();
  const locale = useLocale() as Locale;
  const { add, ready, offerCurrencies } = useCart();
  const preview = useContentPreview();
  if (!isProductId(productId)) return null;
  const canBuy = variant === "buy-now" && (preview || Boolean(offerCurrencies?.[productId]));
  const text = canBuy ? label ?? buyNowLabels[locale] : variant === "add" ? label ?? copy.add : copy.add;
  return <button type="button" className={className} data-cms-path={canBuy || variant === "add" ? labelPath : undefined} data-cart-add={productId} disabled={!ready} onClick={(event) => add(productId, event.detail !== 0, event.currentTarget)}>{variant === "add" && <ShoppingCart size={18} strokeWidth={1.7} aria-hidden="true" />}<span>{text}</span></button>;
}
