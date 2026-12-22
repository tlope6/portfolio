import type { ReactNode } from "react";

// What every window needs
type DesktopWindowProps = {
  title: string;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  children: ReactNode;
};

export default function DesktopWindow({ title, isActive, onFocus, onClose, children }: DesktopWindowProps) {
  return (
    <section
      aria-label={title}
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      className="overflow-hidden rounded-lg border-2 border-plum bg-paper shadow-2xl"
    >
      {/* Title bar: dark when this window is in front, pale when it isn't */}
      <div
        className={`flex items-center justify-between px-3 py-1 ${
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
