"use client";
import {useSyncExternalStore} from "react";
import {subscribeVideoLoading,getVideoLoading,getServerVideoLoading} from "@/lib/media/videoLoading";
import styles from "./VideoLoadingProgress.module.css";
export default function VideoLoadingProgress() {
  const state=useSyncExternalStore(subscribeVideoLoading,getVideoLoading,getServerVideoLoading);
  return <div className={styles.track} data-busy={state.busy} data-known={state.known} data-failed={state.failed}
    role="progressbar" aria-label="Video loading" aria-valuemin={0} aria-valuemax={100}
    aria-valuenow={state.busy&&state.known?Math.round(state.progress*100):undefined}>
    <span style={{transform:`scaleX(${state.progress})`}}/>
  </div>;
}
