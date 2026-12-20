"use client";

import { usePathname } from "next/navigation";
import { barePath } from "@/lib/paths";
import { QuoteBanner } from "./Brand";
import { StudyAtmosphere } from "./StudyAtmosphere";
import { LivelyHome } from "./LivelyHome";

const PERSONAL_SITE_ROUTES = new Set([
  "/", "/es", "/ru", "/art", "/photography", "/music", "/prose",
  "/game", "/es/game", "/ru/game", "/professorcitachka",
]);

/** Keeps study-only controls out of every personal cookieheaven page and dashboard. */
export function SiteChrome() {
  const pathname = barePath(usePathname());
  /* The personal pages have no study controls, but they do need the motion runtime:
     without it the document keeps data-motion="calm" and every lively effect stays off. */
  if (PERSONAL_SITE_ROUTES.has(pathname)) return <LivelyHome />;

  return (
    <>
      <QuoteBanner />
      <StudyAtmosphere />
    </>
  );
}
