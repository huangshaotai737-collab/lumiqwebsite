"use client";

import {useCallback, useEffect, useRef, useState, type PointerEvent, type KeyboardEvent} from "react";
import {ArrowLeft, ArrowRight, MoveHorizontal, RotateCcw, Save} from "lucide-react";
import {navigationGaps, navigationItemIds, type NavigationLayout} from "@/lib/navigation-layout";
import styles from "./NavigationAdjuster.module.css";

const storageKey = "lumiq-navigation-adjust-20261126";
const labels = ["Logo", "首页", "产品", "品牌故事", "方案", "会员专区", "常见问题", "购物车", "语言"];

// Distribute the available whitespace in the same proportions after resizing.
function fitLayout(saved:NavigationLayout, base:NavigationLayout):NavigationLayout {
  const gaps = navigationGaps(saved);
  const free = base.barWidth - base.items.reduce((sum,item) => sum + item.width, 0);
  const ratio = free / gaps.reduce((sum,gap) => sum + gap, 0);
  let x = gaps[0] * ratio;
  return {...base, items:base.items.map((item,index) => {
    const positioned = {...item, x};
    x += item.width + gaps[index + 1] * ratio;
    return positioned;
  })};
}

export default function NavigationAdjuster() {
  const [layout,setLayout] = useState<NavigationLayout | null>(null);
  const [bar,setBar] = useState({left:0,top:0});
  const [selected,setSelected] = useState(2);
  const [status,setStatus] = useState("拖动顶部项目，或选择项目后用方向键微调。");
  const [saving,setSaving] = useState(false);
  const [wide,setWide] = useState(true);
  const current = useRef<NavigationLayout | null>(null);
  const baseline = useRef<NavigationLayout | null>(null);
  const elements = useRef<HTMLElement[]>([]);
  const drag = useRef<{index:number; pointer:number; clientX:number; origin:number} | null>(null);

  const apply = useCallback((next:NavigationLayout) => {
    current.current = next;
    next.items.forEach((item,index) => {
      elements.current[index].style.transform = `translateX(${item.x - baseline.current!.items[index].x}px)`;
    });
    setLayout(next);
  }, []);

  function remember() {
    try { localStorage.setItem(storageKey, JSON.stringify(current.current)); }
    catch { setStatus("浏览器未允许暂存，请点击“保存布局”。"); }
  }

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".site-nav")!;
    let disposed = false;
    let restore:NavigationLayout | null = null;
    const targets = [nav.querySelector<HTMLElement>(".nav-logo")!,
      ...nav.querySelectorAll<HTMLElement>(".site-desktop-nav > *"),
      nav.querySelector<HTMLElement>(".nav-actions > button")!, nav.querySelector<HTMLElement>(".lang-switch")!];
    const previousStyles = targets.map(element => ({transform:element.style.transform, transition:element.style.transition}));
    const wasInert = nav.inert;
    const measure = () => {
      const desktop = innerWidth >= 1200;
      setWide(desktop);
      nav.inert = desktop;
      if (!desktop) return;
      targets.forEach(element => {element.style.transform = "none";element.style.transition = "none";});
      const rect = nav.getBoundingClientRect();
      const base:NavigationLayout = {viewportWidth:innerWidth, barWidth:rect.width, barHeight:rect.height,
        items:targets.map((element,index) => {
          const box = element.getBoundingClientRect();
          return {id:navigationItemIds[index],label:labels[index],x:box.left - rect.left,y:box.top - rect.top,width:box.width,height:box.height};
        })};
      const saved = current.current ?? restore;
      baseline.current = base;
      elements.current = targets;
      setBar({left:rect.left,top:rect.top});
      apply(saved ? fitLayout(saved,base) : base);
    };
    async function initialize() {
      await document.fonts.ready;
      const response = await fetch("/api/dev/navigation-layout");
      if (response.ok) restore = await response.json();
      try {
        const local = localStorage.getItem(storageKey);
        if (local) restore = JSON.parse(local);
      } catch { setStatus("浏览器暂存不可用，保存布局仍可使用。"); }
      if (!disposed) {measure();window.addEventListener("resize",measure);}
    }
    initialize().catch(() => {if (!disposed) {measure();window.addEventListener("resize",measure);setStatus("未能读取上次布局，当前从官网布局开始。");}});
    return () => {
      disposed = true;
      window.removeEventListener("resize",measure);
      nav.inert = wasInert;
      targets.forEach((element,index) => Object.assign(element.style, previousStyles[index]));
    };
  }, [apply]);

  function move(index:number, x:number) {
    const previous = current.current!;
    const item = previous.items[index];
    const min = index === 0 ? 12 : previous.items[index - 1].x + previous.items[index - 1].width + 8;
    const max = index === previous.items.length - 1 ? previous.barWidth - item.width - 12 : previous.items[index + 1].x - item.width - 8;
    apply({...previous,items:previous.items.map((item,i) => i === index ? {...item,x:Math.max(min,Math.min(max,x))} : item)});
    setStatus("调整已暂存于浏览器。完成后点击“保存布局”。");
  }

  function pointerDown(event:PointerEvent<HTMLButtonElement>, index:number) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    event.preventDefault();
    event.currentTarget.focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelected(index);
    drag.current = {index,pointer:event.pointerId,clientX:event.clientX,origin:current.current!.items[index].x};
  }

  function pointerMove(event:PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (start?.pointer === event.pointerId) move(start.index,start.origin + event.clientX - start.clientX);
  }

  function pointerEnd(event:PointerEvent<HTMLButtonElement>) {
    if (drag.current?.pointer !== event.pointerId) return;
    drag.current = null;
    remember();
  }

  function keyDown(event:KeyboardEvent<HTMLButtonElement>, index:number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(index,current.current!.items[index].x + (event.key === "ArrowLeft" ? -1 : 1) * (event.shiftKey ? 10 : 1));
    remember();
  }

  async function save() {
    const snapshot = current.current!;
    setSaving(true);
    try {
      const response = await fetch("/api/dev/navigation-layout", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(snapshot)});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      remember();
      setStatus(current.current === snapshot ? "布局已保存。回到聊天告诉我“调好了”，我就按这套位置修改官网。" : "保存后又有调整，请再次保存最新布局。");
    } catch { setStatus("未能保存到文件，请保留此页并重新点击“保存布局”。"); }
    finally { setSaving(false); }
  }

  const gaps = layout ? navigationGaps(layout) : [];
  const item = layout?.items[selected];
  return <main className={styles.page} data-navigation-editor="">
    {wide && layout && <div className={styles.overlay} aria-label="导航栏横向调整">
      {layout.items.map((item,index) => <button key={item.id} type="button" role="slider" aria-orientation="horizontal" aria-label={`${item.label}横向位置`} aria-valuemin={0} aria-valuemax={Math.round(layout.barWidth - item.width)} aria-valuenow={Math.round(item.x)} aria-valuetext={`距导航栏左侧 ${Math.round(item.x)} 像素`} data-item={item.id} data-selected={selected === index}
        className={styles.handle} style={{left:bar.left + item.x,top:bar.top + item.y,width:item.width,height:item.height}}
        onFocus={()=>setSelected(index)} onPointerDown={event=>pointerDown(event,index)} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onKeyDown={event=>keyDown(event,index)}>
        <span className={styles.handleLabel}><MoveHorizontal size={12}/>{item.label}</span>
      </button>)}
      {gaps.map((gap,index) => <div key={index} className={styles.measure} style={{left:bar.left + (index === 0 ? 0 : layout.items[index - 1].x + layout.items[index - 1].width),top:bar.top + layout.barHeight + 18,width:Math.max(0,gap)}} aria-hidden="true">{gap >= 24 && <span>{Math.round(gap)}</span>}</div>)}
    </div>}

    <header className={styles.heading}><p>LUMIQ / 导航栏</p><h1>把间距调到刚刚好。</h1><p>拖动顶部任一项目，左右调整位置。上下位置和尺寸保持固定，相邻间距实时变化。</p></header>
    {!wide ? <div className={styles.notice}>请将浏览器窗口放大至 1200 像素以上，再调整完整导航栏。</div> : <section className={styles.workspace}>
      <div className={styles.controls}>
        <span className={styles.eyebrow}>当前项目</span><h2>{item?.label ?? "正在读取导航栏…"}</h2>
        <p>距导航栏左侧</p><div className={styles.nudge}>
          <button type="button" aria-label="向左移动一像素" disabled={!item} onClick={()=>{move(selected,item!.x - 1);remember();}}><ArrowLeft size={18}/></button>
          <label><input type="number" aria-label="横向位置，像素" disabled={!item} value={item ? Math.round(item.x) : ""} onChange={event=>{if(event.target.value !== "") move(selected,Number(event.target.value));}} onBlur={remember}/><span>px</span></label>
          <button type="button" aria-label="向右移动一像素" disabled={!item} onClick={()=>{move(selected,item!.x + 1);remember();}}><ArrowRight size={18}/></button>
        </div>
        <div className={styles.neighbors}><div><span>左侧间距</span><strong>{Math.round(gaps[selected] ?? 0)}<small> px</small></strong></div><div><span>右侧间距</span><strong>{Math.round(gaps[selected + 1] ?? 0)}<small> px</small></strong></div></div>
        <p className={styles.tip}>方向键移动 1 px，Shift + 方向键移动 10 px。项目保持原有顺序，靠近相邻项目时停止。</p>
        <button type="button" className={styles.save} disabled={!layout || saving} onClick={save}><Save size={17}/>{saving ? "正在保存…" : "保存布局"}</button>
        <button type="button" className={styles.reset} disabled={!layout} onClick={()=>{apply(baseline.current!);remember();setStatus("已恢复到当前官网的布局。需要保留时请保存。");}}><RotateCcw size={15}/>恢复官网布局</button>
      </div>
      <div className={styles.positions}><div className={styles.tableHeading}><h2>位置与间距</h2><span>导航宽度 {Math.round(layout?.barWidth ?? 0)} px</span></div>
        <table><thead><tr><th>项目</th><th>横向位置</th><th>左侧间距</th><th>右侧间距</th></tr></thead><tbody>{layout?.items.map((item,index)=><tr key={item.id} data-selected={selected === index}><th><button type="button" onClick={()=>setSelected(index)}>{item.label}</button></th><td>{Math.round(item.x)}</td><td>{Math.round(gaps[index])}</td><td>{Math.round(gaps[index + 1])}</td></tr>)}</tbody></table>
      </div>
    </section>}
    <p className={styles.status} role="status">{status}</p>
  </main>;
}
