"use client";

import {useLayoutEffect, type RefObject} from "react";
import {useVisualPreview} from "@/components/content/SiteContentProvider";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Keep Latin words and CJK punctuation together while allowing natural line breaks.
const wordBoundary = /(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}])(?![，。！？、：；）》」』】〉〕…])|(?<![（《「『【〈〔])(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}])|(?<=\s)|(?=\s)/u;

/** Keep copy grouped, with only a slight reading-order offset on large headings. */
export function useProductTextReveal(root:RefObject<HTMLElement | null>, selector:string) {
  const visual = useVisualPreview();
  useLayoutEffect(() => {
    if (visual) return;
    const host = root.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const splits:SplitText[] = [];
      host.querySelectorAll<HTMLElement>(selector).forEach(element => {
        // Keep first-screen copy readable and interactive/dynamic text intact.
        if (element.getBoundingClientRect().top <= innerHeight * .9 ||
          element.closest("button, a, summary, [aria-live], [aria-hidden='true']") ||
          element.querySelector("button, a") || element.parentElement?.closest(selector)) return;

        const isHeading = element.matches("h1, h2, h3");
        let targets:Element | Element[] = element;
        if (isHeading) {
          const split = SplitText.create(element, {
            type:"chars", tag:"span", charsClass:"product-scroll-char", smartWrap:true,
            wordDelimiter:wordBoundary, aria:"auto",
          });
          splits.push(split);
          targets = split.chars;
          gsap.set(targets, {display:"inline-block"});
        }
        const distance = isHeading ? Math.min(12, parseFloat(getComputedStyle(element).fontSize) * .18) : 8;
        gsap.fromTo(targets, {y:distance, opacity:0}, {
          y:0, opacity:1, duration:.75,
          stagger:Array.isArray(targets) ? {amount:Math.min(.48, (targets.length - 1) * .04)} : 0,
          ease:"power3.out",
          scrollTrigger:{trigger:element, start:"clamp(top 94%)", once:true},
        });
      });
      return () => splits.forEach(split => split.revert());
    }, host);
    return () => media.revert();
  }, [root, selector, visual]);
}
