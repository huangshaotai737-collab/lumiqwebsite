import {readContentAdapter} from "@/lib/content/server-adapter";
import Heading from "@/components/Heading";
import Image from "@/components/content/ContentImage";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import RevealObserver from "@/components/RevealObserver";
import StoryHeroVideo from "@/components/StoryHeroVideo";

export default async function StoryPage() {
  const cms = await readContentAdapter();
  const t = await getTranslations("Story");
  const principles = [1, 2, 3, 4].map((i) => ({
    n: `0${i}`,
    title: t(`p${i}Title`),
    body: t(`p${i}Body`),
  }));
  const years = [cms.text("field_dc11cabae4312bcd"), cms.text("field_1fc4604260fe5b69"), cms.text("field_2739b97c8be23bf8")];
  const milestones = years.map((year, i) => ({
    year,
    title: t(`m${i + 2}Title`),
    body: t(`m${i + 2}Body`),
  }));
  const collection = [
    cms.snapshot.products.tablet,
    cms.snapshot.products.ola,
    cms.snapshot.products.print,
    cms.snapshot.products.nest,
  ];

  return (
    <main className="editorial-page story-page">
      <RevealObserver />

      <section className="container story-hero">
        <div className="story-hero-copy reveal">
          <span className="kicker">{t("eyebrow")}</span>
          <Heading as="h1" className="serif" data-cms-path={`messages.${cms.locale}.Story.titleBefore messages.${cms.locale}.Story.titleEm`}>
            <span data-cms-path={`messages.${cms.locale}.Story.titleBefore`}>{t("titleBefore")}</span> <em data-cms-path={`messages.${cms.locale}.Story.titleEm`}>{t("titleEm")}</em>
          </Heading>
          <p>{t("origin1")}</p>
        </div>

        <StoryHeroVideo
          inlineOnly
          mediaSlots={{video:"asset_3f0e57544d2610e7",poster:"asset_c5465b6816a75f09"}}
          eyebrow={t("principlesEyebrow")}
          label={t("heroVideoLabel")}
          playLabel={t("heroVideoPlay")}
          poster={cms.url("/assets/western-scenes-20260908/lumiq-story-family-v3.webp")}
          quote={t("quote")}
          src={cms.url("/assets/story/lumiq-brand-film.mp4")}
        />
      </section>

      <section className="container story-origin reveal">
        <div className="story-section-label">
          <span>{cms.text("field_2c27e6c9d0a3a5b1")}</span>
          <p>{t("eyebrow")}</p>
        </div>
        <div className="story-origin-copy">
          <p>{t("origin2")}</p>
          <p>{t("origin3")}</p>
        </div>
      </section>

      <section className="story-principles">
        <div className="container">
          <div className="story-section-head reveal">
            <div>
              <span className="kicker">{t("principlesEyebrow")}</span>
              <Heading as="h2" className="serif">{t("principlesTitle")}</Heading>
            </div>
          </div>
          <div className="story-principle-grid">
            {principles.map((principle) => (
              <article key={principle.n} className="story-principle reveal">
                <span className="story-principle-num serif">
                  {principle.n}
                </span>
                <Heading as="h3" className="serif">{principle.title}</Heading>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-quote-band reveal">
        <div className="container">
          <span aria-hidden="true">{cms.text("field_88472b6b27cb174f")}</span>
          <blockquote className="serif">{t("quote")}</blockquote>
          <cite>{t("quoteSource")}</cite>
        </div>
      </section>

      <section className="container story-timeline">
        <div className="story-section-head reveal">
          <div>
            <span className="kicker">{t("timelineEyebrow")}</span>
            <Heading as="h2" className="serif">{t("timelineTitle")}</Heading>
          </div>
        </div>
        <ol className="story-timeline-grid">
          {milestones.map((milestone) => (
            <li key={milestone.year} className="story-milestone reveal">
              <span className="story-milestone-year serif">
                {milestone.year}
              </span>
              <Heading as="h3">{milestone.title}</Heading>
              <p>{milestone.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="story-future reveal">
        <div className="container story-future-grid">
          <div className="story-future-copy">
            <span className="kicker">{t("futureEyebrow")}</span>
            <Heading as="h2" className="serif">{t("futureTitle")}</Heading>
            <p>{t("future1")}</p>
            <p>{t("future2")}</p>
            <Link href="/products" className="btn btn-navy story-cta">
              {t("cta")}
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden />
            </Link>
          </div>
          <div className="story-collection" aria-label={t("cta")}>
            {collection.map((product) => (
              <Link href={product.href} key={product.id}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={540}
                  height={540}
                  sizes="(max-width: 760px) 42vw, (max-width: 1100px) 36vw, 280px"
                />
                <span>{product.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .story-page {
          padding-top: 7rem;
          color: var(--ink);
          background-color: #fbfbfe;
        }
        .story-page .container { max-width: 1240px; }
        .story-page .story-hero { padding: 4.5rem 2rem 0; }
        .story-hero-copy { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(280px, .65fr); gap: 3rem 5rem; align-items: end; margin-bottom: 3.5rem; }
        .story-hero-copy .kicker { grid-column: 1 / -1; }
        .story-hero-copy h1 { font-size: clamp(3rem, 6.6vw, 6.25rem); line-height: .98; letter-spacing: -.035em; margin: 0; max-width: 920px; }
        .story-hero-copy h1 em { display: block; color: var(--gold); font-size: .68em; line-height: 1.08; margin-top: .18em; }
        .story-hero-copy > p { margin: 0 0 .35rem; color: var(--ink-2); font-size: clamp(1rem, 1.35vw, 1.2rem); line-height: 1.75; }
        .story-hero-media { position: relative; aspect-ratio: 16 / 9; margin: 0; overflow: hidden; border: 1px solid rgba(20, 20, 20, .08); border-radius: 28px; background: #111827; box-shadow: 0 30px 80px rgba(24, 18, 10, .14); }
        .story-page #brand-film {
          width: min(100%, 1060px, 110vh);
          width: min(100%, 1060px, 110svh);
          margin-inline: auto;
          isolation: isolate;
          scroll-margin-top: 6rem;
        }
        .story-page #brand-film video {
          position: absolute; inset: 0;
          display: block; width: 100%; height: 100%; object-fit: contain;
        }
        .story-page #brand-film video::-webkit-media-controls-fullscreen-button { display: none; }
        .story-hero-media::after { content: ""; position: absolute; inset: 55% 0 0; background: linear-gradient(180deg, transparent, rgba(2, 6, 18, .72)); opacity: 1; pointer-events: none; transition: opacity .25s ease; }
        .story-hero-media[data-playing]::after { opacity: 0; }
        .story-video-play { position: absolute; z-index: 2; top: 50%; left: 50%; display: grid; width: 64px; height: 64px; padding: 0; place-items: center; border: 1px solid rgba(255,255,255,.72); border-radius: 50%; color: #071020; background: rgba(255,255,255,.9); box-shadow: 0 12px 36px rgba(2,6,18,.24); backdrop-filter: blur(10px); cursor: pointer; transform: translate(-50%, -50%); transition: transform .25s cubic-bezier(.22, 1, .36, 1), background .25s ease; }
        .story-video-play:hover { background: #fff; transform: translate(-50%, -50%) scale(1.06); }
        .story-video-play:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
        .story-video-play svg { margin-left: 3px; }
        .story-hero-media figcaption { position: absolute; z-index: 1; right: clamp(1.25rem, 3vw, 2.75rem); bottom: clamp(1.25rem, 3vw, 2.5rem); left: clamp(1.25rem, 3vw, 2.75rem); display: flex; align-items: end; justify-content: space-between; gap: 2rem; color: #fff; }
        .story-hero-media figcaption span { font-size: .7rem; letter-spacing: .18em; text-transform: uppercase; color: rgba(255,255,255,.72); }
        .story-hero-media figcaption strong { max-width: 640px; text-align: right; font-family: var(--font-serif); font-size: clamp(1.15rem, 2vw, 1.85rem); font-weight: 500; line-height: 1.25; }

        .story-page .story-origin { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(1.5rem, 2.5vw, 2.25rem); padding: clamp(4rem, 5vw, 5rem) 2rem; }
        .story-section-label { display: flex; align-items: center; gap: 1rem; color: var(--ink-3); }
        .story-section-label::after { content: ""; flex: 1; height: 1px; margin-left: 1rem; background: var(--border-h); }
        .story-section-label span { color: var(--gold); font-family: var(--font-serif); }
        .story-section-label p { margin: 0; font-size: .75rem; letter-spacing: .16em; text-transform: uppercase; }
        .story-origin-copy { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2rem, 5vw, 4.5rem); }
        .story-origin-copy p { margin: 0; color: var(--ink-2); font-size: clamp(1rem, 1.05vw, 1.125rem); line-height: 1.65; }

        .story-page .story-principles { padding: clamp(6rem, 8vw, 8rem) 0; background: transparent; }
        .story-section-head { display: flex; align-items: end; justify-content: space-between; gap: 3rem; margin-bottom: 3.5rem; }
        .story-section-head h2 { margin: .8rem 0 0; max-width: 700px; font-size: clamp(2.25rem, 4.5vw, 4rem); line-height: 1.04; letter-spacing: -.025em; }
        .story-section-head > p { max-width: 430px; margin: 0; color: var(--ink-3); line-height: 1.7; }
        .story-principle-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border: 1px solid rgba(20,20,20,.09); border-radius: 24px; overflow: hidden; background: rgba(255,255,255,.64); }
        .story-principle { min-height: 280px; padding: clamp(2rem, 4vw, 3.25rem); border-right: 1px solid rgba(20,20,20,.08); border-bottom: 1px solid rgba(20,20,20,.08); transition: background .3s ease; }
        .story-principle:nth-child(even) { border-right: 0; }
        .story-principle:nth-last-child(-n+2) { border-bottom: 0; }
        .story-principle:hover { background: #fff; }
        .story-principle-num { display: block; margin-bottom: 2.75rem; color: var(--gold); font-size: 1.1rem; font-style: italic; }
        .story-principle h3 { margin: 0 0 .8rem; font-size: clamp(1.5rem, 2.3vw, 2rem); }
        .story-principle p { max-width: 480px; margin: 0; color: var(--ink-2); line-height: 1.7; }

        .story-page .story-quote-band { padding: clamp(6rem, 8vw, 8rem) 0; background: transparent; color: var(--ink); text-align: center; }
        .story-quote-band .container { max-width: 980px; }
        .story-quote-band .container > span { display: block; height: 3.5rem; color: #8eb2ff; font: 400 5rem/1 Georgia, serif; }
        .story-quote-band blockquote { margin: 1rem auto 2rem; font-size: clamp(2rem, 4.6vw, 4.25rem); line-height: 1.16; letter-spacing: -.02em; }
        .story-quote-band cite { color: var(--ink-3); font-size: .72rem; font-style: normal; letter-spacing: .18em; text-transform: uppercase; }

        .story-page .story-timeline { padding: clamp(5.5rem, 7vw, 7rem) 2rem clamp(5rem, 6vw, 6rem); }
        .story-timeline-grid { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1.5rem, 3vw, 3rem); list-style: none; margin: 0; padding: 0; }
        .story-timeline-grid::before { content: ""; position: absolute; top: 8px; right: 0; left: 0; height: 1px; background: var(--border); }
        .story-milestone { position: relative; padding-top: 2.75rem; }
        .story-milestone::before { content: ""; position: absolute; top: 3px; left: 0; width: 11px; height: 11px; border: 2px solid #fff; border-radius: 50%; background: var(--gold); box-shadow: 0 0 0 1px var(--gold); }
        .story-milestone-year { display: block; margin-bottom: .65rem; color: var(--ink); font-size: 1.5rem; font-style: italic; }
        .story-milestone h3 { margin: 0 0 .6rem; font-size: 1rem; font-weight: 650; }
        .story-milestone p { margin: 0; color: var(--ink-3); font-size: .94rem; line-height: 1.65; }

        .story-page .story-future { padding: 0 0 clamp(5rem, 6vw, 6rem); }
        .story-page .story-future-grid { display: grid; grid-template-columns: minmax(280px, .82fr) minmax(500px, 1.18fr); gap: clamp(3rem, 5vw, 5.5rem); align-items: center; padding: clamp(4rem, 5vw, 5rem) clamp(3rem, 5vw, 4.5rem); border-radius: 28px; background: rgba(255,255,255,.7); overflow: hidden; }
        .story-future-copy h2 { margin: .8rem 0 1.5rem; font-size: clamp(2.2rem, 4.2vw, 3.8rem); line-height: 1.05; letter-spacing: -.025em; }
        .story-future-copy p { margin: 0 0 1rem; color: var(--ink-2); line-height: 1.72; }
        .story-cta { display: inline-flex; gap: .75rem; align-items: center; margin-top: 1rem; }
        .story-collection { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1.5rem, 2.4vw, 2rem) clamp(.9rem, 1.8vw, 1.4rem); align-items: start; }
        .story-collection a { display: grid; grid-template-rows: auto auto; min-width: 0; color: var(--ink-2); text-align: center; transition: transform .3s cubic-bezier(.22, 1, .36, 1); }
        .story-collection a:hover { transform: translateY(-.35rem); }
        .story-collection img { width: 100%; height: auto; aspect-ratio: 1; padding: clamp(.75rem, 1.4vw, 1.15rem); border-radius: 18px; background: rgba(255,255,255,.72); object-fit: contain; }
        .story-collection span { display: block; width: 100%; padding-top: .65rem; text-align: center; font-size: clamp(.75rem, .8vw, .82rem); font-weight: 500; line-height: 1.4; letter-spacing: .015em; }

        @media (max-width: 900px) {
          .story-hero-copy, .story-page .story-origin, .story-page .story-future-grid { grid-template-columns: 1fr; }
          .story-hero-copy { gap: 1.75rem; }
          .story-hero-copy .kicker { grid-column: auto; }
          .story-origin { gap: 1.5rem; }
          .story-section-head { align-items: start; flex-direction: column; }
          .story-page .story-future-grid { padding: 4rem 3rem; }
        }
        @media (max-width: 899px) {
          .story-origin-copy { grid-template-columns: 1fr; gap: 1.25rem; }
        }
        @media (max-width: 700px) {
          .story-page { padding-top: 5.75rem; }
          .story-page .story-hero { padding: 3rem 1rem 0; }
          .story-hero-copy { margin-bottom: 2.25rem; }
          .story-hero-copy h1 { font-size: clamp(2.65rem, 13vw, 4.25rem); }
          .story-hero-media { aspect-ratio: 16 / 9; border-radius: 20px; }
          .story-hero-media video { object-position: center; }
          .story-video-play { width: 56px; height: 56px; }
          .story-hero-media figcaption { right: 1rem; bottom: .85rem; left: 1rem; align-items: start; flex-direction: column; gap: .25rem; }
          .story-hero-media figcaption span { font-size: .58rem; }
          .story-hero-media figcaption strong { text-align: left; font-size: .95rem; line-height: 1.28; }
          .story-page .story-origin { padding: 4rem 1rem 5rem; }
          .story-principle-grid, .story-timeline-grid { grid-template-columns: 1fr; }
          .story-page .story-principles { padding: 5rem 0; }
          .story-principle-grid { border-radius: 18px; }
          .story-principle { min-height: auto; border-right: 0; border-bottom: 1px solid rgba(20,20,20,.08) !important; }
          .story-principle:last-child { border-bottom: 0 !important; }
          .story-principle-num { margin-bottom: 1.75rem; }
          .story-page .story-quote-band { padding: 5.5rem 0; }
          .story-page .story-timeline { padding: 4.5rem 1rem 5rem; }
          .story-timeline-grid { gap: 2.25rem; }
          .story-timeline-grid::before { display: none; }
          .story-milestone { padding: 0 0 0 1.5rem; border-left: 1px solid var(--border); }
          .story-milestone::before { top: .35rem; left: -6px; }
          .story-page .story-future { padding: 0 1rem 5rem; }
          .story-page .story-future-grid { padding: 3rem 1.25rem; border-radius: 20px; }
          .story-collection { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem .75rem; }
          .story-collection img { padding: .65rem; border-radius: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .story-hero-media::after, .story-video-play, .story-collection a { transition: none; }
        }
      `}</style>
    </main>
  );
}
