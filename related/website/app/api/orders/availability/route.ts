import {getOrderingCatalog} from "@/features/orders/service";
import {authConfigured} from "@/lib/auth/server";

export const dynamic = "force-dynamic";

/** The cart needs only the products it can order and their currencies. */
export async function GET() {
  const result = authConfigured() ? await getOrderingCatalog() : null;
  const catalog = result?.ok ? result.data : null;
  const available = catalog?.orderingEnabled && catalog.terms ? catalog.offerings : [];
  return Response.json(Object.fromEntries(available.map(item => [item.productId, item.currency])), {
    headers: {"Cache-Control": "private, no-store"},
  });
}
