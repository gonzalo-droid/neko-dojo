"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/** Sends one GA4 event the first time half of its content is on screen (GA4 adds the page path). */
export default function TrackView({ event, children }: { event: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        track(event, {});
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [event]);
  return <div ref={ref}>{children}</div>;
}
