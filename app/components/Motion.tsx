"use client";

import { useEffect } from "react";

const RISE = ".about__photo, .values li, .services > li, .fields li, .card, .steps li, .asks div";
const FILL = ".services > li, .steps li:not(.steps__go), .asks div";

/**
 * Cards rise in as they are scrolled to, and the logo's dot fills them from where the pointer comes in.
 * Cards are only hidden from here, so without scripts, or with less motion asked for, they are simply there.
 */
export function Motion() {
  useEffect(() => {
    const fills = [...document.querySelectorAll<HTMLElement>(FILL)];
    const aim = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    fills.forEach((el) => { el.addEventListener("pointerenter", aim); el.addEventListener("pointerleave", aim); });

    const cards = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? [] : [...document.querySelectorAll<HTMLElement>(RISE)];
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        const el = target as HTMLElement;
        el.style.setProperty("--wait", `${i * 80}ms`);
        el.dataset.rise = "in";
        io.unobserve(el);
      });
    }, { threshold: 0.12 });
    // Only what is still below the screen waits; nothing already in view blinks out.
    cards.filter((el) => el.getBoundingClientRect().top > window.innerHeight).forEach((el) => { el.dataset.rise = "wait"; io.observe(el); });

    return () => {
      io.disconnect();
      cards.forEach((el) => { delete el.dataset.rise; });
      fills.forEach((el) => { el.removeEventListener("pointerenter", aim); el.removeEventListener("pointerleave", aim); });
    };
  }, []);
  return null;
}
