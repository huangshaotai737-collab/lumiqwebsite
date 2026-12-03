"use client";

import {useLinkStatus} from "next/link";

export default function NavigationPending() {
  const {pending}=useLinkStatus();
  return pending ? <span className="site-navigation-pending" aria-hidden="true"/> : null;
}
