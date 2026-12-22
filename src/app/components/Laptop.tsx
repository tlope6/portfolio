"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Wallpaper from "./Wallpaper";

// How many keys to draw on the keyboard
const keys = Array.from({ length: 42 }, (_, index) => index);

export default function Laptop({ onEnter }: { onEnter: () => void }) {
  const laptopRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  // The styles that zoom in, or null before the visitor clicks Enter desktop
  const [zoom, setZoom] = useState<CSSProperties | null>(null);

  function enter() {
    const laptop = laptopRef.current?.getBoundingClientRect();
    const screen = screenRef.current?.getBoundingClientRect();
    if (laptop && screen) {
      const centerX = screen.left + screen.width / 2;
      const centerY = screen.top + screen.height / 2;
      // How much bigger the laptop's screen must get to cover the real one
      const scale = Math.max(window.innerWidth / screen.width, window.innerHeight / screen.height);
      setZoom({
        // Grow from the middle of the laptop's screen...
        transformOrigin: `${centerX - laptop.left}px ${centerY - laptop.top}px`,
        // ...while sliding that point to the middle of the real screen
        transform: `translate(${window.innerWidth / 2 - centerX}px, ${window.innerHeight / 2 - centerY}px) scale(${scale})`,
      });
    }
    onEnter();
  }

  return (
    <div
      ref={laptopRef}
      inert={zoom !== null}
      style={zoom ?? undefined}
      className="relative w-full max-w-3xl will-change-transform transition-transform duration-900 ease-in-out motion-reduce:transition-none"
    >
      {/* Lid: the lilac frame around the screen */}
      <div className="mx-auto w-11/12 rounded-t-2xl bg-lilac p-3 shadow-2xl sm:p-4">
        {/* Camera dot */}
        <div aria-hidden="true" className="mx-auto mb-2 size-2 rounded-full bg-ink" />

        {/* Screen */}
        <div
          ref={screenRef}
          className="relative flex min-h-72 items-center justify-center overflow-hidden rounded p-3 text-center text-ink sm:aspect-16/10 sm:min-h-0"
        >
          <Wallpaper kind="liquid" />
          <div
            className={`relative rounded-lg border-2 border-plum bg-paper p-5 shadow-xl transition-opacity duration-300 sm:p-8 ${
              zoom ? "opacity-0" : ""
            }`}
          >
            <h1 className="font-pixel text-4xl text-violet sm:text-6xl">Tatiana Lopez</h1>
            <p className="mt-3">I build prototypes that show people why a product matters to them.</p>
            <p className="mt-1">Technical Product Manager · Technical Sales Engineer</p>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={enter}
                className="rounded bg-violet px-4 py-2 font-bold text-white"
              >
                Enter desktop
              </button>
              <Link
                href="/quick"
                className="rounded border-2 border-violet px-4 py-2 font-bold text-violet"
              >
                Quick view
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Base: keyboard and trackpad. It's only decoration, so screen readers skip it. */}
      <div aria-hidden="true">
        <div className="bg-linear-to-b from-orchid to-lilac px-[10%] pt-2 pb-3 [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)]">
          <div className="grid grid-cols-14 gap-0.5 sm:gap-1">
            {keys.map((key) => (
              <span key={key} className="h-2 rounded-xs bg-plum sm:h-4" />
            ))}
          </div>
          <div className="mx-auto mt-2 h-5 w-1/4 rounded bg-mist sm:h-10" />
        </div>
        <div className="h-3 rounded-b-2xl bg-orchid shadow-2xl" />
      </div>
    </div>
  );
}
