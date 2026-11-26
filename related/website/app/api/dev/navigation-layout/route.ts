import {mkdir, readFile, writeFile} from "node:fs/promises";
import {dirname, resolve} from "node:path";
import {navigationItemIds, type NavigationLayout} from "@/lib/navigation-layout";

const file = resolve(process.cwd(), "../../outputs/navigation-layout-20261126/layout.json");

export async function GET() {
  if (process.env.NODE_ENV !== "development") return new Response(null, {status:404});
  try {
    return Response.json(JSON.parse(await readFile(file, "utf8")), {headers:{"Cache-Control":"no-store"}});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return Response.json(null);
    throw error;
  }
}

export async function POST(request:Request) {
  if (process.env.NODE_ENV !== "development") return new Response(null, {status:404});
  const origin = new URL(request.url);
  origin.host = request.headers.get("host")!;
  if (request.headers.get("origin") !== origin.origin) return new Response(null, {status:403});
  let layout:NavigationLayout;
  try { layout = await request.json(); }
  catch { return Response.json({error:"布局数据格式不正确。"}, {status:400}); }
  const finite = (value:unknown):value is number => typeof value === "number" && Number.isFinite(value);
  if (!layout || !finite(layout.viewportWidth) || layout.viewportWidth < 1200 || !finite(layout.barWidth) || layout.barWidth < 500 || layout.barWidth > 4000 ||
    !finite(layout.barHeight) || layout.barHeight < 30 || layout.barHeight > 200 || !Array.isArray(layout.items) || layout.items.length !== navigationItemIds.length ||
    layout.items.some((item,index) => !item || item.id !== navigationItemIds[index] || typeof item.label !== "string" || item.label.length > 40 ||
      ![item.x,item.y,item.width,item.height].every(finite) || item.x < 0 || item.width <= 0 || item.height <= 0 || item.y < 0 || item.y + item.height > layout.barHeight + 1 ||
      item.x + item.width > layout.barWidth + 1 || (index > 0 && item.x < layout.items[index - 1].x + layout.items[index - 1].width))) {
    return Response.json({error:"项目的位置或尺寸不正确，请重新调整。"}, {status:400});
  }
  await mkdir(dirname(file), {recursive:true});
  await writeFile(file, JSON.stringify({...layout, savedAt:new Date().toISOString()}, null, 2) + "\n");
  return Response.json({saved:true});
}
