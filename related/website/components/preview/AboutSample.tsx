import {ArrowUpRight, Heart, UsersRound, Sparkles, Link2} from "lucide-react";
import {Link} from "@/i18n/navigation";
import StoryHeroVideo from "@/components/StoryHeroVideo";
import {aboutSampleCopy as copy} from "./about-sample-copy";
import styles from "./AboutSample.module.css";
import "@/app/about/about-film.css";

const foundationIcons = [Heart, UsersRound, Sparkles, Link2];

export default function AboutSample() {
  return (
    <main className={`about-page ${styles.page}`} lang="zh-Hant">
      <div className={styles.container}>
        <section className={styles.hero} aria-labelledby="about-sample-title">
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 id="about-sample-title" className={styles.title}>
            {copy.title.map((line) => <span key={line}>{line}</span>)}
          </h1>
          <p className={styles.subtitle}>{copy.subtitle}</p>
          <div className={styles.film}>
            <StoryHeroVideo
              eyebrow="關於我們"
              label="LUMIQ 品牌宣傳片"
              playLabel="播放 LUMIQ 品牌宣傳片"
              poster="/assets/story/review-20261205/brand-film-poster.jpg"
              quote="YOU MATTER. ALWAYS."
              src="/assets/story/review-20261205/brand-film.mp4"
            />
          </div>
        </section>

        <section className={styles.introduction} aria-labelledby="about-introduction">
          <p className={styles.eyebrow}>{copy.introduction.label}</p>
          <div>
            <h2 id="about-introduction">{copy.introduction.title}</h2>
            {copy.introduction.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-foundations">
          <p className={styles.eyebrow}>{copy.foundations.label}</p>
          <h2 id="about-foundations">{copy.foundations.title.split("，")[0]}，<wbr /><span className={styles.keepTogether}>{copy.foundations.title.split("，")[1]}</span></h2>
          <div className={styles.foundations}>
            {copy.foundations.items.map((item, index) => {
              const Icon = foundationIcons[index];
              return (
                <article key={item.title} className={styles.foundation}>
                  <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`${styles.section} ${styles.everyday}`} aria-labelledby="about-everyday">
          <div>
            <p className={styles.eyebrow}>{copy.everyday.label}</p>
            <h2 id="about-everyday">{copy.everyday.title.split("，")[0]}，<br />{copy.everyday.title.split("，")[1]}</h2>
          </div>
          <div className={styles.everydayGrid}>
            {copy.everyday.items.map((item, index) => (
              <article key={item.title}>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-moments">
          <p className={styles.eyebrow}>{copy.moments.label}</p>
          <h2 id="about-moments">{copy.moments.title}</h2>
          <div className={styles.moments}>
            {copy.moments.items.map((item) => (
              <article key={item.title} className={styles.moment}>
                <div>
                  <h3>{item.title}</h3>
                  <p className={styles.products}>{item.products}</p>
                </div>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="about-closing">
          <p className={styles.eyebrow}>{copy.closing.label}</p>
          <h2 id="about-closing">
            {copy.closing.lines.map((line) => <span key={line}>{line}</span>)}
          </h2>
          <Link className={styles.action} href="/products">
            {copy.closing.action}<ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
