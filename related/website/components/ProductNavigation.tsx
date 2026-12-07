"use client";

import {useEffect, useId, useRef, useState} from "react";
import {Link} from "@/i18n/navigation";
import {useLocale, useTranslations} from "next-intl";
import {ChevronDown} from "lucide-react";
import NavigationPending from "./NavigationPending";
import {PRODUCT_CATALOG} from "@/lib/products";
import {friendsProduct} from "@/lib/friends";

export default function ProductNavigation({label, active, mobile = false, onNavigate, onIntent}: {
  label: string;
  active: boolean;
  mobile?: boolean;
  onNavigate: () => void;
  onIntent: (href: string) => void;
}) {
  const locale = useLocale();
  const catalog = useTranslations("BrandCatalog");
  const friends = useTranslations("BrandFriendsCard");
  const [open, setOpen] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div ref={root} className={`product-navigation${mobile ? " product-navigation-mobile" : ""}`}
      data-open={open} data-keyboard={keyboard}
      onPointerEnter={(event) => {
        if (!mobile && event.pointerType === "mouse") {setKeyboard(false); setOpen(true);}
      }}
      onPointerLeave={(event) => {
        if (!mobile && event.pointerType === "mouse" && !root.current?.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(event) => {if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);}}
      onKeyDown={(event) => {
        setKeyboard(true);
        if (event.key === "Escape" && open) {
          event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus();
        }
      }}>
      <Link ref={trigger} href="/products" prefetch={false}
        className={`product-navigation-trigger${active ? " active" : ""}`}
        aria-current={active ? "page" : undefined}
        aria-expanded={mobile ? undefined : open} aria-controls={mobile ? undefined : id}
        onMouseEnter={() => onIntent("/products")} onFocus={() => onIntent("/products")} onTouchStart={() => onIntent("/products")}
        onClick={() => {setOpen(false); onNavigate();}}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault(); setKeyboard(true); setOpen(true);
            requestAnimationFrame(() => root.current?.querySelector<HTMLAnchorElement>(".product-navigation-panel a")?.focus());
          }
        }}>
        {label}<NavigationPending />
      </Link>
      {mobile && (
        <button type="button" className="product-navigation-toggle" aria-label={label}
          aria-expanded={open} aria-controls={id}
          onClick={(event) => {setKeyboard(event.detail === 0); setOpen((value) => !value);}}>
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      )}
      <div id={id} className="product-navigation-panel" inert={!open} aria-hidden={!open}>
        <ul aria-label={label}>
          {mobile && <li><Link href="/products" prefetch={false} data-cms-path={`messages.${locale}.BrandCatalog.all`}
            onClick={() => {setOpen(false); onNavigate();}}>{catalog("all")}<NavigationPending /></Link></li>}
          {[...PRODUCT_CATALOG, {...friendsProduct, name: friends("name")}].map((product) => (
            <li key={product.id}>
              <Link href={product.href} prefetch={false} data-cms-path={product.id === friendsProduct.id ? `messages.${locale}.BrandFriendsCard.name` : undefined}
                onMouseEnter={() => onIntent(product.href)} onFocus={() => onIntent(product.href)} onTouchStart={() => onIntent(product.href)}
                onClick={() => {setOpen(false); onNavigate();}}>
                {product.name}<NavigationPending />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
