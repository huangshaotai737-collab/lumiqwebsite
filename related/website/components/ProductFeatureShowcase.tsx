"use client";

import {useState, type CSSProperties, type KeyboardEvent, type ReactNode} from "react";
import {Plus} from "lucide-react";
import styles from "./ProductFeatureShowcase.module.css";

export type ProductFeatureSlide = {
  id: string;
  label: string;
  labelPath?: string;
  description: ReactNode;
  descriptionPath?: string;
  mediaPath?: string;
  preview?: ReactNode;
  media: ReactNode | ((active:boolean) => ReactNode);
};

type ShowcaseProps = {id:string; title:ReactNode; titlePath?:string; label:string; slides:ProductFeatureSlide[]};

export default function ProductFeatureShowcase({id, title, titlePath, label, slides}:ShowcaseProps) {
  const [selected,setSelected] = useState(0);
  const [expanded,setExpanded] = useState<number|null>(null);
  const [motion,setMotion] = useState(false);

  function select(index:number,animate:boolean) {
    setMotion(animate);
    setSelected(index);
    setExpanded(current=>current===index ? null : index);
  }

  function move(event:KeyboardEvent<HTMLButtonElement>,index:number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index+1)%slides.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index+slides.length-1)%slides.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = slides.length-1;
    else return;
    event.preventDefault();
    setMotion(false); setSelected(next); setExpanded(next);
    document.getElementById(`${id}-control-${slides[next].id}`)!.focus();
  }

  return <section id={id} className={styles.chapter} aria-labelledby={`${id}-title`} data-product-showcase="">
    <h2 id={`${id}-title`} className={styles.heading} data-cms-path={titlePath}>{title}</h2>
    <div className={styles.stage} data-showcase-stage="" data-motion={motion}>
      <div className={styles.visual}>
        {slides.map((slide,index)=><div key={slide.id} className={styles.media} data-showcase-media={slide.id} data-cms-path={slide.mediaPath} data-active={selected===index} aria-hidden={selected!==index} inert={selected!==index}>{slide.preview && expanded !== index ? slide.preview : typeof slide.media === "function" ? slide.media(selected===index) : slide.media}</div>)}
      </div>
      <div className={styles.controls} data-showcase-controls="" aria-label={label}>
        {slides.map((slide,index)=><div key={slide.id} className={styles.item} style={{"--pill-letters":slide.label.length} as CSSProperties} data-showcase-item={slide.id} data-open={expanded===index}>
          <button type="button" id={`${id}-control-${slide.id}`} data-cms-path={slide.labelPath} aria-label={slide.label} aria-expanded={expanded===index} aria-controls={`${id}-description-${slide.id}`} onClick={event=>select(index,event.detail>0)} onKeyDown={event=>move(event,index)}>
            <span className={styles.pillLabel}><span className={styles.icon} aria-hidden="true"><Plus size={14.4} strokeWidth={1.5} absoluteStrokeWidth/></span>{slide.label}</span>
          </button>
          <div id={`${id}-description-${slide.id}`} className={styles.description} role="region" aria-labelledby={`${id}-control-${slide.id}`} aria-hidden={expanded!==index} inert={expanded!==index}><div><div className={styles.descriptionCopy} data-cms-path={slide.descriptionPath}>{slide.description}</div></div></div>
        </div>)}
      </div>
    </div>
  </section>;
}
