import type { NextRequest } from "next/server";
import { campaignStores, getApp } from "@/content/apps";
import { getLocale } from "@/lib/locale";
import { storeRedirect } from "@/lib/store-redirect";

// The link both MTCQuiz apps share, after a passed exam and from Settings: /apps/mtcquiz/download (and /en/...).
export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  const app = getApp("mtcquiz");
  return storeRedirect(request, { ...app, stores: campaignStores(app, "compartir") }, await getLocale(params));
}
