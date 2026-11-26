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
    {intro && <div className={styles.intro} data-scroll-copy="">{intro}</div>}
  </header>;
}

/** Keep the full approved copy available, without displaying every paragraph at once. */
export function ProductFeatureRows({items,navigationLabel}:{items:ProductIndexItem[];navigationLabel?:string}) {
  const rows = <ul className={styles.detailGrid}>
    {items.map((item,index)=><li key={`${item.title}-${index}`}>
      {item.href ? <a className={styles.detailLink} href={item.href}><span className={styles.detailTitle}>{item.title}</span><svg className={styles.detailArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" focusable="false"><path d="M6 18 18 6M6 6h12v12"/></svg></a>
        : <details><summary><span className={styles.detailTitle}>{item.title}</span><span className={styles.expandIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" focusable="false"><circle cx="12" cy="12" r="11.5" strokeOpacity=".2"/><path d="M12 7v10M7 12h10" strokeWidth="1.3" strokeLinecap="round"/></svg></span></summary>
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
