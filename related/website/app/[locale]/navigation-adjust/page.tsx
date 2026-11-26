import {notFound} from "next/navigation";
import SiteContentBoundary from "@/components/content/SiteContentBoundary";
import NavigationAdjuster from "@/components/NavigationAdjuster";

export const metadata = {title:"导航栏间距调整 · Lumiq", robots:{index:false, follow:false}};

export default function NavigationAdjustPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <SiteContentBoundary><NavigationAdjuster/></SiteContentBoundary>;
}
