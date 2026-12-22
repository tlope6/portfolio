"use client";

import { useEffect } from "react";
import type { ReactNode, RefObject } from "react";
import { email } from "../content/about";
import { icons } from "../content/icons";
import type { WindowId } from "../content/icons";
import DesktopIcon from "./DesktopIcon";
import MiniWindow from "./MiniWindow";

type LaptopScreenProps = {
  // What goes in the hello window
  children: ReactNode;
  // Zooms into the desktop with one window open
  onOpen: (id: WindowId) => void;
  // The note a visitor is writing, or null when the note is closed
  note: string | null;
  setNote: (note: string | null) => void;
  noteRef: RefObject<HTMLTextAreaElement | null>;
};

// The laptop's screen stays simple. The windows people can drag are on the desktop.
export default function LaptopScreen({ children, onOpen, note, setNote, noteRef }: LaptopScreenProps) {
  const isWriting = note !== null;

  // When the note opens, put the cursor at the end of it
  useEffect(() => {
    const box = noteRef.current;
    if (!isWriting || !box) return;
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
  }, [isWriting, noteRef]);

  return (
    <div className="relative flex w-full flex-col gap-4 md:absolute md:inset-0 md:flex-row-reverse md:items-center md:justify-between md:gap-[1.5cqw] md:px-[2cqw]">
      <div className="min-w-0 md:flex-1">
        <MiniWindow title="hello.txt">{children}</MiniWindow>
      </div>

      <div className="grid grid-cols-3 justify-items-center gap-y-2 md:grid-cols-2 md:gap-y-[2cqw]">
        {/* The laptop has room for six. The rest are waiting on the desktop. */}
        {icons.slice(0, 6).map((item) => (
          <DesktopIcon
            key={item.id}
            id={`mini-${item.id}`}
            label={item.label}
            icon={item.icon}
            onOpen={() => onOpen(item.id)}
          />
        ))}
      </div>

      {isWriting && (
        <div className="absolute inset-x-0 top-6 z-10 md:top-[18%] md:left-1/2 md:w-[56%] md:-translate-x-1/2">
          <MiniWindow title="note-to-tatiana.txt" onClose={() => setNote(null)}>
            <div className="p-3">
              <textarea
                ref={noteRef}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setNote(null);
                }}
                aria-label="Your note to Tatiana"
                placeholder="Say hi, ask a question, anything!"
                maxLength={500}
                rows={3}
                className="block w-full resize-none rounded border-2 border-lilac bg-white p-2"
              />
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Hi from your portfolio")}&body=${encodeURIComponent(note)}`}
                className="keycap keycap-dark mt-3 text-sm"
              >
                Open in my email
              </a>
            </div>
          </MiniWindow>
        </div>
      )}
    </div>
  );
}
