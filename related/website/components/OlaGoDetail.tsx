"use client";

import {useRef, useState, type CSSProperties, type KeyboardEvent} from "react";
import Image from "next/image";
import {useLocale} from "next-intl";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus} from "lucide-react";
import {Link} from "@/i18n/navigation";
import {useContentAdapter} from "@/components/content/useContentAdapter";
import {useProductTextReveal} from "@/components/useProductTextReveal";
import AddToCartButton from "@/components/cart/AddToCartButton";
import styles from "./OlaGoDetail.module.css";

const copy = {
  "zh-hant": {
    all:"所有產品", title:<>把陪伴，<br/>帶在身邊。</>, intro:"可拆卸的圓形螢幕，將熟悉的角色、日常資訊與提醒帶出家門。", included:"隨 LumiqOla 提供", explore:"探索產品細節",
    design:"小小圓盤，日常都在。", detailLabel:"探索 OlaGo 功能", sceneTitle:"陪你走進日常。", sceneLabel:"使用場景", previous:"上一個生活場景", next:"下一個生活場景",
    tabs:["今日資訊", "一鍵語音", "磁吸充電與同步", "SOS 警報"],
    details:["時間、天氣、步數與提醒，在圓形螢幕上一眼查看。熟悉的角色也跟著你出門。", "按一下錄下聲音，記下沿途的想法，也能與朋友及角色互動。", "回家後放回 Ola 磁吸底座，OlaGo 便會自動充電與同步。", "需要引起周圍注意時，使用高響度 SOS 警報。"],
    alts:["OlaGo 圓形螢幕顯示時間、天氣與步數", "在家中手持 OlaGo 記錄語音", "OlaGo 與家中的 LumiqOla 主機", "OlaGo 圓盤機身及側邊按鍵"],
    scenes:["出門前，看看今日資訊。", "散步時，熟悉的陪伴隨行。", "想起什麼，就用聲音記下。", "回到家，和 Ola 再次相連。"],
    sceneAlts:["在玄關查看 OlaGo 的女性", "戶外手持 OlaGo 查看資訊的女性", "在沙發旁手持 OlaGo 的男性", "在家中將 OlaGo 帶回 Ola 主機旁的女性"],
    pair:"Ola 的陪伴，隨你同行。", pairBody:"出門時帶走 OlaGo，回家後放回磁吸底座。角色、資訊與日常互動，延續在兩部裝置之間。", meet:"認識 LumiqOla", specs:["可拆卸圓形螢幕", "一鍵錄音", "磁吸充電與自動同步", "高響度 SOS 警報"],
  },
  en: {
    all:"All products", title:<>Take your companion<br/>with you.</>, intro:"A detachable round display brings your familiar character, daily information and reminders along.", included:"Included with LumiqOla", explore:"Explore product details",
    design:"A small disc. An everyday companion.", detailLabel:"Explore OlaGo features", sceneTitle:"Along for your everyday.", sceneLabel:"Everyday scenes", previous:"Previous scene", next:"Next scene",
    tabs:["Today at a glance", "One-touch voice", "Charge and sync", "SOS alarm"], details:["See the time, weather, steps and reminders on the round display, with your familiar character along for the day.", "Record a thought with one touch, and interact with friends and your character.", "Place OlaGo back on Ola’s magnetic dock to charge and sync automatically.", "Use the loud SOS alarm when you need to draw attention nearby."],
    alts:["OlaGo round screen showing time, weather and steps", "Holding OlaGo at home to record a voice note", "OlaGo alongside the LumiqOla device at home", "OlaGo disc and side buttons"], scenes:["Check your day before heading out.", "Bring a familiar companion on your walk.", "Capture a thought with your voice.", "Back home, reconnect with Ola."], sceneAlts:["Woman checking OlaGo by the doorway", "Woman holding OlaGo outdoors", "Man holding OlaGo beside a sofa", "Woman bringing OlaGo back to Ola at home"],
    pair:"Ola’s companionship goes with you.", pairBody:"Take OlaGo when you head out. Place it back on the magnetic dock when you return, keeping your character and daily interactions connected.", meet:"Meet LumiqOla", specs:["Detachable round display", "One-touch voice recording", "Magnetic charging and auto sync", "Loud SOS alarm"],
  },
  ja: {
    all:"すべての製品", title:<>いつもの仲間を、<br/>そばに。</>, intro:"取り外せる円形ディスプレイで、おなじみのキャラクターや日々の情報、リマインダーを持ち歩けます。", included:"LumiqOla に付属", explore:"製品の詳細を見る",
    design:"小さな円盤に、毎日を。", detailLabel:"OlaGo の機能", sceneTitle:"日々のお出かけに。", sceneLabel:"利用シーン", previous:"前のシーン", next:"次のシーン",
    tabs:["今日の情報", "ワンタッチ音声録音", "充電と同期", "SOS アラーム"], details:["時刻、天気、歩数、リマインダーを円形画面で確認。おなじみのキャラクターも一緒です。", "ワンタッチで思いついたことを録音。友人やキャラクターとの交流にも。", "Ola のマグネット式ドックに戻すと、自動で充電と同期を行います。", "周囲に注意を促したいときに、大音量の SOS アラームを使えます。"],
    alts:["時刻、天気、歩数を表示する OlaGo", "自宅で OlaGo を手に持つ様子", "自宅の LumiqOla と OlaGo", "OlaGo の円形本体と側面ボタン"], scenes:["出かける前に、今日の情報を。", "散歩にも、いつもの仲間と。", "思いついたら、声で記録。", "帰宅したら、Ola とつながる。"], sceneAlts:["玄関で OlaGo を確認する女性", "屋外で OlaGo を持つ女性", "ソファのそばで OlaGo を持つ男性", "Ola のそばに OlaGo を持ち帰る女性"],
    pair:"Ola の仲間を、外へ。", pairBody:"外出時には OlaGo を持って。帰宅したらマグネット式ドックに戻して、キャラクターや日々のやり取りをつなぎます。", meet:"LumiqOla を見る", specs:["取り外せる円形画面", "ワンタッチ録音", "マグネット充電と自動同期", "大音量 SOS アラーム"],
  },
};

