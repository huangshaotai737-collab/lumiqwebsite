"use client";

import type {ReactNode} from "react";
import styles from "./TabletDetailAdFree.module.css";

export default function TabletDetailAdFree({active, children, label}: {active:boolean; children:ReactNode; label:string}) {
  return <div className={styles.scene} data-active={active}>
    <div className={styles.picture}>{children}
    <div className={styles.badge} role="img" aria-label={label}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="16" width="44" height="32" rx="7" stroke="currentColor" strokeWidth="2"/>
        <text x="32" y="38" textAnchor="middle" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="17" fontWeight="600">AD</text>
        <path d="M13 53 51 11" stroke="white" strokeWidth="7"/>
        <path d="M13 53 51 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    </div></div>
  </div>;
}
