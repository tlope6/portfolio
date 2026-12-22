"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

// Makes the page glide when you scroll or use the taskbar links.
// Lenis turns this off by itself for visitors who ask for less motion.
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ anchors: true, stopInertiaOnNavigate: true });

    // Run Lenis on GSAP's clock, so scrolling and animations stay in step
    const update = (seconds: number) => lenis.raf(seconds * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Clean up when the visitor leaves this page
    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return null;
}
