"use client";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {visualMediaDependency} from '@/lib/content/visual-dependency';
import {homeWideQuery} from "./responsiveLayout";
import {usePhoneLayout} from "./usePhoneLayout";
import MobileFilmCarousel from "./MobileFilmCarousel";
import {useHomeMedia} from "./HomeMediaContext";
import {useStagedArtwork} from "./useStagedArtwork";


import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Image from "./HomeImage";
import { mountHorizontalCarousel } from "./readingNavigation";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";

const films = ["welcome-home", "worlds-together", "everyday-companion"] as const;

export default function HomeFilms() {
  const cms = useContentAdapter();
  const t = useTranslations("HomeFilms");
  const isPhone = usePhoneLayout();
  const [active, setActive] = useState(0);
  const media = useHomeMedia();
  const filmPoster = useStagedArtwork(cms.url(`/assets/films-20260908/${films[active]}.jpg`), media?.prepared ?? true);
  const characterPoster = useStagedArtwork(cms.url("/assets/character-20261012/poster-clean.png"), media?.prepared ?? true);
  const mediaDependency = visualMediaDependency(cms,`/assets/films-20260908/${films[active]}.mp4`);
  const [mediaRequested, setMediaRequested] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const character = useRef<HTMLVideoElement>(null);
  const characterHost = useRef<HTMLDivElement>(null);
  const characterEdgeFilter = useId();
  const [characterFormat, setCharacterFormat] = useState<"webm" | "hevc" | null>(null);
  const [characterFailed, setCharacterFailed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [travel, setTravel] = useState(0);
  const switching = useRef(false);
  const pendingStep = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const select = useCallback((step: number) => {
    if (switching.current) return;
    switching.current = true;
    pendingStep.current = step;
    video.current?.pause();
    setPlaying(false);
    setPlaybackError(false);
    setTravel(step);
    timer.current = setTimeout(() => {
      setActive(index => (index + step + films.length) % films.length);
      setTravel(0);
      switching.current = false;
      pendingStep.current = 0;
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 800);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!switching.current) return;
    clearTimeout(timer.current);
    const step = pendingStep.current;
    setActive(index => (index + step + films.length) % films.length);
    setTravel(0);
    switching.current = false;
    pendingStep.current = 0;
    if (!isPhone) return;
    // A user just selected a desktop story. After the pinned desktop layout
    // settles, keep that same card fully readable in the compact layout.
    const align = () => {
      const rail = document.querySelector<HTMLElement>(".lh-mobile-films-track");
      const box = rail?.getBoundingClientRect();
      if (!box || box.bottom <= 0 || box.top >= innerHeight) return;
      const top = (document.querySelector(".site-nav")?.getBoundingClientRect().bottom ?? 0) + 8;
      if (box.top < top) window.scrollBy({top: box.top - top, behavior: "instant"});
    };
    const settle = window.setTimeout(align, 350);
    const cancel = () => clearTimeout(settle);
    const inputs = ["pointerdown", "touchstart", "wheel", "keydown"] as const;
    for (const event of inputs) window.addEventListener(event, cancel, {passive: true, once: true});
    return () => {cancel(); for (const event of inputs) window.removeEventListener(event, cancel);};
  }, [isPhone]);
  useEffect(() => {
    const target = stage.current?.closest("[data-home-section]");
    if (!target) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setMediaRequested(true); observer.disconnect(); }
    }, { rootMargin: "1200px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [isPhone]);
  useEffect(() => {
    const target = stage.current;
    if (!target) return;
    return mountHorizontalCarousel(target, select, () => switching.current);
  }, [select, isPhone]);
  useEffect(() => {
    // VP9 support is not proof of VP9 alpha support. WebKit gets the same cleaned
    // animation encoded with HEVC alpha; Chromium/Firefox retain transparent VP9.
    const ua = navigator.userAgent;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const format = /iPad|iPhone|iPod/.test(ua) || (/Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua)) ? "hevc" : "webm";
    const sync = () => setCharacterFormat(reduced.matches ? null : format);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
    });
    const onHidden = () => { if (document.hidden) element.pause(); };
    observer.observe(element);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      element.pause(); observer.disconnect(); document.removeEventListener("visibilitychange", onHidden);
    };
  }, [active, isPhone]);
  useEffect(() => {
    const clip = video.current;
    if (mediaRequested && clip?.paused && !clip.hasAttribute("src")) clip.load();
  }, [active, mediaRequested, isPhone, mediaDependency]);
  useEffect(() => {
    const clip = character.current;
    const host = characterHost.current;
    const target = stage.current;
    if (!host || !target) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia(homeWideQuery);
    let visible = false;
    let disposed = false;
    if (clip) { clip.muted = true; clip.defaultMuted = true; }
    const sync = () => {
      const showing = visible && !document.hidden && !reduced.matches && wide.matches;
      host.dataset.visible = String(showing);
      if (!clip) return;
      if (!showing) clip.pause();
      else if (!clip.ended) void clip.play().catch((error: unknown) => {
        // A blocked autoplay or unsupported source can reject without video.error.
        // Keep the approved still visible when the animation cannot start.
        if (!disposed && showing && !(error instanceof DOMException && error.name === "AbortError")) setCharacterFailed(true);
      });
    };
    const placeCharacter = () => {
      if (!wide.matches) {
        sync();
        return;
      }
      host.style.removeProperty('top');
      host.style.removeProperty('bottom');
      // V2's opening frames start at source x=0. Keep the entrance viewport-edge
      // anchored in CSS; card-relative positioning leaves a gap on ultra-wide screens.
      const heading = host.parentElement!.querySelector<HTMLElement>('.lh-films-heading');
      const headingBottom = heading ? heading.offsetTop + heading.offsetHeight : 0;
      // Reserve title clearance on wide, short viewports without moving the film cards.
      const availableHeight = Math.max(0, host.parentElement!.clientHeight * .94 - headingBottom - 24);
      const width = Math.min(innerWidth * .34, 760, availableHeight) * 16 / 9;
      host.style.width = `${width}px`;
      sync();
    };
    const resize = new ResizeObserver(placeCharacter);
    resize.observe(target);
    resize.observe(host.parentElement!);
    window.addEventListener("resize", placeCharacter);
    placeCharacter();
    const observer = new IntersectionObserver(([entry]) => {
      // Keep the current frame until the character itself has left the viewport.
      // The neighbouring player can leave while her feet are still visible.
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      if (!entry.isIntersecting && clip) { clip.pause(); if (clip.currentTime) clip.currentTime = 0; }
      sync();
    }, { threshold: [0, 0.2] });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    clip?.addEventListener("loadeddata", sync);
    return () => {
      disposed = true;
      clip?.pause(); observer.disconnect(); resize.disconnect();
      window.removeEventListener("resize", placeCharacter);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      clip?.removeEventListener("loadeddata", sync);
    };
  }, [characterFormat, characterFailed, isPhone]);
  const toggle = async () => {
    const clip = video.current;
    if (!clip) return;
    if (!mediaRequested || !clip.currentSrc) {
      setMediaRequested(true);
      clip.src = cms.url(`/assets/films-20260908/${films[active]}.mp4`);
    }
    if (!clip.paused) { clip.pause(); return; }
    try {
      await clip.play();
    } catch (error) {
      if (clip === video.current && !(error instanceof DOMException && error.name === "AbortError")) setPlaybackError(true);
    }
  };
  return (
    <div className="lh-films" role="region" aria-roledescription={t("carousel")} aria-labelledby="films-title">
      <header className="lh-films-heading">
        <h2 id="films-title">{t("heading")}</h2>
      </header>
      {isPhone ? <MobileFilmCarousel films={films} active={active} onChange={setActive} /> : <>
      <div className="lh-films-layout">
      <div ref={stage} className="lh-films-stage" data-moving={travel !== 0} onTouchStart={e => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={e => {
          if (touchStart.current !== null) {
            const dx = e.changedTouches[0].clientX - touchStart.current.x;
            const dy = e.changedTouches[0].clientY - touchStart.current.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(dx < 0 ? 1 : -1);
          }
          touchStart.current = null;
        }}>
        {[-2, -1, 0, 1, 2].map(offset => {
          const index = (active + offset + films.length) % films.length;
          const slot = offset - travel;
          return <div key={`${active}-${offset}`} className="lh-film-slot" data-center={slot === 0} data-main={offset === 0} style={{ "--slot": slot, "--card-scale": slot === 0 ? 1 : 70 / 91, "--card-height": slot === 0 ? 1 : .8, "--card-opacity": slot === 0 || offset === 0 ? 1 : .45 } as CSSProperties} aria-hidden={Math.abs(slot) > 1}>
          {offset !== 0 ? <button className={`lh-film-preview lh-film-preview-${offset < 0 ? "top" : "bottom"}`}
            tabIndex={Math.abs(slot) > 1 || travel !== 0 ? -1 : 0} disabled={travel !== 0}
            type="button" onClick={() => select(Math.sign(offset))} aria-label={`${t(offset < 0 ? "previous" : "next")}: ${t(`${films[index]}.title`)}`}>
            <Image src={cms.url(`/assets/films-20260908/${films[index]}.jpg`)} alt="" width={1280} height={720} unoptimized
              loading={mediaRequested ? "eager" : "lazy"} sizes="(max-width: 1199px) 70vw, 46vw" />
          </button> : <article className={`lh-film-card${films[active] === "welcome-home" ? " lh-film-card-portrait" : ""}`} aria-label={`${active + 1} / ${films.length}`} data-playing={playing}>
          <video data-cms-path={cms.field(`/assets/films-20260908/${films[active]}.mp4`)} key={films[active]} ref={video} playsInline preload={mediaRequested ? "metadata" : "none"} poster={mediaRequested ? filmPoster : undefined}
            aria-label={t(`${films[active]}.title`)} onError={() => setPlaybackError(true)} onLoadedMetadata={() => setPlaybackError(false)} onPlay={() => {setPlaying(true); setPlaybackError(false);}} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}>
            {mediaRequested && <source src={cms.url(`/assets/films-20260908/${films[active]}.mp4`)} type="video/mp4" onError={() => setPlaybackError(true)} />}
            <a href={cms.url(`/assets/films-20260908/${films[active]}.mp4`)}>{t("open")}</a>
          </video>
          <button className="lh-film-toggle" type="button" onClick={toggle} aria-label={t(playing ? "pause" : "play")}>
            {playing ? <Pause size={26} /> : <Play size={30} fill="currentColor" />}
          </button>
          {playbackError ? <a className="lh-film-open" href={cms.url(`/assets/films-20260908/${films[active]}.mp4`)} target="_blank" rel="noopener noreferrer">{t("open")} {cms.text("field_a75a773c2f6e5622")}</a> : !playing && <button type="button" className="lh-film-open" onClick={toggle}>{t("open")} <span aria-hidden="true">↗</span></button>}
        </article>}
        </div>;
        })}
      </div>
      <nav className="lh-films-controls" aria-label={t("carousel")}>
        <button type="button" onClick={() => select(-1)} disabled={travel !== 0} aria-label={t("previous")}><ArrowLeft size={24} /></button>
        <span aria-live="polite" aria-atomic="true"><strong>{String(active + 1).padStart(2, "0")}</strong><span>{cms.text("field_8012c8a7ba06bfe5")}</span><span>{cms.text("field_28cae631213153ae")}</span></span>
        <button type="button" onClick={() => select(1)} disabled={travel !== 0} aria-label={t("next")}><ArrowRight size={24} /></button>
      </nav>
      </div>
      <div ref={characterHost} className="lh-film-character" data-alpha-video={Boolean(characterFormat && !characterFailed)} aria-hidden="true">
      <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true" focusable="false">
        <defs>
          <filter id={characterEdgeFilter} colorInterpolationFilters="sRGB">
            {/* Trim the light matte on the moving silhouette, including its final frame. */}
            <feMorphology in="SourceAlpha" operator="erode" radius="1" result="innerAlpha" />
            <feComposite in="SourceGraphic" in2="innerAlpha" operator="in" />
          </filter>
        </defs>
      </svg>
      {characterFormat && !characterFailed ? <video key={characterFormat} ref={character} style={{filter: `url(#${characterEdgeFilter})`}} muted playsInline preload="none" poster={mediaRequested ? characterPoster : undefined} onError={() => setCharacterFailed(true)}>
        <source src={cms.url(`/assets/character-20261012/ola-girl-clean-alpha${characterFormat === "hevc" ? "-safari.mov" : ".webm"}`)} type={characterFormat === "hevc" ? 'video/quicktime; codecs="hvc1"' : "video/webm"} onError={() => setCharacterFailed(true)} />
      </video> : mediaRequested && <Image src={cms.url("/assets/character-20261012/settled-clean.png")} alt="" fill unoptimized sizes="100vw" />}
      </div>
      </>}
    </div>
  );
}
