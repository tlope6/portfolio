"use client";

import { useEffect, useState } from "react";
import type { ReactNode, RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { email, facts } from "../content/about";
import { photos as otherPhotos, portrait } from "../content/photos";
import { project } from "../content/projects";
import DesktopIcon from "./DesktopIcon";
import type { IconName } from "./DesktopIcon";
import Draggable from "./Draggable";
import MiniWindow from "./MiniWindow";

const photos = portrait ? [portrait, ...otherPhotos] : otherPhotos;

type LaptopScreenProps = {
  // What goes in the hello window
  children: ReactNode;
  // The note a visitor is writing, or null when the note is closed
  note: string | null;
  setNote: (note: string | null) => void;
  noteRef: RefObject<HTMLTextAreaElement | null>;
};

type MiniId = "hello" | "photos" | "about" | "projects" | "note";

const icons: { id: MiniId; label: string; icon: IconName }[] = [
  { id: "projects", label: "Projects", icon: "player" },
  { id: "about", label: "About me", icon: "badge" },
  { id: "photos", label: "Photos", icon: "camera" },
  { id: "note", label: "Say hi", icon: "contact" },
];

// The windows on the laptop's screen. On a phone they stack, on a computer they can be dragged.
export default function LaptopScreen({ children, note, setNote, noteRef }: LaptopScreenProps) {
  // The open windows, from back to front, like the big desktop
  const [open, setOpen] = useState<MiniId[]>(["about", "photos", "hello"]);
  const [fact, setFact] = useState(0);
  const [shot, setShot] = useState(0);
  const isWriting = note !== null;
  const photo = photos[shot];

  // Opens a window, or brings it to the front if it's already open
  function show(id: MiniId) {
    if (id === "note" && !isWriting) setNote("");
    setOpen((list) => [...list.filter((item) => item !== id), id]);
  }

  function close(id: MiniId) {
    if (id === "note") setNote(null);
    setOpen((list) => list.filter((item) => item !== id));
    document.getElementById(`mini-${id}`)?.focus();
  }

  // When the note opens, put the cursor at the end of it
  useEffect(() => {
    const box = noteRef.current;
    if (!isWriting || !box) return;
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
  }, [isWriting, noteRef]);

  const layer = (id: MiniId) => ({ zIndex: 1 + open.indexOf(id), onFront: () => show(id) });
  const arrow = "size-7 rounded-full bg-violet text-xs text-white";

  return (
    <div className="relative flex w-full flex-wrap items-start gap-3 md:absolute md:inset-0 md:block">
      <Draggable {...layer("hello")} className="w-full max-md:relative! max-md:order-1 md:top-[7%] md:left-[4%] md:w-[60%]">
        <MiniWindow title="hello.txt">{children}</MiniWindow>
      </Draggable>

      <div className="order-2 flex w-full justify-between md:absolute md:bottom-[4%] md:left-[4%] md:w-auto md:gap-[1.2cqw]">
        {icons.map((item) => (
          <DesktopIcon
            key={item.id}
            isSmall
            id={`mini-${item.id}`}
            label={item.label}
            icon={item.icon}
            onOpen={() => show(item.id)}
          />
        ))}
      </div>

      {isWriting && (
        <Draggable {...layer("note")} className="w-full max-md:relative! max-md:order-3 md:top-[24%] md:left-[20%] md:w-[56%]">
          <MiniWindow title="note-to-tatiana.txt" onClose={() => close("note")}>
            <div className="p-3">
              <textarea
                ref={noteRef}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") close("note");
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
        </Draggable>
      )}

      {open.includes("projects") && (
        <Draggable {...layer("projects")} className="w-full max-md:relative! max-md:order-4 md:top-[14%] md:left-[24%] md:w-[52%]">
          <MiniWindow title="Projects" onClose={() => close("projects")}>
            <ul className="p-2 text-sm md:text-[max(0.8rem,1.7cqw)]">
              {project.map((item) => (
                <li key={item.slug}>
                  <Link href={item.href ?? "/quick#projects"} className="flex items-center gap-3 rounded p-1.5 hover:bg-mist">
                    {item.image && (
                      <Image
                        src={item.image.src}
                        alt=""
                        width={160}
                        height={80}
                        draggable={false}
                        className="aspect-3/2 w-1/4 rounded object-cover"
                      />
                    )}
                    <span>
                      <span className="block font-fancy text-[1.25em] leading-tight text-violet">{item.title}</span>
                      {item.stage}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </MiniWindow>
        </Draggable>
      )}

      {open.includes("photos") && photo && (
        <Draggable {...layer("photos")} className="w-[46%] max-md:relative! max-md:order-5 md:top-[4%] md:right-[4%] md:w-[26%]">
          <MiniWindow title="Photos" onClose={() => close("photos")} className="bg-white md:rotate-2">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={400}
              height={400}
              preload={shot === 0}
              draggable={false}
              className="aspect-square w-full object-cover"
            />
            <div className="flex items-center justify-between gap-1 p-1.5">
              <button type="button" aria-label="Previous photo" onClick={() => setShot((shot + photos.length - 1) % photos.length)} className={arrow}>
                ◀
              </button>
              <p aria-live="polite" className="flex-1 text-center text-xs leading-tight">
                {photo.caption}
              </p>
              <button type="button" aria-label="Next photo" onClick={() => setShot((shot + 1) % photos.length)} className={arrow}>
                ▶
              </button>
            </div>
          </MiniWindow>
        </Draggable>
      )}

      {open.includes("about") && (
        <Draggable {...layer("about")} className="min-w-0 flex-1 max-md:relative! max-md:order-6 md:right-[8%] md:bottom-[3%] md:w-[38%]">
          <MiniWindow title="About me" onClose={() => close("about")} className="bg-mist md:-rotate-1">
            <div className="p-2.5 text-sm md:p-[1.2cqw] md:text-[max(0.8rem,1.6cqw)] md:leading-snug">
              <p aria-live="polite">{facts[fact]}</p>
              <button
                type="button"
                onClick={() => setFact((fact + 1) % facts.length)}
                className="mt-1.5 font-bold text-violet underline"
              >
                Another one
              </button>
            </div>
          </MiniWindow>
        </Draggable>
      )}
    </div>
  );
}
