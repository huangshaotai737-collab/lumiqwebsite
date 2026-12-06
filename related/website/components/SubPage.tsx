import Heading from "@/components/Heading";
import type { ReactNode } from "react";

interface SubPageProps {
  className?: string;
  eyebrow?: string;
  title: string;
  titlePath?: string;
  introPath?: string;
  intro?: string;
  heroMedia?: ReactNode;
  children: ReactNode;
}

export default function SubPage({ className, eyebrow, title, titlePath, intro, introPath, heroMedia, children }: SubPageProps) {
  return (
    <main className={`subpage${className ? ` ${className}` : ""}`}>
      <section className="subpage-hero">
        <div className="container">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <Heading as="h1" className="serif subpage-title" data-cms-path={titlePath}>{title}</Heading>
          {intro && <p className="subpage-intro" data-cms-path={introPath}>{intro}</p>}
          {heroMedia}
        </div>
      </section>
      <section className="subpage-body">
        <div className="container prose">{children}</div>
      </section>
    </main>
  );
}
