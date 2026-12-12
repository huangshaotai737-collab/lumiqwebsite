"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {useTranslations} from "next-intl";
import { useCart } from "@/components/cart/CartProvider";
import { CART_STORAGE_KEY, parseCart, remainingAfterOrder, serializeCart } from "@/lib/cart";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import type {
  ApiResult,
  Locale,
  Profile,
  ShippingAddress,
} from "@/lib/generated/platform/core";
import type {
  OrderingCatalog,
  CreateOrderInput,
} from "@/lib/generated/platform/commerce";
import { currencyMinorDigits } from "@/lib/generated/platform/commerce";
import { accountRevisionKey } from "@/features/account/session-event";
import { accountCopy } from "@/features/account/copy";
import { orderCopy } from "./copy";
import { orderMoney } from "./money";
const empty: ShippingAddress = {
  name: "",
  country: "",
  region: "",
  city: "",
  postalCode: "",
  line1: "",
  line2: "",
  phone: "",
};
export function CheckoutForm({
  locale,
  userId,
  profile,
  catalog,
}: {
  locale: Locale;
  userId: string | null;
  profile: Profile | null;
  catalog: ApiResult<OrderingCatalog>;
}) {
  const router = useRouter();
  const [staleTermsVersion, setStaleTermsVersion] = useState<string | null>(
    null,
  );
  const prices = useTranslations("BrandPlans.hardware");
  const cms = useContentAdapter();
  const t = orderCopy[locale],
    a = accountCopy[locale],
    cart = useCart();
  const [address, setAddress] = useState(profile?.shippingAddress || empty);
  const [accepted, setAccepted] = useState(false),
    [pending, setPending] = useState(false),
    [closed, setClosed] = useState(false),
    [storageFault, setStorageFault] = useState(false),
    [message, setMessage] = useState("");
  const [saved, setSaved] = useState<CreateOrderInput | null>(null),
    [savedCatalog, setSavedCatalog] = useState<OrderingCatalog | null>(null),
    [ready, setReady] = useState(false),
    [identityValid, setIdentityValid] = useState(true);
  const busy = useRef(false);
  const storageKey = `lumiq-checkout-v1:${userId}`;
  useEffect(() => {
    try {
      for (const key of Object.keys(sessionStorage))
        if (key.startsWith("lumiq-checkout-v1:") && key !== storageKey)
          sessionStorage.removeItem(key);
      const raw = sessionStorage.getItem(storageKey);
      if (raw) {
        const pending = JSON.parse(raw) as {
          request: CreateOrderInput;
          catalog: OrderingCatalog;
        };
        if (
          !pending?.request ||
          !pending.catalog ||
          !Array.isArray(pending.request.items) ||
          !pending.request.items.length ||
          pending.request.items.some(
            (item) =>
              !item ||
              typeof item.skuId !== "string" ||
              !Number.isInteger(item.quantity) ||
              item.quantity < 1 ||
              item.quantity > 99,
          ) ||
          !pending.request.shippingAddress ||
          !Object.values(pending.request.shippingAddress).every(
            (v) => typeof v === "string",
          ) ||
          Object.keys(empty).some(
            (k) =>
              typeof pending.request.shippingAddress[
                k as keyof ShippingAddress
              ] !== "string",
          ) ||
          typeof pending.request.idempotencyKey !== "string" ||
          !/^[A-Za-z0-9_-]{8,128}$/.test(pending.request.idempotencyKey) ||
          !Array.isArray(pending.catalog.offerings) ||
          pending.catalog.offerings.some(
            (o) =>
              !Object.hasOwn(currencyMinorDigits, o.currency) ||
              !Number.isSafeInteger(o.unitMinor),
          ) ||
          !pending.catalog.terms?.locales?.[locale]?.terms ||
          pending.request.termsVersion !== pending.catalog.terms.releaseId
        )
          throw new Error("Invalid saved checkout");
        setSaved(pending.request);
        setSavedCatalog(pending.catalog);
        setAddress(pending.request.shippingAddress);
        setAccepted(true);
      }
    } catch {
      setStorageFault(true);
      setMessage(t.storage);
    }
    setReady(true);
  }, [storageKey, t.storage, locale]);
  useEffect(() => {
    let active = true;
    let generation = 0;
    async function check() {
      if (!userId) return;
      const current = ++generation;
      setIdentityValid(false);
      try {
        const r = await (
          await fetch("/api/account/profile", { cache: "no-store" })
        ).json();
        if (!active || current !== generation) return;
        if (r.ok && r.data.userId === userId) {
          setIdentityValid(true);
          return;
        }
        if (r.ok || r.error === "UNAUTHENTICATED" || r.error === "FORBIDDEN") {
          sessionStorage.removeItem(storageKey);
          window.location.reload();
        } else setMessage(t.failed);
      } catch {
        if (active && current === generation) setMessage(t.failed);
      }
    }
    const changed = (event: StorageEvent) => {
      if (event.key === accountRevisionKey) void check();
    };
    const hide = () => {
      generation++;
      setIdentityValid(false);
    };
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", check);
    window.addEventListener("focus", check);
    window.addEventListener("storage", changed);
    return () => {
      active = false;
      generation++;
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", check);
      window.removeEventListener("focus", check);
      window.removeEventListener("storage", changed);
    };
  }, [userId, storageKey, t.failed]);
  const data = savedCatalog || (catalog.ok ? catalog.data : null);
  const rows = saved
    ? saved.items.map(({skuId, quantity}) => {
        const offer = data?.offerings.find(entry => entry.skuId === skuId);
        return {key: skuId, id: offer?.productId, offer, quantity};
      })
    : cart.items.map(({id, quantity}) => ({
        key: id, id, offer: data?.offerings.find(entry => entry.productId === id), quantity,
      }));
  const currencies = new Set(
    rows.map((r) => r.offer?.currency).filter(Boolean),
  );
  const subtotal = rows.reduce(
    (n, r) => n + (r.offer?.unitMinor || 0) * r.quantity,
    0,
  );
  const blocked =
    rows.some((r) => !r.offer) ||
    currencies.size !== 1 ||
    !rows.length ||
    !Number.isSafeInteger(subtotal);
  const catalogFresh =
    !staleTermsVersion ||
    Boolean(
      catalog.ok &&
        catalog.data.terms &&
        catalog.data.terms.releaseId !== staleTermsVersion,
    );
  const available = Boolean(
    catalogFresh && data?.orderingEnabled && data.terms && !blocked,
  );
  const terms = data?.terms?.locales[locale];
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (
      busy.current ||
      !userId ||
      !ready ||
      storageFault ||
      closed ||
      !identityValid ||
      (!saved && !accepted)
    )
      return;
    const request =
      saved ||
      (available && data?.terms
        ? {
            idempotencyKey: crypto.randomUUID(),
            items: rows.map((r) => ({
              skuId: r.offer!.skuId,
              quantity: r.quantity,
            })),
            shippingAddress: address,
            termsVersion: data.terms.releaseId,
          }
        : null);
    if (!request) return;
    // Save before transport. Unknown results keep the exact request, including its key, across reloads.
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({ request, catalog: data }),
      );
    } catch {
      setMessage(t.storage);
      return;
    }
    setSaved(request);
    setSavedCatalog(data);
    busy.current = true;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          "x-lumiq-customer": userId,
        },
        body: JSON.stringify(request),
      });
      const result = await response.json();
      if (result.ok) {
        const order = result.data.order;
        try {
          sessionStorage.removeItem(storageKey);
          // Read the latest shared cart before the hard redirect, including on a recovered order.
          if (order.status !== "cancelled") {
            const current = parseCart(localStorage.getItem(CART_STORAGE_KEY));
            const remaining = remainingAfterOrder(current, order.items);
            if (remaining.length !== current.length) {
              localStorage.setItem(CART_STORAGE_KEY, serializeCart(remaining));
            }
          }
        } catch {
          // A browser storage error must not turn a confirmed order into another checkout attempt.
        }
        window.location.assign(
          `/${locale}/members/orders/${order.id}`,
        );
        return;
      }
      if (result.error === "TERMS_CHANGED") {
        // The exact C3 error proves this request did not commit; ambiguous failures never enter here.
        sessionStorage.removeItem(storageKey);
        setSaved(null);
        setSavedCatalog(null);
        setAccepted(false);
        setStaleTermsVersion(request.termsVersion);
        setMessage(t.termsChanged);
        router.refresh();
      } else if (
        result.error === "INVALID_INPUT" ||
        result.error === "ORDERING_DISABLED"
      ) {
        sessionStorage.removeItem(storageKey);
        setSaved(null);
        setSavedCatalog(null);
        setMessage(
          result.error === "INVALID_INPUT" ? t.invalid : t.unavailable,
        );
        if (result.error === "ORDERING_DISABLED") setClosed(true);
      } else
        setMessage(
          result.error === "CONFLICT"
            ? t.conflict
            : result.error === "UNAUTHENTICATED" || result.error === "FORBIDDEN"
              ? t.failed
              : t.uncertain,
        );
    } catch {
      setMessage(t.uncertain);
    }
    busy.current = false;
    setPending(false);
  }
  const labels = {
    name: a.recipient,
    country: a.country,
    region: a.region,
    city: a.city,
    postalCode: a.postalCode,
    line1: a.line1,
    line2: a.line2,
    phone: a.phone,
  };
  const limits = {
    name: 120,
    country: 2,
    region: 120,
    city: 120,
    postalCode: 32,
    line1: 500,
    line2: 500,
    phone: 40,
  };
  if (!identityValid)
    return (
      <p role="alert">
        {message || t.loading} <a href={`/${locale}/checkout`}>{t.refresh}</a>
      </p>
    );
  return (
    <>
      {!data?.orderingEnabled && <p>{t.unavailable}</p>}
      {!userId && (
        <p>
          <a
            className="orders-action"
            href={`/${locale}/login?next=${encodeURIComponent(`/${locale}/checkout`)}`}
          >
            {t.signIn}
          </a>
        </p>
      )}
      <section className="orders-card">
        <ul>
          {rows.map(({key, id, quantity, offer}) => (
            <li key={key}>
              {offer?.name || (id ? cms.snapshot.products[id].name : t.item)} × {quantity}{" "}
              {offer && `${prices("msrp")} ${
                orderMoney(
                  offer.unitMinor * quantity,
                  offer.currency,
                  locale,
                )}`}
              {!offer && (data?.orderingEnabled || id === "ola-go") && (
                <p role="alert">
                  {id === "ola-go" ? t.go : t.unsupported}
                </p>
              )}
            </li>
          ))}
        </ul>
        {!rows.length && <p>{t.empty}</p>}
        {currencies.size > 1 && <p role="alert">{t.mixed}</p>}
        {!blocked && (
          <p>
            {prices("msrp")} · {t.subtotal}:{" "}
            {orderMoney(subtotal, rows[0].offer!.currency, locale)}
          </p>
        )}
        <p>{t.unknown}</p>
        <a href={`/${locale}/products`}>{a.help}</a>
      </section>
      {saved && <p role="status">{t.locked}</p>}
      <form method="POST" onSubmit={submit} className="orders-card">
        <fieldset disabled={pending || !!saved || !userId}>
          <legend>{a.address}</legend>
          {(Object.keys(labels) as (keyof ShippingAddress)[]).map((key) => (
            <label key={key}>
              {labels[key]}
              {key === "line1" || key === "line2" ? (
                <textarea
                  name={key}
                  maxLength={limits[key]}
                  required={key === "line1"}
                  value={address[key]}
                  onChange={(e) =>
                    setAddress({ ...address, [key]: e.target.value })
                  }
                />
              ) : (
                <input
                  name={key}
                  maxLength={limits[key]}
                  required={["name", "country", "city"].includes(key)}
                  value={address[key]}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      [key]:
                        key === "country"
                          ? e.target.value.toUpperCase()
                          : e.target.value,
                    })
                  }
                />
              )}
            </label>
          ))}
        </fieldset>
        {terms && (
          <details className="orders-terms">
            <summary>{t.terms}</summary>
            <p>
              {t.version}: {data!.terms!.releaseId}
            </p>
            <p>{terms.eyebrow}</p>
            <h2>{terms.terms.title}</h2>
            <p>{terms.terms.intro}</p>
            <aside role="note">{terms.draft}</aside>
            {(
              ["p1", "h1", "p2", "h2", "p3", "h3", "p4", "h4", "p5"] as const
            ).map((key) =>
              key.startsWith("h") ? (
                <h3 key={key}>{terms.terms[key]}</h3>
              ) : (
                <p key={key}>{terms.terms[key]}</p>
              ),
            )}
            <p>{terms.shipping}</p>
            <p>{terms.returns}</p>
            <p>{terms.warranty}</p>
          </details>
        )}
        <label className="orders-check">
          <input
            type="checkbox"
            checked={accepted}
            disabled={pending || !!saved || !catalogFresh}
            required
            onChange={(e) => setAccepted(e.target.checked)}
          />
          {t.accept}
        </label>
        <p role="alert" aria-live="polite">
          {message}
        </p>
        <button
          disabled={
            !ready ||
            storageFault ||
            closed ||
            !cart.ready ||
            pending ||
            !userId ||
            (!saved && (!available || !accepted))
          }
        >
          {pending ? t.pending : saved ? t.retry : t.submit}
        </button>
      </form>
    </>
  );
}
