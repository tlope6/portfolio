"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// What every window needs
type DesktopWindowProps = {
  title: string;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  children: ReactNode;
};

export default function DesktopWindow({ title, isActive, onFocus, onClose, children }: DesktopWindowProps) {
  const windowRef = useRef<HTMLElement>(null);

  // Pop open the first time the window appears
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(windowRef.current, { scale: 0.85, opacity: 0, duration: 0.35, ease: "back.out(1.6)" });
    });
  });

  return (
    <section
      ref={windowRef}
      aria-label={title}
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      className="overflow-hidden rounded-lg border-2 border-plum bg-paper shadow-2xl"
    >
      {/* Title bar: dark when this window is in front, pale when it isn't */}
      <div
        data-drag-handle
        className={`flex items-center justify-between px-3 py-1 select-none md:cursor-grab md:touch-none md:active:cursor-grabbing ${
          isActive ? "bg-plum text-white" : "bg-lilac text-ink"
        }`}
      >
        <h2 className="font-pixel text-lg">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="size-7 rounded border-2 border-current leading-none"
        >
          ✕
        </button>
      </div>

      {/* Whatever you put inside the window */}
      <div className="text-ink">{children}</div>
    </section>
  );
}
