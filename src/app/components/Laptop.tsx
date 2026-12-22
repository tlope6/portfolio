"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { WindowId } from "../content/icons";
import { portrait } from "../content/photos";
import Keyboard from "./Keyboard";
import LaptopScreen from "./LaptopScreen";
import useTyping from "./useTyping";
import Wallpaper from "./Wallpaper";

const name = "Tatiana Lopez";
const oneLiner = "I build prototypes that show people why a product matters to them.";
// The laptop types both, pressing enter in between
const script = `${name}\n${oneLiner}`;

// Shows the letters typed so far. The rest are there but see-through, so nothing jumps around.
function Typed({ text, count, hasCursor }: { text: string; count: number; hasCursor: boolean }) {
  return (
    <span aria-hidden="true">
      {text.slice(0, Math.max(0, count))}
      {hasCursor && (
        <span className="relative">
          <span className="absolute bottom-[0.1em] left-[0.06em] h-[0.95em] w-[0.09em] min-w-0.5 bg-violet motion-safe:animate-cursor" />
        </span>
      )}
      <span className="not-typed opacity-0">{text.slice(Math.max(0, count))}</span>
    </span>
  );
}

export default function Laptop({ onEnter }: { onEnter: (id?: WindowId) => void }) {
  const laptopRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  // The styles that zoom in, or null before the visitor clicks Enter desktop
  const [zoom, setZoom] = useState<CSSProperties | null>(null);
  // Keys the visitor is holding on their own keyboard
  const [held, setHeld] = useState<string[]>([]);

  // The note a visitor is writing to you, or null when it's closed
  const [note, setNote] = useState<string | null>(null);
  const isWriting = note !== null;

  const count = useTyping(script, 1300);
  const isTyping = count > 0 && count < script.length;

  // Which key the laptop is pressing for the letter it just typed
  const letter = script[count - 1];
  const pressed = [...held];
  if (isTyping && letter) {
    pressed.push(letter === "\n" ? "enter" : letter.toLowerCase());
    if (letter !== letter.toLowerCase()) pressed.push("shift");
  }

  // The drawn keyboard follows the visitor's real one. Typing starts a note, and Enter opens the desktop.
  useEffect(() => {
    function handleDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      setHeld((list) => (list.includes(key) ? list : [...list, key]));

      // Leave shortcuts alone, and anything typed in the note itself
      if (event.metaKey || event.ctrlKey || event.altKey || document.activeElement === noteRef.current) return;
      // Enter and space press whichever button is selected, so only use them when none is
      const nothingSelected = document.activeElement === document.body;
      if (key === "enter" && nothingSelected && !isWriting) enterRef.current?.click();
      if (event.key.length === 1 && (event.key !== " " || (nothingSelected && isWriting))) {
        event.preventDefault();
        setNote((text) => (text ?? "") + event.key);
        noteRef.current?.focus();
      }
    }
    function handleUp(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      // Macs don't report keys let go while cmd is down, so letting go of cmd clears them all
      setHeld((list) => (key === "meta" ? [] : list.filter((item) => item !== key)));
    }
    const letGo = () => setHeld([]);

    window.addEventListener("keydown", handleDown);
    window.addEventListener("keyup", handleUp);
    window.addEventListener("blur", letGo);
    return () => {
      window.removeEventListener("keydown", handleDown);
      window.removeEventListener("keyup", handleUp);
      window.removeEventListener("blur", letGo);
    };
  }, [isWriting]);

  // Clicking a key on the drawn keyboard types it. On phones the keys are too small to tap.
  function tapKey(key: string) {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    setHeld((list) => [...list, key]);
    setTimeout(() => setHeld((list) => list.filter((item) => item !== key)), 150);

    if (key === "enter" && !isWriting) enter();
    else if (key === "enter") setNote((text) => `${text ?? ""}\n`);
    else if (key === "backspace") setNote((text) => text && text.slice(0, -1));
    else if (key.length === 1) setNote((text) => (text ?? "") + key);
  }

  // Zooms into the desktop. Clicking an icon also says which window to open.
  function enter(id?: WindowId) {
    // If the lid is still opening, finish that first so the screen is measured correctly
    lidRef.current?.getAnimations().forEach((animation) => animation.finish());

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
    onEnter(id);
  }

  return (
    // Sizes in "cqw" are a percentage of the laptop's width, so every part shrinks and grows together
    <div
      ref={laptopRef}
      inert={zoom !== null}
      style={zoom ?? undefined}
      className="@container relative w-full max-w-[min(54rem,max(42rem,calc((100svh-3rem)*1.12)))] will-change-transform transition-transform duration-900 ease-in-out motion-reduce:transition-none"
    >
      {/* If JavaScript is off, show the text without typing it */}
      <noscript>
        <style>{".not-typed { opacity: 1 !important; }"}</style>
      </noscript>

      {/* Lid: a thin lilac shell around a dark frame */}
      <div
        ref={lidRef}
        className="relative mx-auto w-[86cqw] origin-bottom rounded-t-[2.4cqw] bg-linear-to-b from-[#d6c1f0] to-lilac p-[0.5cqw] pb-0 motion-safe:animate-lid"
      >
        <div className="rounded-t-[2cqw] bg-ink px-[1.4cqw] pt-[2.6cqw] pb-[2.2cqw]">
          {/* Webcam */}
          <div
            aria-hidden="true"
            className="absolute top-[1.4cqw] left-1/2 size-[0.9cqw] -translate-x-1/2 rounded-full bg-[#3b2a4d] ring-[0.2cqw] ring-[#2a1c38]"
          />

          {/* Screen */}
          <div
            ref={screenRef}
            className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-[0.6cqw] p-3 text-ink md:aspect-16/10 md:min-h-0 md:p-0"
          >
            <Wallpaper kind="liquid" />

            {/* Everything on the screen fades away as the zoom begins */}
            <div className={`w-full transition-opacity duration-300 ${zoom ? "opacity-0" : ""}`}>
              <LaptopScreen onOpen={enter} note={note} setNote={setNote} noteRef={noteRef}>
                <div className="p-4 md:p-[2cqw]">
                  <div className="flex items-center gap-4 md:gap-[2cqw]">
                    {portrait && (
                      <Image
                        src={portrait.src}
                        alt={portrait.alt}
                        width={300}
                        height={300}
                        preload
                        draggable={false}
                        className="aspect-square w-24 shrink-0 border-2 border-plum object-cover md:w-[15cqw]"
                      />
                    )}
                    <div className="min-w-0">
                      <h1 className="font-fancy text-3xl leading-tight text-violet md:text-[4.6cqw]">
                        <span className="sr-only">{name}</span>
                        <Typed text={name} count={count} hasCursor={count <= name.length} />
                      </h1>
                      <p className="mt-1 max-md:hidden md:mt-[0.6cqw] md:text-[max(0.85rem,2cqw)] md:leading-normal">
                        <span className="sr-only">{oneLiner}</span>
                        <Typed text={oneLiner} count={count - name.length - 1} hasCursor={count > name.length} />
                      </p>
    
                    </div>
                  </div>
                  {/* On a phone the one-liner goes under the photo, where there's room */}
                  <p className="mt-3 md:hidden">{oneLiner}</p>

                  <div className="mt-4 grid gap-3 md:mt-[1.8cqw] md:grid-cols-2 md:text-[max(0.8rem,1.85cqw)]">
                    <button ref={enterRef} type="button" onClick={() => enter()} className="keycap keycap-dark md:px-2">
                      Enter desktop
                      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M17 3v8H4M8 6.5L3.5 11 8 15.5" />
                      </svg>
                    </button>
                    <Link href="/quick" className="keycap keycap-light md:px-2">
                      Quick view
                    </Link>
                  </div>
                </div>
              </LaptopScreen>
            </div>
          </div>
        </div>
      </div>

      {/* A hint, for people with a keyboard */}
      <p className="pointer-events-none absolute inset-x-0 bottom-[6cqw] z-10 hidden text-center font-semibold text-[max(0.75rem,1.6cqw)] text-ink md:block">
        Click an icon, or type me a note
      </p>

      {/* Base. It's only decoration, so screen readers skip it. */}
      <div aria-hidden="true" className="relative">
        {/* Hinge */}
        <div className="mx-auto h-[1.2cqw] w-[80cqw] rounded-b-[0.4cqw] bg-linear-to-b from-[#2a1738] to-plum" />

        {/* The deck is a flat rectangle tilted away from you, which makes the far keys smaller */}
        <div className="h-[29cqw]">
          <div className="mx-auto h-[35cqw] w-[87cqw] origin-top transform-[perspective(200cqw)_rotateX(42deg)] bg-linear-to-b from-orchid via-lilac to-[#cdb4ee] px-[5cqw] pt-[1.6cqw]">
            <div className="h-[22cqw]">
              <Keyboard pressed={pressed} onTap={tapKey} />
            </div>
            <div className="mx-auto mt-[1.2cqw] h-[8.8cqw] w-[30cqw] rounded-[1cqw] border-[0.15cqw] border-orchid bg-[#c3a6e8]" />
          </div>
        </div>

        {/* Front edge, with the notch for opening the lid */}
        <div className="relative mx-auto h-[1.8cqw] w-[98.6cqw] rounded-b-[1.6cqw] bg-linear-to-b from-orchid to-plum shadow-[0_3cqw_4cqw_rgb(19_9_24/0.55)]">
          <div className="mx-auto h-[0.7cqw] w-[13cqw] rounded-b-[0.7cqw] bg-plum" />
        </div>
      </div>
    </div>
  );
}
