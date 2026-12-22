import type { IconName } from "../components/DesktopIcon";

export type WindowId = "projects" | "about" | "camera" | "contact" | "facts" | "music" | "doodles";

// The icons on the laptop and on the desktop. Each one opens a window on the desktop.
export const icons: { id: WindowId; label: string; icon: IconName }[] = [
  { id: "projects", label: "Projects", icon: "player" },
  { id: "about", label: "About me", icon: "badge" },
  { id: "camera", label: "Photos", icon: "camera" },
  { id: "contact", label: "Contact", icon: "contact" },
  { id: "facts", label: "Fun facts", icon: "facts" },
  { id: "music", label: "Music", icon: "music" },
  { id: "doodles", label: "Doodles", icon: "doodle" },
];
