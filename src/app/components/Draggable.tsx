"use client";

import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

type DraggableProps = {
  className: string;
  zIndex: number;
  // Fills the desktop instead of sitting where it was dragged
  isFull?: boolean;
  // Runs when the window is touched, to bring it to the front
  onFront?: () => void;
  children: ReactNode;
};

// Wraps a window so it can be moved by any part marked data-drag-handle
export default function Draggable({ className, zIndex, isFull = false, onFront, children }: DraggableProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  // How the drag began, or null when nothing is being dragged
  const drag = useRef<{ startX: number; startY: number; minX: number; maxX: number; minY: number; maxY: number } | null>(null);
  // How far the window has moved from where it opened
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as Element;
    const box = boxRef.current;
    const desktop = box?.parentElement;
    if (event.button !== 0 || isFull || !box || !desktop) return;
    if (!target.closest("[data-drag-handle]") || target.closest("button, a")) return;
    // Phones show one full-width window at a time, so there's nothing to drag
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const boxArea = box.getBoundingClientRect();
    const desktopArea = desktop.getBoundingClientRect();
    drag.current = {
      startX: event.clientX - offset.x,
      startY: event.clientY - offset.y,
      // The furthest it can go while the title bar stays reachable
      minX: offset.x + desktopArea.left - boxArea.left,
      maxX: offset.x + desktopArea.right - boxArea.right,
      minY: offset.y + desktopArea.top - boxArea.top,
      maxY: offset.y + desktopArea.bottom - boxArea.top - 48,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start) return;
    // Hold on to the mouse once it really moves, so plain clicks and double-clicks still work
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      if (event.buttons === 0) return stopDrag();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const x = event.clientX - start.startX;
    const y = event.clientY - start.startY;
    setOffset({
      x: Math.max(start.minX, Math.min(start.maxX, x)),
      y: Math.max(start.minY, Math.min(start.maxY, y)),
    });
  }

  function stopDrag() {
    drag.current = null;
  }

  return (
    <div
      ref={boxRef}
      onPointerDown={(event) => {
        onFront?.();
        startDrag(event);
      }}
      onFocusCapture={onFront}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      className={`absolute md:translate-x-(--drag-x) md:translate-y-(--drag-y) ${className} ${
        isFull ? "md:inset-2! md:w-auto! md:translate-none! md:pb-0!" : ""
      }`}
      style={{ zIndex, "--drag-x": `${offset.x}px`, "--drag-y": `${offset.y}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
