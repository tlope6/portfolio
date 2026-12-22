"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Lets a background drift gently toward the mouse, which makes it feel deeper
export default function FollowPointer({ children }: { children: ReactNode }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      // quickTo is GSAP's fast path for something that updates on every mouse move
      const moveX = gsap.quickTo(layerRef.current, "x", { duration: 0.8, ease: "power3" });
      const moveY = gsap.quickTo(layerRef.current, "y", { duration: 0.8, ease: "power3" });

      function follow(event: PointerEvent) {
        moveX((event.clientX / window.innerWidth - 0.5) * 40);
        moveY((event.clientY / window.innerHeight - 0.5) * 40);
      }
      window.addEventListener("pointermove", follow);
      return () => window.removeEventListener("pointermove", follow);
    });
  });

  // It's a little bigger than the screen, so its edges never show
  return (
    <div ref={layerRef} className="absolute -inset-6">
      {children}
    </div>
  );
}
