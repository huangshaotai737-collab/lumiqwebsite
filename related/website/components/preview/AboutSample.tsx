import AboutContent from "@/components/AboutContent";
import {aboutSampleCopy} from "./about-sample-copy";

export default function AboutSample() {
  return <AboutContent
    copy={aboutSampleCopy}
    locale="zh-hant"
    videoLabels={{eyebrow: "關於我們", label: "LUMIQ 品牌宣傳片", playLabel: "播放 LUMIQ 品牌宣傳片"}}
  />;
}
