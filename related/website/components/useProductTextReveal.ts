"use client";

import {useLayoutEffect, type RefObject} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Keep Latin words and CJK punctuation together while allowing natural line breaks.
const wordBoundary = /(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}])(?![，。！？、：；）》」』】〉〕…])|(?<![（《「『【〈〔])(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}])|(?<=\s)|(?=\s)/u;

/** Reveal each character upward, in reading order, as copy enters the viewport. */
export function useProductTextReveal(root:RefObject<HTMLElement | null>, selector:string) {
  useLayoutEffect(() => {
    const host = root.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const splits:SplitText[] = [];
      host.querySelectorAll<HTMLElement>(selector).forEach(element => {
        // Keep first-screen copy readable and interactive/dynamic text intact.
        if (element.getBoundingClientRect().top <= innerHeight * .9 ||
          element.closest("button, a, summary, [aria-live], [aria-hidden='true']") ||
          element.querySelector("button, a") || element.parentElement?.closest(selector)) return;

        const split = SplitText.create(element, {
          type:"chars", tag:"span", charsClass:"product-scroll-char", smartWrap:true,
          wordDelimiter:wordBoundary, aria:"auto",
        });
        splits.push(split);
        gsap.set(split.chars, {display:"inline-block"});
        gsap.fromTo(split.chars, {yPercent:70, opacity:0}, {
          yPercent:0, opacity:1, duration:.65,
          stagger:{amount:Math.min(.6, (split.chars.length - 1) * .025)}, ease:"power3.out",
          scrollTrigger:{trigger:element, start:"clamp(top 88%)", once:true},
        });
      });
      return () => splits.forEach(split => split.revert());
    }, host);
    return () => media.revert();
  }, [root, selector]);
}
