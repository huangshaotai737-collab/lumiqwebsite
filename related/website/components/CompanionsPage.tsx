"use client";

import Image from "next/image";
import {useLocale, useTranslations} from "next-intl";
import ContentLines from "@/components/content/ContentLines";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {friendsImages} from "@/lib/generated/platform/brand-friends-media";

const characters = ["lumi", "nini", "nana", "kabi", "brave", "bobo"] as const;
const features = [
  {id: "care", className: "feature care", screens: ["feed", "home"]},
  {id: "play", className: "feature reverse play", screens: ["ball", "bubble", "hide-found"]},
  {id: "home", className: "feature home", screens: ["decorate", "hide"]},
] as const;
const memories = [{id: "preferences", symbol: "✧"}, {id: "moments", symbol: "♡"}, {id: "privacy", symbol: "∞"}];

function Illustration({name, alt, className}: {name:keyof typeof friendsImages; alt:string; className?:string}) {
  const cms = useContentAdapter();
  const image = friendsImages[name];
  const slot = cms.slot(image.id);
  if (slot.hidden) return null;
  return <Image data-cms-path={`media.${image.id}.assetId`} className={className} src={slot.url}
    alt={slot.alt === image.alt ? alt : slot.alt} width={image.width} height={image.height} unoptimized loading="lazy"/>;
}

export default function CompanionsPage() {
  const locale = useLocale();
  const t = useTranslations("BrandFriends");
  const path = (key:string) => `messages.${locale}.BrandFriends.${key}`;
  const field = (key:string) => ({"data-cms-path": path(key), children: t(key)});
  const heading = (key:string) => <>
    <span className="eyebrow" {...field(`${key}.eyebrow`)}/>
    <h2 {...field(`${key}.title`)}/>
    <p {...field(`${key}.body`)}/>
  </>;

  return (
    <main id="lumiq-companions" className="companions-page">
      <div>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow" {...field("hero.eyebrow")}/>
            <h1 data-cms-path={path("hero.title")}><ContentLines text={t("hero.title")}/></h1>
            <p {...field("hero.body")}/>
            <span className="signature" {...field("signature")}/>
          </div>
          <div className="hero-art">{characters.map(id => <Illustration key={id} name={id} alt={t(`characters.${id}.name`)}/>)}</div>
        </section>

        <section className="section companions">
          <div className="heading">{heading("friends")}</div>
          <div className="cards">{characters.map(id => {
            const key = `characters.${id}`;
            return <article className="character" key={id}>
              <Illustration name={id} alt={t(`${key}.name`)}/>
              <div>
                <small {...field(`${key}.core`)}/>
                <h3 {...field(`${key}.name`)}/>
                <p className="quote" data-cms-path={path(`${key}.quote`)}>{`“${t(`${key}.quote`)}”`}</p>
                <p className="person" {...field(`${key}.person`)}/>
                <span className="world-name" {...field(`${key}.world`)}/>
              </div>
            </article>;
          })}</div>
        </section>

        <section className="world">
          <div className="heading">{heading("world")}</div>
          <Illustration name="world" className="world-art" alt={t("world.alt")}/>
          <div className="islands">{characters.map(id => <article key={id}>
            <h3 {...field(`characters.${id}.world`)}/>
            <p {...field(`characters.${id}.places`)}/>
          </article>)}</div>
        </section>

        <section className="section app-intro">
          <div className="heading">{heading("app")}<span className="concept" {...field("app.concept")}/></div>
          {features.map(({id, className, screens}) => <div className={className} key={id}>
            <div className="feature-copy">{heading(`features.${id}`)}</div>
            <div className={`screens ${screens.length === 3 ? "three" : "two"}`}>
              {screens.map(name => {
                const key = `screens.${name}`;
                return <figure key={name}>
                  <Illustration name={name} alt={t(key)}/>
                  <figcaption {...field(key)}/>
                </figure>;
              })}
            </div>
          </div>)}
        </section>

        <section className="memory">
          <div className="heading">{heading("memory")}</div>
          <div className="memory-grid">{memories.map(({id, symbol}) => <div key={id}>{symbol}
            <h3 {...field(`memory.${id}.title`)}/><p {...field(`memory.${id}.body`)}/>
          </div>)}</div>
        </section>

        <section className="closing">
          <span className="eyebrow" {...field("closing.eyebrow")}/>
          <h2 {...field("closing.title")}/><p {...field("signature")}/>
        </section>
      </div>
      <p className="companions-disclaimer" {...field("disclaimer")}/>
    </main>
  );
}
