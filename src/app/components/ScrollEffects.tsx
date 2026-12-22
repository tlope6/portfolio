"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Animates anything inside it that is marked data-drift, data-reveal or data-chips.
// Things only move, they never start invisible, so the page is always readable.
export default function ScrollEffects({ children }: { children: ReactNode }) {
  const areaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const area = areaRef.current;
      if (!area) return;

      // Only animate for visitors who haven't asked for less motion
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // The wallpaper drifts slowly while the page scrolls
        gsap.to("[data-drift]", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: area, start: "top top", end: "bottom bottom", scrub: true },
        });

        // Each window slides up as it comes into view
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((panel) => {
          if (panel.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(panel, {
            y: 90,
            scale: 0.95,
            duration: 0.8,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: panel.parentElement, start: "top 90%", once: true },
          });
        });

        // The skills hop into place one after another
        gsap.utils.toArray<HTMLElement>("[data-chips]").forEach((list) => {
          gsap.from(list.children, {
            y: 16,
            rotation: () => gsap.utils.random(-10, 10),
            duration: 0.5,
            ease: "back.out(2)",
            stagger: 0.04,
            scrollTrigger: { trigger: list, start: "top 90%", once: true },
          });
        });

        // Opening a job changes the page's height, so measure again
        const measure = () => ScrollTrigger.refresh();
        area.addEventListener("toggle", measure, true);
        return () => area.removeEventListener("toggle", measure, true);
      });
    },
    { scope: areaRef },
  );

  return <div ref={areaRef}>{children}</div>;
}
