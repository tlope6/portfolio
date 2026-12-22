"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import Clock from "./components/Clock";
import ContactPopup from "./components/ContactPopup";
import DeskCat from "./components/DeskCat";
import DesktopIcon from "./components/DesktopIcon";
import DesktopWindow from "./components/DesktopWindow";
import Draggable from "./components/Draggable";
import DoodlePad from "./components/DoodlePad";
import FollowPointer from "./components/FollowPointer";
import FunFacts from "./components/FunFacts";
import IdBadge from "./components/IdBadge";
import Laptop from "./components/Laptop";
import MusicPlayer from "./components/MusicPlayer";
import ProjectPlayer from "./components/ProjectPlayer";
import PurpleCamera from "./components/PurpleCamera";
import Wallpaper from "./components/Wallpaper";
import type { WallpaperKind } from "./components/Wallpaper";
import ClickSpark from "./components/reactbits/ClickSpark";
import { icons } from "./content/icons";
import type { WindowId } from "./content/icons";

const wallpapers: WallpaperKind[] = ["liquid", "glitter", "stars"];

// Where each window opens. On a phone they all use the full width.
const places: Record<WindowId, string> = {
  projects: "inset-x-2 top-2 md:right-auto md:left-36 md:top-6 md:w-[36rem]",
  about: "inset-x-2 top-0 md:left-auto md:right-6 md:top-0 md:w-72",
  contact: "inset-x-2 top-2 md:right-auto md:left-72 md:top-96 md:w-96",
  camera: "inset-x-2 top-2 md:right-auto md:left-48 md:top-20 md:w-[38rem]",
  facts: "inset-x-2 top-2 md:right-auto md:left-80 md:top-24 md:w-[31rem]",
  music: "inset-x-2 top-2 md:right-auto md:left-[46rem] md:top-6 md:w-72 max-lg:md:left-72",
  doodles: "inset-x-2 top-2 md:right-auto md:left-56 md:top-16 md:w-[36rem]",
};

