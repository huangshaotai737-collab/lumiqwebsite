"use client";

import {useEffect, useRef, useState} from "react";

type LocalPhoto = {url: string; name: string};

/** Only decoded local object URLs reach the preview. No upload or persistent storage. */
export function useLocalPhotos(append = false) {
  const [photos, setPhotos] = useState<LocalPhoto[]>([]);
  const [invalid, setInvalid] = useState(false);
  const urls = useRef(new Set<string>());
  const revision = useRef(0);
  function release() {
    for (const url of urls.current) URL.revokeObjectURL(url);
    urls.current.clear();
  }
  useEffect(() => () => {revision.current++; release();}, []);
  function clear() {
    revision.current++;
    release();
    setPhotos([]);
    setInvalid(false);
  }
  async function select(files: File[]) {
    if (!files.length) return false;
    const version = ++revision.current;
    const decoded = await Promise.all(files.map(async file => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.src = url;
      try {
        await image.decode();
        return {url, name: file.name};
      } catch {
        URL.revokeObjectURL(url);
        return null;
      }
    }));
    const accepted = decoded.filter((photo): photo is LocalPhoto => photo !== null);
    if (version !== revision.current) {
      for (const photo of accepted) URL.revokeObjectURL(photo.url);
      return false;
    }
    setInvalid(accepted.length !== files.length);
    if (!accepted.length) return false;
    if (!append) release();
    for (const photo of accepted) urls.current.add(photo.url);
    setPhotos(previous => append ? [...previous, ...accepted] : accepted);
    return true;
  }
  return {photos, invalid, clear, select};
}
