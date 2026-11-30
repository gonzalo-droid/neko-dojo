import Consent from "@/components/shared/Consent";
import { nunito } from "@/lib/fonts/nunito";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`theme-cozygiftdrop ${nunito.variable} min-h-screen bg-canvas font-body text-ink`}>{children}<Consent /></div>;
}