export default function Home() {
  // "laptop" shows the opening scene, "zooming" shows both, "desktop" shows only the desktop
  const [scene, setScene] = useState<"laptop" | "zooming" | "desktop">("laptop");
  const desktopRef = useRef<HTMLDivElement>(null);
  // The open windows, from back to front. The last one is on top.
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  // The one window that fills the screen, if any
  const [fullWindow, setFullWindow] = useState<WindowId | null>(null);
  const [wallpaper, setWallpaper] = useState<WallpaperKind>("liquid");
  const front = openWindows[openWindows.length - 1];

  // Opening a window and bringing it to the front are the same move:
  // take it out of the list, then add it back at the end.
  function openWindow(id: WindowId) {
    setOpenWindows((list) => [...list.filter((item) => item !== id), id]);
  }

  function toggleFull(id: WindowId) {
    setFullWindow((current) => (current === id ? null : id));
  }

  function closeWindow(id: WindowId) {
    setFullWindow((current) => (current === id ? null : current));
    setOpenWindows((list) => list.filter((item) => item !== id));
    // Wait for the icons to be back on screen, then return to the one that opened it
    requestAnimationFrame(() => document.getElementById(`icon-${id}`)?.focus());
  }

  // Each icon on the laptop opens its own window here
  function enterDesktop(id?: WindowId) {
    const hasRoom = window.matchMedia("(min-width: 768px)").matches;
    const saved = wallpapers.find((item) => item === localStorage.getItem("wallpaper"));
    if (saved) setWallpaper(saved);
    // Visitors who ask for less motion go straight to the desktop
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setScene(lessMotion ? "desktop" : "zooming");
    const first: WindowId[] = hasRoom ? ["about", "projects"] : [];
    setOpenWindows(id ? [...first.filter((item) => item !== id), id] : first);
  }

  function changeWallpaper() {
    const next = wallpapers[(wallpapers.indexOf(wallpaper) + 1) % wallpapers.length];
    setWallpaper(next);
    // The browser remembers this choice for the next visit
    localStorage.setItem("wallpaper", next);
  }

  // Escape closes the window in front
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape" && front) closeWindow(front);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [front]);

  // The Enter button is gone once the desktop opens, so move keyboard focus there
  useEffect(() => {
    if (scene === "desktop") desktopRef.current?.focus({ preventScroll: true });
  }, [scene]);

  const windows: Record<WindowId, ReactNode> = {
    projects: (
      <DesktopWindow
        title="Project player"
        isActive={front === "projects"}
        onFocus={() => openWindow("projects")}
        onClose={() => closeWindow("projects")}
        isFull={fullWindow === "projects"}
        onToggleFull={() => toggleFull("projects")}
      >
        <ProjectPlayer />
      </DesktopWindow>
    ),
    about: <IdBadge onFocus={() => openWindow("about")} onClose={() => closeWindow("about")} />,
    contact: (
      <DesktopWindow
        title="New message"
        isActive={front === "contact"}
        onFocus={() => openWindow("contact")}
        onClose={() => closeWindow("contact")}
        isFull={fullWindow === "contact"}
        onToggleFull={() => toggleFull("contact")}
      >
        <ContactPopup />
      </DesktopWindow>
    ),
    camera: (
      <DesktopWindow
        title="Photos"
        isActive={front === "camera"}
        onFocus={() => openWindow("camera")}
        onClose={() => closeWindow("camera")}
        isFull={fullWindow === "camera"}
        onToggleFull={() => toggleFull("camera")}
      >
        <PurpleCamera />
      </DesktopWindow>
    ),
    facts: (
      <DesktopWindow
        title="Fun facts"
        isActive={front === "facts"}
        onFocus={() => openWindow("facts")}
        onClose={() => closeWindow("facts")}
        isFull={fullWindow === "facts"}
        onToggleFull={() => toggleFull("facts")}
      >
        <FunFacts />
      </DesktopWindow>
    ),
    music: <MusicPlayer onFocus={() => openWindow("music")} onClose={() => closeWindow("music")} />,
    doodles: (
      <DesktopWindow
        title="Doodles"
        isActive={front === "doodles"}
        onFocus={() => openWindow("doodles")}
        onClose={() => closeWindow("doodles")}
        isFull={fullWindow === "doodles"}
        onToggleFull={() => toggleFull("doodles")}
      >
        <DoodlePad />
      </DesktopWindow>
    ),
  };

  const laptopScene = (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      <FollowPointer>
        <Wallpaper kind="glitter" />
      </FollowPointer>
      <Laptop onEnter={enterDesktop} />
    </div>
  );

  const desktopScene = (
    <div
      ref={desktopRef}
      tabIndex={-1}
      // Once the desktop has faded in, the laptop behind it can go
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setScene("desktop");
      }}
      className={`fixed inset-0 flex flex-col overflow-hidden outline-none ${
        scene === "zooming" ? "animate-arrive" : ""
      }`}
    >
      <Wallpaper kind={wallpaper} />
      <h1 className="sr-only">Tatiana Lopez&apos;s desktop</h1>

      <div className="relative flex-1 overflow-auto">
        <div className={`flex-wrap gap-x-6 gap-y-3 p-4 md:flex md:h-full md:w-min md:flex-col md:content-start md:gap-0 ${
            openWindows.length > 0 ? "hidden" : "flex"
          }`}>
          {icons.map((item) => (
            <DesktopIcon
              key={item.id}
              id={`icon-${item.id}`}
              label={item.label}
              icon={item.icon}
              onOpen={() => openWindow(item.id)}
            />
          ))}
        </div>

        {icons
          .filter((item) => openWindows.includes(item.id))
          .map((item) => (
            <Draggable
              key={item.id}
              className={`pb-4 ${places[item.id]}`}
              zIndex={10 + openWindows.indexOf(item.id)}
              isFull={fullWindow === item.id}
            >
              {windows[item.id]}
            </Draggable>
          ))}
      </div>

      {/* Taskbar */}
      <nav
        aria-label="Taskbar"
        className="relative flex items-center gap-2 border-t-2 border-lilac gloss-dark p-2 font-semibold text-white"
      >
        {/* The cat hides while a window needs the space */}
        <div className={openWindows.length > 0 ? "max-md:hidden" : ""}>{!fullWindow && <DeskCat />}</div>
        <div className="flex flex-1 gap-2 overflow-x-auto">
          {icons
            .filter((item) => openWindows.includes(item.id))
            .map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openWindow(item.id)}
                className={`shrink-0 rounded px-3 py-1 ${
                  front === item.id ? "bg-violet outline-2 -outline-offset-2 outline-lilac" : "bg-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
        </div>
        <button type="button" onClick={changeWallpaper} className="shrink-0 rounded bg-ink px-3 py-1">
          Wallpaper
        </button>
        <Link href="/quick" className="shrink-0 rounded bg-paper px-3 py-1 text-violet">
          Quick view
        </Link>
        <Clock />
      </nav>
    </div>
  );

  return (
    <main>
      {/* Little stars burst from every click, except while someone is doodling */}
      <ClickSpark
        shape="star"
        sparkColor={["#ffffff", "#E1CCF8", "#B6F3FF", "#FFC4E4"]}
        sparkSize={18}
        sparkRadius={42}
        disabled={front === "doodles"}
      >
        {scene !== "desktop" && laptopScene}
        {scene !== "laptop" && desktopScene}
      </ClickSpark>
    </main>
  );
}