export default function OlaGoDetail() {
  const cms = useContentAdapter();
  const locale = useLocale() as keyof typeof copy;
  const c = copy[locale];
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [scene, setScene] = useState(0);
  const [motion, setMotion] = useState(false);
  useProductTextReveal(root, "h1, h2, [data-scroll-copy]");
  const product = cms.snapshot.products["ola-go"];
  const detailImages = ["/assets/products/lumiq-ola-go.png", "/assets/product-scenes-20261103/olago-journal.webp", "/assets/product-scenes-20261103/olago-home.webp", "/assets/ola-go-detail/original-20260915/ola-go-three-quarter.png"];
  const sceneImages = ["weather", "outdoor", "journal", "home"];

  function moveScene(direction:number, animate:boolean) {
    const gallery = rail.current!;
    const step = (gallery.children[1] as HTMLElement).offsetLeft - (gallery.children[0] as HTMLElement).offsetLeft;
    const next = (scene + direction + sceneImages.length) % sceneImages.length;
    gallery.scrollTo({left:next * step, behavior:animate && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"});
  }

  function moveDetail(event:KeyboardEvent<HTMLButtonElement>, index:number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % c.tabs.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + c.tabs.length - 1) % c.tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = c.tabs.length - 1;
    else return;
    event.preventDefault(); setMotion(false); setSelected(next);
    document.getElementById(`olago-tab-${next}`)!.focus();
  }

  return <main ref={root} className={styles.page} style={{"--pearl-image":`url("${cms.url("/assets/subpage-backgrounds-20260915/products.webp")}")`} as CSSProperties}>
    <section className={styles.hero} aria-labelledby="olago-title">
      <Link href="/products" className={styles.back}><ArrowLeft size={20}/>{c.all}</Link>
      <div className={styles.heroStage}>
        <figure className={styles.heroVisual}><Image src={cms.url("/assets/ola-go-detail/original-20260915/ola-go-three-quarter.png")} alt={c.alts[3]} fill preload sizes="(max-width:900px) 80vw, 36vw"/></figure>
        <div className={styles.heroCopy}><p className={styles.productName}>{product.name}</p><h1 id="olago-title">{c.title}</h1><p className={styles.intro}>{c.intro}</p><div className={styles.purchase}><span>{product.price.kind === "usd" ? `USD ${product.price.amount}` : c.included}</span><AddToCartButton productId="ola-go" variant="buy-now" className={styles.primary}/></div></div>
      </div>
      <a href="#olago-design" className={styles.scrollCue} aria-label={c.explore}><ArrowDown size={17}/></a>
    </section>

    <section id="olago-design" className={styles.designChapter} aria-labelledby="olago-design-title">
      <div className={styles.heading}><p className={styles.eyebrow} data-scroll-copy="">01 / LumiqOlaGo</p><h2 id="olago-design-title">{c.design}</h2></div>
      <div className={styles.design} data-motion={motion}>
        <div className={styles.detailVisual}>
          {detailImages.map((src,index)=><div key={src} className={styles.detailImage} data-active={selected===index} data-photo={index===1 || index===2} aria-hidden={selected!==index}><Image src={cms.url(src)} alt={c.alts[index]} fill sizes="(max-width:700px) 90vw, 55vw"/></div>)}
        </div>
        <div className={styles.detailCopy}>
          <div className={styles.tabs} role="tablist" aria-label={c.detailLabel} aria-orientation="vertical">
            {c.tabs.map((label,index)=><button key={label} id={`olago-tab-${index}`} role="tab" aria-selected={selected===index} aria-controls="olago-detail-panel" tabIndex={selected===index ? 0 : -1} onClick={event=>{setMotion(event.detail>0);setSelected(index);}} onKeyDown={event=>moveDetail(event,index)}><span className={styles.tabIcon}><Plus size={14}/></span>{label}</button>)}
          </div>
          <div id="olago-detail-panel" role="tabpanel" aria-labelledby={`olago-tab-${selected}`} tabIndex={0} className={styles.detailDescription}><p>{c.details[selected]}</p></div>
        </div>
      </div>
    </section>

    <section className={styles.everyday} aria-labelledby="olago-scenes-title">
      <div className={styles.galleryHeading}><p className={styles.eyebrow} data-scroll-copy="">02 / {c.sceneLabel}</p><h2 id="olago-scenes-title">{c.sceneTitle}</h2></div>
      <div ref={rail} className={styles.rail} role="region" aria-label={c.sceneLabel} tabIndex={0} onScroll={()=>{const gallery=rail.current!; const step=(gallery.children[1] as HTMLElement).offsetLeft-(gallery.children[0] as HTMLElement).offsetLeft; setScene(Math.round(gallery.scrollLeft/step));}} onKeyDown={event=>{if(event.key==="ArrowLeft" || event.key==="ArrowRight"){event.preventDefault();moveScene(event.key==="ArrowLeft" ? -1 : 1,false);}}}>
        {sceneImages.map((name,index)=><article key={name} className={styles.scene}><figure><Image src={cms.url(`/assets/product-scenes-20261103/olago-${name}.webp`)} alt={c.sceneAlts[index]} width={2368} height={1776} sizes="(max-width:900px) 90vw, 72vw"/></figure><p>{c.scenes[index]}</p></article>)}
      </div>
      <div className={styles.galleryControls}><div className={styles.progress} aria-hidden="true"><span style={{transform:`translateX(${scene*100}%)`}}/></div><span className={styles.counter} aria-live="polite">0{scene+1}<span>/ 04</span></span><button aria-label={c.previous} onClick={event=>moveScene(-1,event.detail>0)}><ArrowLeft size={20}/></button><button aria-label={c.next} onClick={event=>moveScene(1,event.detail>0)}><ArrowRight size={20}/></button></div>
    </section>

    <section className={styles.pair} aria-labelledby="olago-pair-title">
      <div className={styles.pairVisual}><Image src={cms.url("/assets/product-scenes-20261103/olago-home.webp")} alt={c.alts[2]} width={2368} height={1776} sizes="(max-width:900px) 92vw, 45vw"/></div>
      <div className={styles.pairCopy}><p className={styles.eyebrow} data-scroll-copy="">03 / LumiqOla + OlaGo</p><h2 id="olago-pair-title">{c.pair}</h2><p data-scroll-copy="">{c.pairBody}</p><Link href="/products/ola" className={styles.textLink}>{c.meet}<ArrowUpRight size={17}/></Link></div>
    </section>
    <div className={styles.specs}>{c.specs.map((label,index)=><p key={label}><span>0{index+1}</span>{label}</p>)}</div>
  </main>;
}
