import {useContentAdapter} from "@/components/content/useContentAdapter";
import type {olaCopy} from "@/lib/generated/platform/brand-quick-edit";

export function useOlaCopy() {
  const {snapshot,locale} = useContentAdapter();
  return snapshot.messages[locale].BrandOlaPage as typeof olaCopy[typeof locale];
}
