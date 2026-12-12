import {ArrowUpRight, Heart, UsersRound, Sparkles, Link2} from "lucide-react";
import {Link} from "@/i18n/navigation";
import AboutFilm from "@/components/AboutFilm";
import {htmlLang, type Locale} from "@/i18n/routing";
import styles from "./AboutContent.module.css";
import "@/app/about/about-film.css";

const foundationIcons = [Heart, UsersRound, Sparkles, Link2];

type CopyItem = {title: string; text: string};
export type AboutContentCopy = {
  eyebrow: string;
  title: readonly string[];
  subtitle: string;
  introduction: {label: string; title: string; paragraphs: readonly string[]};
  foundations: {label: string; title: string; items: readonly CopyItem[]};
  everyday: {label: string; title: string; items: readonly CopyItem[]};
  moments: {label: string; title: string; items: readonly (CopyItem & {products: string})[]};
  closing: {label: string; lines: readonly string[]; action: string};
};

function headingPhrases(text: string) {
  const separator = text.search(/[，,、]/u);
  return separator < 0 ? [text, ""] : [text.slice(0, separator + 1), text.slice(separator + 1)];
}

export default function AboutContent({copy, locale, videoLabels}: {
  copy: AboutContentCopy;
  locale: Locale;
  videoLabels: {eyebrow: string; label: string; playLabel: string};
}) {
  const field = (key: string) => `messages.${locale}.BrandAbout.${key}`;
  const foundationsTitle = headingPhrases(copy.foundations.title);
  const everydayTitle = headingPhrases(copy.everyday.title);
  return (
    <main className={`about-page ${styles.page}`} lang={htmlLang[locale]}>
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="about-title">
          <p data-cms-path={field("eyebrow")} className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 data-cms-path={[1, 2, 3].map(n => field(`title${n}`)).join(" ")} id="about-title" className={styles.title}>
            {copy.title.map((line, index) => <span data-cms-path={field(`title${index + 1}`)} key={index}>{line}</span>)}
          </h1>
          <p data-cms-path={field("subtitle")} className={styles.subtitle}>{copy.subtitle}</p>
          <div className={styles.film}>
            <AboutFilm {...videoLabels} />
          </div>
        </section>

        <section className={styles.introduction} aria-labelledby="about-introduction">
          <p data-cms-path={field("introductionLabel")} className={styles.eyebrow}>{copy.introduction.label}</p>
          <div>
            <h2 data-cms-path={field("introductionTitle")} id="about-introduction">{copy.introduction.title}</h2>
            {copy.introduction.paragraphs.map((paragraph, index) => <p data-cms-path={field(`introductionP${index + 1}`)} key={index}>{paragraph}</p>)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-foundations">
          <p data-cms-path={field("foundationsLabel")} className={styles.eyebrow}>{copy.foundations.label}</p>
          <h2 data-cms-path={field("foundationsTitle")} id="about-foundations">{foundationsTitle[0]}{foundationsTitle[1] && <><wbr /><span className={styles.keepTogether}>{foundationsTitle[1]}</span></>}</h2>
          <div className={styles.foundations}>
            {copy.foundations.items.map((item, index) => {
              const Icon = foundationIcons[index];
              return (
                <article key={index} className={styles.foundation}>
                  <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
                  <h3 data-cms-path={field(`foundation${index + 1}Title`)}>{item.title}</h3>
                  <p data-cms-path={field(`foundation${index + 1}Text`)}>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${styles.section} ${styles.everyday}`} aria-labelledby="about-everyday">
          <div>
            <p data-cms-path={field("everydayLabel")} className={styles.eyebrow}>{copy.everyday.label}</p>
            <h2 data-cms-path={field("everydayTitle")} id="about-everyday">{everydayTitle[0]}{everydayTitle[1] && <><br />{everydayTitle[1]}</>}</h2>
          </div>
          <div className={styles.everydayGrid}>
            {copy.everyday.items.map((item, index) => (
              <article key={index}>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                <h3 data-cms-path={field(`everyday${index + 1}Title`)}>{item.title}</h3>
                <p data-cms-path={field(`everyday${index + 1}Text`)}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-moments">
          <p data-cms-path={field("momentsLabel")} className={styles.eyebrow}>{copy.moments.label}</p>
          <h2 data-cms-path={field("momentsTitle")} id="about-moments">{copy.moments.title}</h2>
          <div className={styles.moments}>
            {copy.moments.items.map((item, index) => (
              <article key={index} className={styles.moment}>
                <div>
                  <h3 data-cms-path={field(`moment${index + 1}Title`)}>{item.title}</h3>
                  <p data-cms-path={field(`moment${index + 1}Products`)} className={styles.products}>{item.products}</p>
                </div>
                <p data-cms-path={field(`moment${index + 1}Text`)}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="about-closing">
          <p data-cms-path={field("closingLabel")} className={styles.eyebrow}>{copy.closing.label}</p>
          <h2 id="about-closing" data-cms-path={`${field("closingLine1")} ${field("closingLine2")}`}>
            {copy.closing.lines.map((line, index) => <span data-cms-path={field(`closingLine${index + 1}`)} key={index}>{line}</span>)}
          </h2>
          <Link data-cms-path={field("action")} className={styles.action} href="/products">
            {copy.closing.action}<ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
