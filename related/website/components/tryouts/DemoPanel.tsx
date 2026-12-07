"use client";

import type {ReactNode} from "react";
import {useLocale, useTranslations} from "next-intl";
import {ChevronDown} from "lucide-react";
import styles from "./Tryouts.module.css";

export function useDemoCopy(group: "ola" | "go" | "orb") {
  const locale = useLocale();
  return {t: useTranslations(`BrandTryout.${group}`), path: (key:string) => `messages.${locale}.BrandTryout.${group}.${key}`};
}

export function DemoPanel({id, title, titlePath, children, onClose}: {
  id: string; title: string; titlePath: string; children: ReactNode; onClose?: () => void;
}) {
  return <details id={id} className={styles.panel} onToggle={event => {
    if (!event.currentTarget.open) onClose?.();
  }}>
    <summary><span data-cms-path={titlePath}>{title}</span><ChevronDown size={20} aria-hidden="true"/></summary>
    <div className={styles.body}>{children}</div>
  </details>;
}
