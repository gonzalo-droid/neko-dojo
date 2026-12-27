import Consent from "@/components/shared/Consent";
import { gabarito } from "@/lib/fonts/gabarito";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`theme-goals ${gabarito.variable} min-h-screen bg-canvas font-body text-ink`}>{children}<Consent /></div>;
}
