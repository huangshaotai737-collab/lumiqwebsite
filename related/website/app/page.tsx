import {mediaFieldFor} from "@/lib/content/adapter";
import {readContentAdapter} from "@/lib/content/server-adapter";
import Heading from "@/components/Heading";
import Image from "@/components/home/HomeImage";
import { getTranslations, getLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import {friendsProduct} from "@/lib/friends";
import { type ProductId } from "@/lib/products";
import HomeBackgrounds from "@/components/home/HomeBackgrounds";
import HomeMotion from "@/components/home/HomeMotion";
import HomeGlassProducts from "@/components/home/HomeGlassProducts";
import HomeFilms from "@/components/home/HomeFilms";
import HomeExperiences from "@/components/home/HomeExperiences";
import HomeWaitlist from "@/components/home/HomeWaitlist";
import HomeFamily from "@/components/home/HomeFamily";
import "./homepage.css";
import "./opening-video.css";
import "./home-floors-3-4.css";
import "./home-films.css";
import "./home-ending.css";
import "./home-immersive.css";
import "./home-anchored.css";
import "./home-typography.css";
import "./home-pearl-background.css";
import "./home-brand-review.css";
import "./responsive-layout.css";
import "./home-safety-principles.css";
import "./home-reference-layout.css";
import {brandArtwork} from "@/components/home/homeMediaSources";

type CollectionId = ProductId | "friends";
const collection: CollectionId[] = ["tablet", "friends", "ola", "ola-go", "nest", "print"];
const artwork: Record<CollectionId, string> = {
  tablet: "home-products-refined-20260907/tablet-pair",
  ola: "home-products-refined-20260907/ola-original-transparent",
  "ola-go": "home-interactive/go",
  nest: "home-products-20260907/nest15-angle-confirmed",
  print: "home-interactive/print",
  friends: "companions-20261205/six-friends",
};
const principles = [
  { key: "children", icon: ShieldCheck, href: "/legal/child-safety" },
  { key: "privacy", icon: LockKeyhole, href: "/legal/privacy" },
  { key: "parents", icon: SlidersHorizontal, href: "/legal/child-safety" },
  { key: "responsible", icon: HeartHandshake, href: "/legal/child-safety" },
] as const;

export default async function Home() {
  const cms = await readContentAdapter();
  const t = await getTranslations("HomeRefresh");
  const locale = await getLocale();
  const discovery = await getTranslations("BrandDiscovery");
  const friends = await getTranslations("BrandFriendsCard");
  const collectionCards = collection.map(id => {
    const isFriends = id === "friends";
    return {
      id, name: isFriends ? friends("name") : t(`products.${id}.name`),
      type: isFriends ? discovery("friendsType") : t(`products.${id}.type`),
      body: isFriends ? discovery("friendsBody") : t(`products.${id}.body`),
      action: discovery(`actions.${id}`),
      href: isFriends ? friendsProduct.href : cms.snapshot.products[id].href,
      image: cms.url("/assets/" + artwork[id] + ".webp"),
      typePath: `messages.${locale}.${isFriends ? "BrandDiscovery.friendsType" : "HomeRefresh.products." + id + ".type"}`,
      bodyPath: `messages.${locale}.${isFriends ? "BrandDiscovery.friendsBody" : "HomeRefresh.products." + id + ".body"}`,
      namePath: `messages.${locale}.${isFriends ? "BrandFriendsCard.name" : "HomeRefresh.products." + id + ".name"}`,
    };
  });
  return (
    <HomeMotion>
      <HomeBackgrounds />
      <div className="lh-opening">
        <div className="lh-opening-stage">
          <div className="lh-video-track" aria-hidden="true">
            <div className="lh-video-layer">
              <div className="lh-opening-film">
                <div className="lh-video-start-poster" />
                <div className="lh-video-end-poster" />
                <video
                  className="lh-opening-video"
                  muted
                  playsInline
                  preload="none"
                  tabIndex={-1}
                />
              </div>
            </div>
          </div>
          <div
            className="lh-atmosphere lh-opening-atmosphere"
            aria-hidden="true"
          />
          <section
            id="top"
            className="lh-hero"
            aria-labelledby="hero-title"
            data-home-section
          >
            <div className="lh-board-art" role="img" aria-label={t("heroAlt")} data-cms-path={mediaFieldFor("/assets/home-video/ola-scroll-v16-start-20260909.webp")} />
            <div className="lh-mobile-hero-art" role="img" aria-label={t("heroAlt")}>
                <Image
                  wideSource={cms.url("/assets/home-video/ola-scroll-v16-start-20260909.webp")}
                  src={cms.url("/assets/mobile-backgrounds-20260914/hero-unified.webp")}
                  alt=""
                  fill
                  sizes="(max-width: 1199px) 100vw, 1px"
              quality={75}
                  priority
                  fetchPriority="high"
                />
            </div>
            <div className="lh-wrap lh-hero-layout">
              <div className="lh-hero-copy">
                <p className="lh-eyebrow">
                  <span className="lh-dot" /> {cms.text("field_595c7b9755eb3c39")}</p>
                <Heading as="h1" preservePunctuation id="hero-title" data-cms-path={`messages.${locale}.HomeRefresh.hero1 messages.${locale}.HomeRefresh.hero2 messages.${locale}.HomeRefresh.hero3`}>
                  <span className="lh-hero-line" data-cms-path={`messages.${locale}.HomeRefresh.hero1`}>{t("hero1")}</span>
                  {t("hero2") && <span className="lh-hero-line" data-cms-path={`messages.${locale}.HomeRefresh.hero2`}>{t("hero2")}</span>}
                  <span className="lh-hero-line lh-hero-accent" data-cms-path={`messages.${locale}.HomeRefresh.hero3`}>{t("hero3")}</span>
                </Heading>
                <p className="lh-lead">{t("heroBody")}</p>
                <div className="lh-actions">
                  <a href="#products" className="lh-button">
                    {t("discover")}
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section
            id="ola"
            className="lh-ola"
            aria-labelledby="ola-title"
            data-home-section
          >
            <div className="lh-board-art" role="img" aria-label={cms.value("media.asset_38c045ee1dd24e31.alt")} data-cms-path={mediaFieldFor("/assets/home-video/ola-scroll-v16-end-20260909.webp")} />
            <div className="lh-wrap lh-ola-layout">
              <div className="lh-ola-copy" data-home-reveal>
                <p className="lh-eyebrow">{t("olaKicker")}</p>
                <Heading as="h2" preservePunctuation id="ola-title">
                  {t("brandTitle")}
                  <br />
                  <span className="lh-muted">{t("brandAccent")}</span>
                </Heading>
                <p className="lh-lead">{t("brandBody")}</p>
                <Link prefetch={false} className="lh-text-link" href="/products">
                  {t("meetOla")}
                  <ArrowRight size={18} />
                </Link>
              </div>
              <div className="lh-mobile-ola-art">
                <Image
                  wideSource={cms.url("/assets/home-video/ola-scroll-v16-end-20260909.webp")}
                  src={cms.url("/assets/mobile-backgrounds-20260914/ola-go-ui.webp")}
                  alt={cms.value("media.asset_38c045ee1dd24e31.alt")}
                  width={941}
                  height={1672}
                  sizes="(max-width: 1199px) 100vw, 1px"
                  unoptimized
                />
              </div>
              <div className="lh-rhythm-cards">
                {(["learn", "connect", "care"] as const).map((key) => {
                  const photo = `/assets/home-collection-20261207/${locale}-${key}.webp`;
                  const field = mediaFieldFor(photo);
                  return (
                  <article
                    className={"lh-rhythm-card lh-rhythm-" + key}
                    key={key}
                  >
                    <div className="lh-rhythm-photo" data-cms-path={field}>
                      <Image
                        src={cms.url(photo)}
                        unoptimized
                        alt={t(`rhythms.${key}.alt`)}
                        fill
                        loading="eager"
                        sizes="(max-width: 520px) 42vw, (max-width: 1199px) 28vw, 320px"
                      />
                    </div>
                    <div className="lh-rhythm-copy">
                      <Heading as="h3">{t(`rhythms.${key}.title`)}</Heading>
                      <p>{t(`rhythms.${key}.body`)}</p>
                    </div>
                  </article>
                );})}
              </div>
            </div>
          </section>
        </div>
      </div>
      <section
        id="products"
        className="lh-products"
        aria-labelledby="products-title"
        data-home-section
      >
        <div className="lh-products-stage">
          <div className="lh-products-heading">
            <Heading as="h2" id="products-title">{t("productsHeading")}</Heading>
            <p data-cms-path={`messages.${locale}.HomeRefresh.collectionBody`}>{t("collectionBody")}</p>
          </div>
          <HomeGlassProducts products={collectionCards} />
          <div className="lh-products-carousel">
          <div className="lh-products-viewport" id="home-products-rail">
            <div className="lh-products-track">
              {collectionCards.map(({id, name, type, body, image, href, action, namePath, typePath, bodyPath}) => (
                <div
                  className={"lh-product-slot lh-product-slot-" + id}
                  key={id}
                >
                  <Link
                    prefetch={false}
                    href={href}
                    className={"lh-product lh-product-" + id}
                  >
                    <div className="lh-product-art">
                      <div className="lh-product-float">
                        <Image
                          src={
                            image
                          }
                          alt={name}
                          unoptimized={id === "friends"}
                          fill
                          style={{objectFit: "contain"}}
                          loading="eager"
                          sizes="(max-width: 520px) 78vw, 440px"
                          quality={90}
                        />
                      </div>
                    </div>
                    <div className="lh-product-copy">
                      <span className="lh-product-type" data-cms-path={typePath}>
                        {type}
                      </span>
                      <Heading as="h3" data-cms-path={namePath}>{name}</Heading>
                      <p data-cms-path={bodyPath}>{body}</p>
                    </div>
                    <span className="lh-product-bottom">
                      <span data-cms-path={`messages.${locale}.BrandDiscovery.actions.${id}`}>{action}</span>
                      <span className="lh-product-arrow">
                        <ArrowUpRight size={19} />
                      </span>
                    </span>
                  </Link>
                  <div className="lh-product-reflection" aria-hidden="true" inert>
                    <div className={"lh-product lh-product-" + id}>
                    <div className="lh-product-art">
                      <div className="lh-product-float">
                        <Image
                          src={
                            image
                          }
                          alt=""
                          unoptimized={id === "friends"}
                          fill
                          style={{objectFit: "contain"}}
                          sizes="(max-width: 520px) 78vw, 440px"
                          quality={90}
                        />
                      </div>
                    </div>
                    <div className="lh-product-copy">
                      <span className="lh-product-type">
                        {type}
                      </span>
                      <div className="lh-reflection-title">{name}</div>
                      <p>{body}</p>
                    </div>
                    <span className="lh-product-bottom">
                      <span>{action}</span>
                      <span className="lh-product-arrow">
                        <ArrowUpRight size={19} />
                      </span>
                    </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lh-products-footer">
            <p className="lh-products-hint">
              <span className="lh-products-scroll-hint">
                {t("productsScroll")}
              </span>
              <span className="lh-products-swipe-hint">
                {t("productsSwipe")}
              </span>
            </p>
            <div className="lh-products-progress" aria-hidden="true">
              <span />
            </div>
            <div className="lh-products-controls">
              <button
                type="button"
                data-products-previous
                aria-label={t("productsPrevious")}
                aria-controls="home-products-rail"
              >
                <ArrowLeft size={20} />
              </button>
              <span className="lh-products-count" aria-live="polite" aria-atomic="true">
                <strong data-products-current>{cms.text("field_656dc81182778885")}</strong> {cms.text("field_a899a31fb0b3e230")}{String(collection.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                data-products-next
                aria-label={t("productsNext")}
                aria-controls="home-products-rail"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          </div>
        </div>
      </section>
      <section id="films" className="lh-films-section" aria-labelledby="films-title" data-home-section>
        <HomeFilms />
      </section>
      <section
        id="experiences"
        className="lh-experiences lh-room-section"
        aria-labelledby="experiences-title"
        data-home-section
      >
        <HomeExperiences />
      </section>
      <section
        id="family"
        className="lh-family lh-section"
        aria-labelledby="family-title"
        data-home-section
      >
        <div className="lh-family-scroll">
          <div className="lh-family-anchor">
            <div className="lh-wrap lh-family-heading">
              <div>
                <p className="lh-eyebrow">{t("familyKicker")}</p>
                <Heading as="h2" id="family-title">
                  {t("familyTitle")}
                  <br />
                  <span className="lh-muted">{t("familyAccent")}</span>
                </Heading>
              </div>
              <div className="lh-section-intro">
                <p>{t("familyBody")}</p>
                <Link prefetch={false} href="/story#brand-film" className="lh-text-link">
                  {t("ourStory")}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <HomeFamily />
          </div>
        </div>
      </section>
      <section
        id="safety"
        className="lh-safety lh-section"
        aria-labelledby="safety-title"
        data-home-section
      >
        <div className="lh-trust-scroll">
          <div className="lh-trust-room">
            <div className="lh-safety-photo" data-cms-path={mediaFieldFor("/assets/home-safety-20261002/story-world-family.jpg")}>
              <Image
                wideSource={brandArtwork(cms, "/assets/home-safety-20261002/story-world-family.jpg", "story-world")}
                src={cms.url("/assets/home-safety-20261002/story-world-family.jpg")}
                className="lh-safety-story-world"
                alt={t("trustAlt")}
                fill
                quality={90}
                sizes="100vw"
              />
            </div>
            <div className="lh-wrap lh-safety-copy">
              <p className="lh-eyebrow">{t("safetyKicker")}</p>
              <Heading as="h2" preservePunctuation id="safety-title">
                {t("safetyTitle")}
                <br />
                <span className="lh-muted">{t("safetyAccent")}</span>
              </Heading>
            </div>
            <div className="lh-wrap lh-trust-notes">
              <div className="lh-principles">
                {principles.map(({ key, icon: Icon, href }) => (
                  <Link
                    prefetch={false}
                    href={href}
                    key={key}
                    className="lh-principle"
                  >
                    <span className="lh-principle-top" aria-hidden="true">
                      <Icon size={44} strokeWidth={1.6} />
                    </span>
                    <Heading as="h3" preservePunctuation>{t(`trust.${key}.title`)}</Heading>
                    <p>
                      {t(`trust.${key}.body`)}
                      <span className="lh-principle-sheen" aria-hidden="true">
                        {t(`trust.${key}.body`)}
                      </span>
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="join"
        className="lh-join lh-section"
        aria-labelledby="join-title"
        data-home-section
      >
        <div className="lh-join-art" aria-hidden="true">
          <Image
            src={cms.url("/assets/home-anchored-2026-09-07/join-crystal.webp")}
            alt=""
            fill
            quality={90}
            sizes="(max-width: 767px) 1200px, 100vw"
          />
        </div>
        <div className="lh-wrap lh-join-layout">
          <div className="lh-join-copy" data-home-reveal>
            <p className="lh-eyebrow">{t("joinKicker")}</p>
            <Heading as="h2" id="join-title">
              {t("joinTitle")}
              <br />
              <span className="lh-muted">{t("joinAccent")}</span>
            </Heading>
            <p className="lh-lead">{t("joinBody")}</p>
          </div>
          <HomeWaitlist />
        </div>
      </section>
    </HomeMotion>
  );
}
