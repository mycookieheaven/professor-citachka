"use client";

import { useEffect } from "react";

/**
 * Liveliness for the personal pages.
 *
 * The study pages mount StudyAtmosphere, which owns the motion preference and the
 * Calm/Lively controls. The personal pages used to mount nothing, so the document kept
 * the shipped `data-motion="calm"` and every lively rule in lively.css stayed switched
 * off: no aurora, no reveals, nothing moving. That is what made the front of the site
 * feel static while the study app felt alive.
 *
 * This component owns the same attribute on those routes, reading the same storage key
 * so a reader who chose Calm anywhere keeps Calm everywhere. It also draws two pieces
 * of feedback that work on any page: a scroll progress line and a soft pointer glow.
 *
 * Everything here is opt out by construction. Reduced motion sets calm and removes the
 * glow; a browser without JavaScript never runs this file and keeps the shipped calm
 * attribute, so the site is fully readable with no motion at all.
 */
const KEY = "citachka-atmosphere-v1";

export function LivelyHome() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      let motion: "lively" | "calm" = "lively";
      try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
        if (saved && (saved.motion === "calm" || saved.focus === true)) motion = "calm";
      } catch {
        /* Unreadable storage means the default, which is lively. */
      }
      if (reduced.matches) motion = "calm";
      root.dataset.motion = motion;
      window.dispatchEvent(new Event("citachka-atmosphere-change"));
    };

    apply();
    reduced.addEventListener?.("change", apply);
    window.addEventListener("storage", apply);
    return () => {
      reduced.removeEventListener?.("change", apply);
      window.removeEventListener("storage", apply);
    };
  }, []);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
    let frame = 0;
    const paint = () => {
      frame = 0;
      if (!bar) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, doc.scrollTop / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const glow = document.querySelector<HTMLElement>("[data-pointer-glow]");
    if (!glow) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      document.documentElement.style.setProperty("--px", `${x}px`);
      document.documentElement.style.setProperty("--py", `${y}px`);
      glow.dataset.pointerGlow = "on";
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="site-progress" data-scroll-progress aria-hidden="true" />
      <div className="pointer-glow" data-pointer-glow aria-hidden="true" />
    </>
  );
}
