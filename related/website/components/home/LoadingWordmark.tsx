"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import { loadingLogo } from "./prepareHome";

// Isolate the approved vector artwork without redrawing its characters.
// Map its 1048 × 302 bounds onto the existing animation canvas.
const artworkScale = 3900 / 1048;
const letters = [
  ["L", 0, 0, 182, 224], ["U", 212, 0, 213, 224],
  ["M", 465, 0, 246, 224], ["i", 752, 53, 50, 171],
  ["Q", 840, 0, 208, 224], ["accent", 752, 0, 50, 53],
  ["S", 190, 260, 34, 42], ["T", 311, 260, 35, 42],
  ["U", 433, 260, 34, 42], ["D", 557, 260, 36, 42],
  ["I", 682, 260, 13, 42], ["O", 785, 260, 41, 42],
] as const;

export default function LoadingWordmark({onReady}: {onReady: () => void}) {
  const id = useId().replace(/:/g, "");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const image = new Image();
    image.src = loadingLogo;
    void image.decode().then(() => { if (active) {setReady(true); onReady();} }).catch(() => {
      // The resource gate owns error handling and the retry action.
    });
    return () => { active = false; };
  }, [onReady]);
  return <svg className="lh-loader-wordmark" data-ready={ready} viewBox="110 300 3900 1230" aria-hidden="true">
    <defs>
      <image id={`${id}-art`} href={loadingLogo} x="110" y="300" width="3900" height={302 * artworkScale} />
      {letters.map(([, x, y, width, height], index) => <clipPath id={`${id}-${index}`} key={index}>
        <rect x={110 + x * artworkScale} y={300 + y * artworkScale} width={width * artworkScale} height={height * artworkScale} />
      </clipPath>)}
    </defs>
    {letters.map(([letter], index) => <g key={index}
      className={`lh-loader-letter ${index > 5 ? "lh-loader-studio" : ""} ${letter === "accent" ? "lh-loader-accent" : ""}`}
      style={{ "--letter-index": index > 5 ? index - 6 : index } as CSSProperties}>
      <g className="lh-loader-letter-float">
        <g clipPath={`url(#${id}-${index})`}><use href={`#${id}-art`} /></g>
      </g>
    </g>)}
  </svg>;
}
