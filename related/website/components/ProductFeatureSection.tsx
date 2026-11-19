import type {ReactNode} from "react";
import Heading from "@/components/Heading";
import ProductSceneFigure from "@/components/ProductSceneFigure";
import styles from "./ProductPresentation.module.css";

export type ProductVisual = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  position?: string;
  unoptimized?: boolean;
  showDetailLink?: boolean;
};
export type ProductIndexItem = {
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  href?: string;
};
export type ProductFeatureProps = {
  id?: string;
  className?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  items: ProductIndexItem[];
  image?: ProductVisual;
  media?: ReactNode;
  mediaLeft?: boolean;
  children?: ReactNode;
  navigationLabel?: string;
  preserveTitlePunctuation?: boolean;
};

export function ProductFeatureHeading({id,eyebrow,title,intro,preserveTitlePunctuation}:Pick<ProductFeatureProps,"id"|"eyebrow"|"title"|"intro"|"preserveTitlePunctuation">) {
  return <header className={styles.chapterHeading} data-product-heading="">
    {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
    <Heading as="h2" id={id} className={styles.chapterTitle} preservePunctuation={preserveTitlePunctuation}>{title}</Heading>
    {intro && <div className={styles.intro}>{intro}</div>}
  </header>;
}

/** Keep the full approved copy available, without displaying every paragraph at once. */
export function ProductFeatureRows({items,navigationLabel}:{items:ProductIndexItem[];navigationLabel?:string}) {
  const rows = <ul className={styles.detailGrid}>
    {items.map((item,index)=><li key={`${item.title}-${index}`}>
      {item.href ? <a className={styles.detailLink} href={item.href}>{item.title}<span aria-hidden="true">↗</span></a>
        : <details><summary><span>{item.title}</span><span aria-hidden="true">+</span></summary>
          <div className={styles.detailBody}>{item.eyebrow && <p>{item.eyebrow}</p>}{item.body}</div>
        </details>}
    </li>)}
  </ul>;
  return navigationLabel ? <nav aria-label={navigationLabel}>{rows}</nav> : rows;
}

export default function ProductFeatureSection({id,eyebrow,title,intro,items,image,media,children,navigationLabel,preserveTitlePunctuation}:ProductFeatureProps) {
  return <section className={styles.chapter} id={id} aria-labelledby={id ? `${id}-title`:undefined} tabIndex={id ? -1:undefined} data-product-chapter="">
    <ProductFeatureHeading id={id ? `${id}-title`:undefined} eyebrow={eyebrow} title={title} intro={intro} preserveTitlePunctuation={preserveTitlePunctuation}/>
    {(media || image) && <div className={styles.chapterMedia} data-product-visual="">
      {media ?? <ProductSceneFigure image={image} caption={eyebrow || title}/>}
    </div>}
    {children && <div className={styles.sectionOptions}>{children}</div>}
    <ProductFeatureRows items={items} navigationLabel={navigationLabel}/>
  </section>;
}
