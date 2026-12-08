"use client";
import {useEffect} from 'react';

/**
 * Rises content into place as it enters the viewport.
 *
 * Two safety properties matter more than the effect itself:
 *
 * 1. Nothing is hidden unless the document is explicitly lively. The hiding rule is
 *    scoped to html[data-motion="lively"], and that attribute is only ever set by the
 *    atmosphere component after it has read the reader's stored preference and their
 *    reduced-motion setting. A browser with JavaScript disabled keeps the shipped
 *    data-motion="calm" attribute, so every section is visible and this file does
 *    nothing at all.
 * 2. Anything that never intersects is revealed anyway. A stuck-hidden paragraph is a
 *    content bug, so a timer clears every waiting element whether or not the observer
 *    fired, and elements already on screen are never hidden in the first place.
 *
 * The element list is deliberately small and static. Animating the wrapper around a
 * whole lesson would fight the entrance animations motion.css already owns.
 */
const TARGETS = [
  '.study-map > li',
  '.professor-tip',
  '.curriculum-horizon li',
  '.home-section',
];
const MAX_ELEMENTS = 60;
const SAFETY_MS = 4000;

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    let observer: IntersectionObserver | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let marked: HTMLElement[] = [];

    const clear = () => {
      observer?.disconnect();
      observer = undefined;
      if (timer) clearTimeout(timer);
      timer = undefined;
      for (const element of marked) element.removeAttribute('data-reveal');
      marked = [];
    };

    const revealAll = () => {
      for (const element of marked) element.setAttribute('data-reveal', 'in');
    };

    const run = () => {
      clear();
      if (root.dataset.motion !== 'lively') return;
      if (typeof IntersectionObserver === 'undefined') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const elements = TARGETS
        .flatMap((selector) => Array.from(document.querySelectorAll<HTMLElement>(selector)))
        .slice(0, MAX_ELEMENTS);
      if (!elements.length) return;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in');
            observer?.unobserve(entry.target);
          }
        }
      }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});

      for (const element of elements) {
        /* Already on screen: leave it alone rather than blink it out and back in. */
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
        element.setAttribute('data-reveal', 'waiting');
        marked.push(element);
        observer.observe(element);
      }
      timer = setTimeout(revealAll, SAFETY_MS);
    };

    run();
    /* The atmosphere component announces a preference change on this event, which is
       how a reader switching from Calm to Lively gets the effect without a reload. */
    window.addEventListener('citachka-atmosphere-change', run);
    return () => {
      window.removeEventListener('citachka-atmosphere-change', run);
      clear();
    };
  }, []);

  return null;
}
