import type { NextRequest } from "next/server";
import { getApp } from "@/content/apps";
import { getLocale } from "@/lib/locale";
import { storeRedirect } from "@/lib/store-redirect";

// The link for posts and stories: /apps/animequote/download (and /en/...).
export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  return storeRedirect(request, getApp("animequote"), await getLocale(params));
}
