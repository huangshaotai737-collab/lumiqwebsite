"use client";

import {useState, useRef} from "react";
import {Mic} from "lucide-react";
import ProductFeatureVideo from "./ProductFeatureVideo";
import styles from "./OlaGoVoice.module.css";

export default function OlaGoVoice({active,label}:{active:boolean;label:string}) {
  const root = useRef<HTMLDivElement>(null);
  const [recording,setRecording] = useState(false);
  function replay() {
    const video = root.current!.querySelector("video")!;
    video.currentTime = 0;
    setRecording(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void video.play().catch(()=>setRecording(true));
    }
  }
  return <div ref={root} className={styles.scene} data-active={active} data-recording={recording}
    onTimeUpdate={event=>setRecording((event.target as HTMLVideoElement).currentTime>=1.2)}>
    <div className={styles.square}>
      <ProductFeatureVideo src="/assets/ola-go-detail/videos-720p-20261201/voice-transparent.webm" poster="/assets/ola-go-detail/videos-720p-20261201/voice-transparent.png" label={label} active={active} fit="contain"/>
      <div className={styles.mask} aria-hidden="true"/>
      <div className={styles.recording} aria-hidden="true">
        {[0,1].map(side=><div className={styles.wave} key={side}>{[0,1,2,3,4,5,6].map(i=><i key={i} style={{animationDelay:`${(i*.13+side*.19)*-1}s`}}/>)}</div>)}
        <Mic className={styles.mic} strokeWidth={2.4}/>
      </div>
      <button type="button" className={styles.trigger} aria-label={label} onClick={replay}/>
    </div>
  </div>;
}
