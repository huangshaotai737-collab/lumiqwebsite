"use client";

import Image from "@/components/content/ContentImage";
import styles from "./OrbCheckInBoardDemo.module.css";

type Props = {
  active: boolean;
  label: string;
};

const TASKS = [
  { id: "read", title: "Read 20 mins", meta: "Daily reading", points: "+15 pts", dot: "dotOrange" as const },
  { id: "tidy", title: "Tidy desk", meta: "After school", points: "+10 pts", dot: "dotPink" as const },
  { id: "piano", title: "Practice piano", meta: "18:00 routine", points: "+20 pts", dot: "dotPurple" as const },
  { id: "walk", title: "Walk the dog", meta: "Evening chore", points: "+15 pts", dot: "dotOrange" as const },
];

export default function OrbCheckInBoardDemo({ active, label }: Props) {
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
            <linearGradient id="orb-checkin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f39a4e" />
              <stop offset="52%" stopColor="#de6fa5" />
              <stop offset="100%" stopColor="#9774f2" />
            </linearGradient>
          </defs>
        </svg>

        <div className={styles.sidebar}>
          <div className={styles.brandMark}>ORB</div>
          <div className={styles.navList}>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10.5 12 3l9 7.5" />
                  <path d="M5 9.5V20h14V9.5" />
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
                <svg viewBox="0 0 24 24" fill="none" stroke="url(#orb-checkin-grad)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
                  <path d="m8.2 12.2 2.5 2.5 5.1-5.4" />
                </svg>
              </span>
              <span>Check-in</span>
            </div>
            <div className={styles.navItem}>
              <span className={styles.navIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="m21 15.5-5-4.5-6.5 6.5" />
                </svg>
              </span>
              <span>Gallery</span>
            </div>
          </div>
        </div>

        <div className={styles.main}>
          <div className={styles.topBar}>
            <div className={styles.headerLeft}>
              <svg className={styles.headerIcon} viewBox="0 0 28 28" fill="none" stroke="url(#orb-checkin-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="4" width="21" height="20" rx="5" />
                <path d="m9.5 14.3 3 3 6-6.3" />
              </svg>
              <div className={styles.headerTitle}>Check-in Board</div>
            </div>

            <div className={styles.headerRight}>
              <div className={styles.statusMeta}>
                <svg className={styles.wifiIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span className={styles.clock}>08:30</span>
                <span className={styles.date}>Tue, Nov 23</span>
              </div>
              <div className={styles.pointsBadge}>
                <svg className={styles.pointsStar} viewBox="0 0 20 20" fill="url(#orb-checkin-grad)">
                  <path d="M10 1.8 12.3 7l5.5.6-4.1 3.7 1.2 5.4L10 13.9 5.1 16.7l1.2-5.4-4.1-3.7L7.7 7 10 1.8Z" />
                </svg>
                <span className={styles.pointsRoller}>
                  <span className={styles.pointsTrack}>
                    <span>120 pts</span>
                    <span>135 pts</span>
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className={styles.tasksCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitleGroup}>
                <svg className={styles.cardIcon} viewBox="0 0 24 24" fill="none" stroke="url(#orb-checkin-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6h11M9 12h11M9 18h11" />
                  <circle cx="4.5" cy="6" r="1.4" fill="#f28c43" stroke="none" />
                  <circle cx="4.5" cy="12" r="1.4" fill="#e06b9a" stroke="none" />
                  <circle cx="4.5" cy="18" r="1.4" fill="#9a6cf0" stroke="none" />
                </svg>
                <span>Today&apos;s Tasks</span>
              </div>
              <span className={styles.cardAction}>Custom Rules ›</span>
            </div>

            <div className={styles.taskViewport}>
              {TASKS.map((task, index) => (
                <div
                  key={task.id}
                  className={`${styles.taskRow} ${index === 0 ? styles.taskHero : styles.taskShift}`}
                >
                  <div className={styles.taskLeft}>
                    <span className={styles.checkCircle}>
                      {index === 0 && (
                        <>
                          <span className={styles.checkFill} />
                          <svg className={styles.checkSvg} viewBox="0 0 16 16">
                            <path d="M3.2 8.4 6.5 11.6 12.8 4.8" />
                          </svg>
                        </>
                      )}
                    </span>
                    <span className={`${styles.taskDot} ${styles[task.dot]}`} />
                    <div className={styles.taskMeta}>
                      <span className={styles.taskName}>{task.title}</span>
                      <span className={styles.taskSub}>{task.meta}</span>
                    </div>
                  </div>
                  <div className={styles.taskRight}>
                    {index === 0 && <span className={styles.doneTag}>Completed</span>}
                    <span className={styles.taskPoints}>{task.points}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.bottomScoreDock}>
            <div className={styles.scoreProgressLayer}>
              <div className={styles.progressLeft}>
                <div className={styles.progressIconBox}>
                  <svg viewBox="0 0 24 24" fill="url(#orb-checkin-grad)">
                    <path d="M12 2.5 14.8 8.6l6.7.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6-4.9-4.6 6.7-.8L12 2.5Z" />
                  </svg>
                </div>
                <div className={styles.progressLabelGroup}>
                  <span className={styles.progressTitle}>Family Movie Night</span>
                  <span className={styles.progressSub}>Weekly Reward Goal</span>
                </div>
              </div>

              <div className={styles.progressCenter}>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} />
                </div>
              </div>

              <div className={styles.progressRight}>
                <span className={styles.progressDelta}>+15 pts</span>
                <div className={styles.progressScoreText}>
                  <span className={styles.pointsRoller}>
                    <span className={styles.pointsTrack}>
                      <span>120</span>
                      <span>135</span>
                    </span>
                  </span>
                  <span className={styles.progressScoreTotal}>/ 200 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
