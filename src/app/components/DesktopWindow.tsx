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
  isFull: boolean;
  onFocus: () => void;
  onClose: () => void;
  onToggleFull: () => void;
  children: ReactNode;
};

export default function DesktopWindow({
  title,
  isActive,
  isFull,
  onFocus,
  onClose,
  onToggleFull,
  children,
}: DesktopWindowProps) {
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
      className={`flex flex-col raised border-2 border-ink p-1.5 drop-shadow-[6px_6px_0_rgb(19_9_24/0.3)] ${
        isFull ? "md:h-full" : ""
      }`}
    >
      {/* Title bar: dark when this window is in front, pale when it isn't */}
      <div
        data-drag-handle
        onDoubleClick={onToggleFull}
        className={`flex items-center gap-3 py-1 pr-1 pl-3 select-none md:cursor-grab md:touch-none md:active:cursor-grabbing ${
          isActive ? "gloss-dark text-white" : "gloss-light text-ink"
        }`}
      >
        <h2 className="font-pixel text-lg">{title}</h2>
        {/* Grip lines, a hint that this bar can be dragged */}
        <span
          aria-hidden="true"
          className="h-3 flex-1 opacity-50 [background:repeating-linear-gradient(currentColor_0_1px,transparent_1px_4px)]"
        />
        <button
          type="button"
          onClick={onToggleFull}
          onDoubleClick={(event) => event.stopPropagation()}
          aria-label={isFull ? `Make ${title} smaller` : `Make ${title} full size`}
          className="raised raised-button hidden size-7 items-center justify-center text-ink md:flex"
        >
          <span aria-hidden="true" className={`border-2 border-current ${isFull ? "h-1.5 w-2.5" : "size-3.5"}`} />
        </button>
        <button
          type="button"
          onClick={onClose}
          onDoubleClick={(event) => event.stopPropagation()}
          aria-label={`Close ${title}`}
          className="raised raised-button size-7 leading-none text-ink"
        >
          ✕
        </button>
      </div>

      {/* Whatever you put inside the window */}
      <div className={`mt-1.5 min-h-0 overflow-hidden border-2 border-orchid text-ink ${isFull ? "md:flex-1 md:overflow-auto" : ""}`}>
        <div className={isFull ? "mx-auto max-w-4xl" : ""}>{children}</div>
      </div>
    </section>
  );
}
