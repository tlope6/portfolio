"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import ContactPopup from "../components/ContactPopup";
import DesktopIcon from "../components/DesktopIcon";
import type { IconName } from "../components/DesktopIcon";
import DesktopWindow from "../components/DesktopWindow";
import DoodlePad from "../components/DoodlePad";
import IdBadge from "../components/IdBadge";
import Laptop from "../components/Laptop";
import ProjectPlayer from "../components/ProjectPlayer";
import Wallpaper from "../components/Wallpaper";

type WindowId = "projects" | "about" | "contact" | "doodles";

const icons: { id: WindowId; label: string; icon: IconName }[] = [
  { id: "projects", label: "Projects", icon: "player" },
  { id: "about", label: "About me", icon: "badge" },
  { id: "contact", label: "Contact", icon: "contact" },
  { id: "doodles", label: "Doodles", icon: "doodle" },
];

// Where each window sits. On a phone they all use the full width.
const places: Record<WindowId, string> = {
  projects: "inset-x-2 top-32 md:right-auto md:left-36 md:top-6 md:w-[32rem]",
  about: "inset-x-2 top-28 md:left-auto md:right-6 md:top-0 md:w-72",
  contact: "inset-x-2 top-40 md:right-auto md:left-72 md:top-96 md:w-96",
  doodles: "inset-x-2 top-32 md:right-auto md:left-56 md:top-16 md:w-[36rem]",
};

export default function Desktop() {
  const [hasEntered, setHasEntered] = useState(false);
  // The open windows, from back to front. The last one is on top.
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const front = openWindows[openWindows.length - 1];

  // Opening a window and bringing it to the front are the same move:
  // take it out of the list, then add it back at the end.
  function openWindow(id: WindowId) {
    setOpenWindows((list) => [...list.filter((item) => item !== id), id]);
  }

  function closeWindow(id: WindowId) {
    setOpenWindows((list) => list.filter((item) => item !== id));
    document.getElementById(`icon-${id}`)?.focus();
  }

  function enterDesktop() {
    const hasRoom = window.matchMedia("(min-width: 768px)").matches;
    setHasEntered(true);
    setOpenWindows(hasRoom ? ["about", "projects"] : []);
  }

  // Escape closes the window in front
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape" && front) closeWindow(front);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [front]);

  if (!hasEntered) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
        <Wallpaper kind="glitter" />
        <Laptop onEnter={enterDesktop} />
      </main>
    );
  }

  const windows: Record<WindowId, ReactNode> = {
    projects: (
      <DesktopWindow
        title="Project player"
        isActive={front === "projects"}
        onFocus={() => openWindow("projects")}
        onClose={() => closeWindow("projects")}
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
      >
        <ContactPopup />
      </DesktopWindow>
    ),
    doodles: (
      <DesktopWindow
        title="Doodles"
        isActive={front === "doodles"}
        onFocus={() => openWindow("doodles")}
        onClose={() => closeWindow("doodles")}
      >
        <DoodlePad />
      </DesktopWindow>
    ),
  };

  return (
    <main className="relative flex h-dvh flex-col overflow-hidden">
      <Wallpaper kind="liquid" />
      <h1 className="sr-only">Tatiana Lopez&apos;s desktop</h1>

      <div className="relative flex-1 overflow-auto">
        <div className="flex justify-between py-4 px-2 md:w-28 md:flex-col md:gap-2 md:p-4">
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
            <div
              key={item.id}
              className={`absolute pb-4 ${places[item.id]}`}
              style={{ zIndex: 10 + openWindows.indexOf(item.id) }}
            >
              {windows[item.id]}
            </div>
          ))}
      </div>

      {/* Taskbar */}
      <nav
        aria-label="Taskbar"
        className="relative flex items-center gap-2 border-t-2 border-lilac bg-plum p-2 font-pixel text-white"
      >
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
        <Link href="/" className="shrink-0 rounded bg-paper px-3 py-1 text-violet">
          Quick view
        </Link>
      </nav>
    </main>
  );
}
