"use client";

import {useEffect, useId, useRef, useState} from "react";
import {Link} from "@/i18n/navigation";
import {PRODUCT_CATALOG} from "@/lib/products";

export default function ProductNavigation({label, active, mobile = false, onNavigate, onIntent}: {
  label: string;
  active: boolean;
  mobile?: boolean;
  onNavigate: () => void;
  onIntent: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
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
      <button ref={trigger} type="button" className={`product-navigation-trigger${active ? " active" : ""}`}
        aria-expanded={open} aria-controls={id}
        onClick={(event) => {setKeyboard(event.detail === 0); setOpen((value) => mobile || event.detail === 0 ? !value : true);}}>
        {label}
      </button>
      <div id={id} className="product-navigation-panel" inert={!open} aria-hidden={!open}>
        <ul aria-label={label}>
          {PRODUCT_CATALOG.map((product) => (
            <li key={product.id}>
              <Link href={product.href} prefetch={false}
                onMouseEnter={() => onIntent(product.href)} onFocus={() => onIntent(product.href)}
                onClick={() => {setOpen(false); onNavigate();}}>
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
