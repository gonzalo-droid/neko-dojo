import { ViewTransition } from "react";

type Props = {
  slug: string;
  part: "card" | "screen" | "icon" | "phone";
  children: React.ReactNode;
};

/**
 * One piece of an app that exists on both sides of a link: its card in the studio and its
 * screen on the landing, its icon, its phone. When the visitor follows the link, the browser
 * moves the piece from one page to the other instead of cutting. The motion is under
 * "Opening an app" in globals.css. Use each piece once per page.
 */
export default function AppMorph({ slug, part, children }: Props) {
  // Card and screen are the same piece, so they share the name. The browser keeps the class of
  // the side it arrives at, and that tells the CSS whether the app is opening or closing.
  return (
    <ViewTransition name={`${slug}-${part === "screen" ? "card" : part}`} share={`app-${part}`} default="none">
      {children}
    </ViewTransition>
  );
}

/** The landing's side of the card: a layer behind the page, in the colour of its opening section (bg-* class). */
export function AppScreen({ slug, bg }: { slug: string; bg: string }) {
  return (
    <AppMorph slug={slug} part="screen">
      <div aria-hidden="true" className={`app-plane fixed inset-0 -z-10 ${bg}`} />
    </AppMorph>
  );
}
