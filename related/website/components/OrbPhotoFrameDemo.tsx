"use client";

import Image from "@/components/content/ContentImage";
import styles from "./OrbPhotoFrameDemo.module.css";

type Props = {
  active: boolean;
  label: string;
};

const PHOTOS = [
  { src: "/assets/orb-detail/photo-frame-ui-20261208/family-1.jpg", date: "Aug 11" },
  { src: "/assets/orb-detail/photo-frame-ui-20261208/family-2.jpg", date: "Aug 12" },
  { src: "/assets/orb-detail/photo-frame-ui-20261208/family-3.jpg", date: "Aug 13" },
];

export default function OrbPhotoFrameDemo({ active, label }: Props) {
  return (
    <div className={styles.stage} data-active={active} role="img" aria-label={label}>
      <Image
        className={styles.frameImage}
        src="/assets/orb-detail/recipe-video-20261201/recipe-poster.png"
        width={1920}
        height={1080}
        alt=""
        aria-hidden="true"
        unoptimized
        sizes="(max-width:600px) 92vw, 64vw"
      />

      <div className={styles.screen} aria-hidden="true">
        <svg width="0" height="0" style={{ position: "absolute" }} focusable="false">
          <defs>
            <linearGradient id="orb-photo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f39a4e" />
              <stop offset="52%" stopColor="#de6fa5" />
              <stop offset="100%" stopColor="#9774f2" />
            </linearGradient>
          </defs>
        </svg>

        <div className={styles.sidebar}>
          <div className={styles.brandMark}>HOME</div>
          <div className={styles.navList}>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5 9.5V20h14V9.5" />
                  <path d="M10 20v-5.5h4V20" />
                </svg>
              </span>
              <span>Home</span>
            </div>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
                  <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
                </svg>
              </span>
              <span>Calendar</span>
            </div>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3v8M10 3v8M7 7h3M8.5 11v10M16 3v18M16 3c2 1.5 2.5 4.5 2.5 7.5H16" />
                </svg>
              </span>
              <span>Recipes</span>
            </div>
            <div className={`${styles.navItem} ${styles.navItemActive}`}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="url(#orb-photo-grad)" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="m21 15.5-5-4.5-6.5 6.5" />
                </svg>
              </span>
              <span>Gallery</span>
            </div>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3.2" />
                  <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
                  <circle cx="16.8" cy="9.5" r="2.4" />
                  <path d="M15 14.3c2.2.4 4 1.8 4.8 4.7" />
                </svg>
              </span>
              <span>Family</span>
            </div>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3.5 19 7.5v9l-7 4-7-4v-9l7-4Z" />
                  <circle cx="12" cy="12" r="2.7" />
                </svg>
              </span>
              <span>Settings</span>
            </div>
          </div>
        </div>

        <div className={styles.main}>
          <div className={styles.photoCard}>
            <div className={styles.emptyState}>
              <div className={styles.plusButton}>
                <span className={styles.plusRipple} />
                <svg className={styles.plusSvg} viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <span className={styles.emptyLabel}>Add Photo</span>
            </div>

            <div className={styles.carouselLayer}>
              <div className={styles.carouselTrack}>
                {PHOTOS.map((photo) => (
                  <div key={photo.src} className={styles.carouselSlide}>
                    <Image src={photo.src} width={640} height={480} alt="" />
                  </div>
                ))}
              </div>
              <div className={styles.carouselDots}>
                <span className={`${styles.dot} ${styles.dot1}`} />
                <span className={`${styles.dot} ${styles.dot2}`} />
                <span className={`${styles.dot} ${styles.dot3}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
