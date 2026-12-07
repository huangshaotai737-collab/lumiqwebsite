"use client";

import {useState} from "react";
import {useTranslations} from "next-intl";
import Image from "@/components/content/ContentImage";
import LocalImage from "next/image";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {DemoPanel, useDemoCopy} from "./DemoPanel";
import {useLocalPhotos} from "./useLocalPhotos";
import styles from "./Tryouts.module.css";

const versions = [
  {key: "gold", slot: "asset_97a2d64f0d455ec5", defaultAlt: "金髮角色示範", image: "/assets/ola-detail/character-composite-20261202/character-gold.webp"},
  {key: "blue", slot: "asset_1f66db15b93c020d", defaultAlt: "藍髮角色示範", image: "/assets/ola-detail/character-composite-20261202/character-blue.webp"},
] as const;

export default function OlaCharacterTryout() {
  const {t, path} = useDemoCopy("ola");
  const error = useTranslations("BrandTryout.photo");
  const cms = useContentAdapter();
  const choices = versions.filter(option => !cms.hidden(option.image));
  const [selected, setSelected] = useState<string>("gold");
  const current = choices.find(option => option.key === selected) ?? choices[0];
  const {photos, invalid, select, clear} = useLocalPhotos();
  if (!current) return null;
  const slot = cms.slot(current.slot);
  return <DemoPanel id="ola-character-preview" title={t("title")} titlePath={path("title")}>
    <p data-cms-path={path("intro")}>{t("intro")}</p>
    <div className={styles.split}>
      <div>
        {photos[0] && <figure className={styles.reference}>
          <LocalImage unoptimized src={photos[0].url} alt={t("reference")} width={480} height={400}/>
          <figcaption data-cms-path={path("reference")}>{t("reference")}</figcaption>
        </figure>}
        <div className={styles.actions}>
          {(["photo", "camera"] as const).map(key => <label key={key} className={styles.file}>
            <span data-cms-path={path(key)}>{t(key)}</span>
            <input type="file" accept="image/*" capture={key === "camera" ? "user" : undefined} onChange={event => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = "";
              if (file) void select([file]);
            }}/>
          </label>)}
          {photos.length > 0 && <button type="button" onClick={clear} data-cms-path={path("remove")}>{t("remove")}</button>}
        </div>
        {invalid && <p role="alert">{error("error")}</p>}
      </div>
      <div>
        <figure className={styles.character}>
          <Image src={current.image} alt={slot.alt === current.defaultAlt ? t(current.key) : slot.alt} width={300} height={400} unoptimized/>
        </figure>
        <div className={styles.actions} role="group" aria-label={t("choose")}>
          {choices.map(option => <button key={option.key} type="button" aria-pressed={current.key === option.key}
            data-cms-path={path(option.key)} onClick={() => setSelected(option.key)}>{t(option.key)}</button>)}
        </div>
      </div>
    </div>
  </DemoPanel>;
}
