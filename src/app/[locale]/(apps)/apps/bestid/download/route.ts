import type { NextRequest } from "next/server";
import { getApp } from "@/content/apps";
import { getLocale } from "@/lib/locale";
import { storeRedirect } from "@/lib/store-redirect";

// The store link BestID opens from Settings (built into the app as /apps/bestid/descargar, see next.config.ts).
export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  return storeRedirect(request, getApp("bestid"), await getLocale(params));
}
