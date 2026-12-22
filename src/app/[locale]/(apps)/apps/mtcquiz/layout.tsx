import type { Metadata } from "next";
import Consent from "@/components/shared/Consent";
import { outfit } from "@/lib/fonts/outfit";

// Safari on iPhone shows Apple's Smart App Banner (open/get MTCQuiz) on every MTCQuiz page.
export const metadata: Metadata = { other: { "apple-itunes-app": "app-id=6800840447" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`theme-mtcquiz ${outfit.variable} flex min-h-screen flex-col bg-canvas font-body text-ink`}>{children}<Consent /></div>;
}
