"use client";

import {useRef, useState} from "react";
import {useTranslations} from "next-intl";
import {ChevronLeft, ChevronRight} from "lucide-react";
import Image from "@/components/content/ContentImage";
import LocalImage from "next/image";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {DemoPanel, useDemoCopy} from "./DemoPanel";
import {useLocalPhotos} from "./useLocalPhotos";
import styles from "./Tryouts.module.css";

const sample = "/assets/orb-ui-20261102/gallery.webp";
type CheckIn = {id:number; name:string; done:boolean};

export default function OrbTryouts() {
  const {t, path} = useDemoCopy("orb");
  const error = useTranslations("BrandTryout.photo");
  const cms = useContentAdapter();
  const {photos, invalid, select, clear} = useLocalPhotos(true);
  const offset = cms.hidden(sample) ? 0 : 1;
  const count = photos.length + offset;
  const [index, setIndex] = useState(0);
  const selected = Math.max(0, Math.min(index, count - 1));
  const userPhoto = photos[selected - offset];
  const [name, setName] = useState("");
  const [tasks, setTasks] = useState<CheckIn[]>([]);
  const nextId = useRef(0);
  return <>
    <DemoPanel id="orb-photo-frame" title={t("frame")} titlePath={path("frame")}>
      <p data-cms-path={path("intro")}>{t("intro")}</p>
      {count > 0 && <figure className={styles.frame}>
        {userPhoto ? <LocalImage unoptimized src={userPhoto.url} alt={userPhoto.name} width={640} height={360}/> :
          <Image src={sample} alt={t("sample")} width={640} height={360}/>}
      </figure>}
      <div className={styles.actions}>
        {count > 1 && <>
          <button type="button" aria-label={t("previous")} onClick={() => setIndex((selected + count - 1) % count)}><ChevronLeft size={20}/></button>
          <span aria-live="polite">{selected + 1} / {count}</span>
          <button type="button" aria-label={t("next")} onClick={() => setIndex((selected + 1) % count)}><ChevronRight size={20}/></button>
        </>}
        <label className={styles.file}><span data-cms-path={path("add")}>{t("add")}</span>
          <input type="file" accept="image/*" multiple onChange={async event => {
            const files = Array.from(event.currentTarget.files ?? []);
            event.currentTarget.value = "";
            if (await select(files)) setIndex(count);
          }}/>
        </label>
        {photos.length > 0 && <button type="button" onClick={() => {clear(); setIndex(0);}}>{t("reset")}</button>}
      </div>
      {invalid && <p role="alert">{error("error")}</p>}
    </DemoPanel>
    <DemoPanel id="orb-check-in" title={t("checkin")} titlePath={path("checkin")}>
      <p data-cms-path={path("hint")}>{t("hint")}</p>
      <form className={styles.taskForm} onSubmit={event => {
        event.preventDefault();
        const value = name.trim();
        if (!value) return;
        const task = {id: nextId.current++, name: value, done: false};
        setTasks(previous => [...previous, task]);
        setName("");
      }}>
        <label className={styles.field}><span data-cms-path={path("task")}>{t("task")}</span>
          <input value={name} onChange={event => setName(event.currentTarget.value)}/>
        </label>
        <button type="submit" disabled={!name.trim()}>{t("addTask")}</button>
      </form>
      {tasks.length > 0 && <>
        <ul className={styles.tasks}>{tasks.map(task => <li key={task.id}><label>
          <input type="checkbox" checked={task.done} onChange={() => setTasks(previous => previous.map(item => item.id === task.id ? {...item, done: !item.done} : item))}/>{task.name}
        </label></li>)}</ul>
        <div className={styles.actions}>
          <span aria-live="polite">{t("total", {done: tasks.filter(task => task.done).length, total: tasks.length})}</span>
          <button type="button" onClick={() => setTasks([])}>{t("clear")}</button>
        </div>
      </>}
    </DemoPanel>
  </>;
}
