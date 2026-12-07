"use client";

import {useEffect, useRef, useState} from "react";
import {PawPrint} from "lucide-react";
import Image from "@/components/content/ContentImage";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {DemoPanel, useDemoCopy} from "./DemoPanel";
import styles from "./Tryouts.module.css";

function VoiceNote() {
  const {t, path} = useDemoCopy("go");
  const [state, setState] = useState<"idle" | "waiting" | "recording" | "blocked">("idle");
  const [audio, setAudio] = useState("");
  const [note, setNote] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const currentUrl = useRef("");
  const attempt = useRef(0);
  const pending = useRef(false);

  function releaseRecorder() {
    const instance = recorder.current;
    if (!instance) return;
    if (instance.state !== "inactive") instance.stop();
    for (const track of instance.stream.getTracks()) track.stop();
    recorder.current = null;
  }
  function clear() {
    ++attempt.current;
    pending.current = false;
    releaseRecorder();
    URL.revokeObjectURL(currentUrl.current);
    currentUrl.current = "";
    setAudio("");
    setNote("");
    setState("idle");
  }
  function stop() {
    if (pending.current) {
      ++attempt.current;
      pending.current = false;
    }
    // Finish encoding before the stop handler releases the microphone tracks.
    const instance = recorder.current;
    if (instance?.state === "recording") instance.stop();
    else if (!instance) setState("idle");
  }
  useEffect(() => () => {
    ++attempt.current;
    releaseRecorder();
    URL.revokeObjectURL(currentUrl.current);
  }, []);
  async function start() {
    if (recorder.current || pending.current) return;
    pending.current = true;
    const id = ++attempt.current;
    setState("waiting");
    let stream: MediaStream | undefined;
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") throw new Error("Recording unavailable");
      stream = await navigator.mediaDevices.getUserMedia({audio: true});
      if (id !== attempt.current) {
        for (const track of stream.getTracks()) track.stop();
        return;
      }
      const instance = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      instance.ondataavailable = event => {if (event.data.size) chunks.push(event.data);};
      instance.onstop = () => {
        for (const track of instance.stream.getTracks()) track.stop();
        if (recorder.current === instance) recorder.current = null;
        if (attempt.current !== id) return;
        if (chunks.length) {
          const blob = new Blob(chunks, {type: instance.mimeType || chunks[0].type});
          URL.revokeObjectURL(currentUrl.current);
          currentUrl.current = URL.createObjectURL(blob);
          setAudio(currentUrl.current);
        }
        setState(chunks.length ? "idle" : "blocked");
      };
      instance.onerror = () => {
        if (attempt.current !== id) return;
        ++attempt.current;
        releaseRecorder();
        setState("blocked");
      };
      recorder.current = instance;
      instance.start();
      setState("recording");
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      if (attempt.current === id) {recorder.current = null; setState("blocked");}
    } finally {
      if (attempt.current === id) pending.current = false;
    }
  }

  return <DemoPanel id="olago-voice-note" title={t("voice")} titlePath={path("voice")} onClose={stop}>
    <p data-cms-path={path("intro")}>{t("intro")}</p>
    <div className={styles.actions}>
      <button type="button" disabled={state === "waiting"} onClick={state === "recording" ? stop : start}>
        {t(state === "recording" ? "stop" : state === "waiting" ? "waiting" : "record")}
      </button>
      {state === "recording" && <span role="status">{t("recording")}</span>}
    </div>
    {state === "blocked" && <p role="alert" data-cms-path={path("blocked")}>{t("blocked")}</p>}
    {audio && <audio key={audio} controls src={audio} aria-label={t("playback")} onError={() => {
      URL.revokeObjectURL(currentUrl.current);
      currentUrl.current = "";
      setAudio("");
      setState("blocked");
    }}/>}
    <label className={styles.field}><span data-cms-path={path("note")}>{t("note")}</span>
      <textarea rows={2} value={note} onChange={event => setNote(event.currentTarget.value)}/>
    </label>
    {(audio || note) && <button type="button" onClick={clear} data-cms-path={path("clear")}>{t("clear")}</button>}
  </DemoPanel>;
}

export default function OlaGoTryouts() {
  const {t, path} = useDemoCopy("go");
  const cms = useContentAdapter();
  const [away, setAway] = useState(false);
  const [snacks, setSnacks] = useState(0);
  const product = cms.snapshot.products[away ? "ola-go" : "ola"];
  return <>
    <VoiceNote/>
    <DemoPanel id="olago-carry" title={t("carry")} titlePath={path("carry")}>
      <div className={styles.carry}>
        <Image src={product.image} alt={product.name} width={200} height={200}/>
        <div>
          <p role="status">{t(away ? "out" : "atHome")}</p>
          <div className={styles.actions}>
            <button type="button" onClick={() => {setAway(value => !value); setSnacks(0);}}>{t(away ? "return" : "take")}</button>
            {away && <button type="button" onClick={() => setSnacks(count => count + 1)} data-cms-path={path("feed")}>{t("feed")}</button>}
          </div>
          {snacks > 0 && <p key={snacks} className={styles.pet} role="status"><PawPrint size={19} aria-hidden="true"/>{t("fed")}</p>}
        </div>
      </div>
    </DemoPanel>
  </>;
}
