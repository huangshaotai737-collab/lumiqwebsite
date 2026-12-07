"use client";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {brandArtwork} from "./homeMediaSources";
import {mediaFieldFor} from "@/lib/content/adapter";
import {ArrowRight} from "lucide-react";
import {friendsProduct} from "@/lib/friends";
import Heading from "@/components/Heading";

import Image from "@/components/home/HomeImage";
import { useTranslations } from "next-intl";
import { useState, type CSSProperties } from "react";
import { Link } from "@/i18n/navigation";

// 产品、预合成光晕与短连接线共用同一背景坐标，缩放时保持比例。
const products = [
  { id: "tablet", x: 33.2, y: 15.5, compactX: 40, compactY: 18, tx: 47, ty: 45 },
  { id: "ola", x: 56.1, y: 15.1, compactX: 62, compactY: 18, tx: 65, ty: 42 },
  { id: "nest", x: 82.8, y: 15.8, compactX: 84, compactY: 18, tx: 81, ty: 44 },
  { id: "print", x: 33.1, y: 81, compactX: 40, compactY: 81, tx: 48, ty: 65 },
  { id: "ola-go", x: 56, y: 81.4, compactX: 62, compactY: 81, tx: 65, ty: 69 },
  { id: "friends", x: 82.3, y: 81.1, compactX: 84, compactY: 81, tx: 80, ty: 66 },
] as const;

export default function HomeExperiences() {
  const cms = useContentAdapter();
  const t = useTranslations("HomeRefresh");
  const discovery = useTranslations("BrandDiscovery");
  const card = useTranslations("BrandFriendsCard");
  const points = products.map(point => {
    const {id} = point;
    const isFriends = id === "friends";
    const original = isFriends ? "/assets/companions-20261205/six-friends.webp" : `/assets/home-premium-20260907/${id}-halo.webp`;
    return {...point, original, boardImage: brandArtwork(cms, original, `room-${id}`),
      href: isFriends ? friendsProduct.href : cms.snapshot.products[id].href,
      name: isFriends ? card("name") : t(`products.${id}.name`),
      title: isFriends ? discovery("friendsLabel") : t(`roomLabels.${id}.title`),
      caption: isFriends ? discovery("friendsCaption") : t(`roomLabels.${id}.subtitle`),
      titlePath: `messages.${cms.locale}.${isFriends ? "BrandDiscovery.friendsLabel" : "HomeRefresh.roomLabels." + id + ".title"}`,
      captionPath: `messages.${cms.locale}.${isFriends ? "BrandDiscovery.friendsCaption" : "HomeRefresh.roomLabels." + id + ".subtitle"}`,
      image: isFriends ? cms.url("/assets/companions-20261205/six-friends.webp") : cms.url(`/assets/home-premium-20260907/${id}-halo.webp`),
    };
  });
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="lh-room-layout">
      <div className="lh-room-heading" data-home-reveal>
        <Heading as="h2" preservePunctuation id="experiences-title">{t("roomHeading.line1")}<br />{t("roomHeading.line2")}<br />{t("roomHeading.line3")}</Heading>
        {t("experienceBody") && <p className="lh-room-intro" data-cms-path={`messages.${cms.locale}.HomeRefresh.experienceBody`}>{t("experienceBody")}</p>}
        <Link prefetch={false} className="lh-text-link lh-room-cta" href="/products"><span data-cms-path={`messages.${cms.locale}.BrandDiscovery.roomCta`}>{discovery("roomCta")}</span><ArrowRight size={18} /></Link>
      </div>
      <div className="lh-room-map">
        <div className="lh-room-canvas">
          <div className="lh-room-background" data-cms-path={mediaFieldFor("/assets/home-rooms-20260907/room-full-4k.webp")}>
            <Image wideMinWidth={1200} wideSource={brandArtwork(cms, "/assets/home-rooms-20260907/room-full-4k.webp", "family-room")} src={cms.url("/assets/home-rooms-20260907/room-full-4k.webp")} alt={t("houseAlt")} fill sizes="(max-width: 1199px) 154vw, (min-width: 1920px) 1920px, 100vw" quality={95} />
          </div>
          <svg className="lh-room-lines" viewBox="0 0 1000 562.5" aria-hidden="true">
            <defs>
              {products.map(({id,x,y,tx,ty}) => (
                <linearGradient key={id} id={`room-light-${id}`} gradientUnits="userSpaceOnUse" x1={x*10} y1={y*5.625} x2={tx*10} y2={ty*5.625}>
                  <stop offset="0" stopColor="white" stopOpacity="0" />
                  <stop offset=".36" stopColor="white" stopOpacity=".9" />
                  <stop offset="1" stopColor="#d6eaff" stopOpacity="0" />
                </linearGradient>
              ))}
            </defs>
            {products.map(({id,x,y,tx,ty}) => (
              <g key={id} data-active={active === id}>
                <path className="lh-room-beam" stroke={`url(#room-light-${id})`} d={`M ${x*10} ${y*5.625} L ${tx*10} ${ty*5.625}`} />
                <path stroke={`url(#room-light-${id})`} d={`M ${x*10} ${y*5.625} L ${tx*10} ${ty*5.625}`} />
              </g>
            ))}
          </svg>
          <div className="lh-room-products" role="group" aria-label={t("roomExplore")}>
            {points.map(({id,x,y,compactX,compactY,href,name,title,caption,titlePath,captionPath,image,original,boardImage}) => (
              <Link prefetch={false} key={id} href={href} className={`lh-room-product lh-room-product-${id}`}
                style={{"--room-x":`${x}%`,"--room-y":`${y}%`, "--compact-x":`${compactX}%`, "--compact-y":`${compactY}%`} as CSSProperties}
                aria-label={`${name} · ${title}. ${caption}`}
                onMouseEnter={()=>setActive(id)} onMouseLeave={()=>setActive(null)} onFocus={()=>setActive(id)} onBlur={()=>setActive(null)}>
                <span className="lh-room-product-art" data-cms-path={mediaFieldFor(original)}>
                  <Image src={image} wideSource={boardImage} wideMinWidth={1200} unoptimized={id === "friends"} alt="" fill sizes="(max-width: 767px) 94px, (max-width: 1199px) 130px, 190px" quality={95} />
                </span>
                <span className="lh-room-label"><span data-cms-path={titlePath}>{title}</span><small data-cms-path={captionPath}>{caption}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="lh-room-mobile-links" aria-label={t("roomExplore")}>
        {points.map(({id,href,name,title,caption,titlePath,captionPath}) => (
          <Link prefetch={false} href={href} key={id}>
            <strong>{name}</strong>
            <span data-cms-path={titlePath}>{title}</span><span data-cms-path={captionPath}>{caption}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
