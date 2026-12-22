import type { ReactNode } from "react";

// What every window needs
type DesktopWindowProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function DesktopWindow({ title, onClose, children }: DesktopWindowProps) {
  return (
    <section aria-label={title} className="max-w-xl rounded-lg border-2 border-plum bg-paper shadow-xl">
      {/* Title bar */}
      <div className="flex items-center justify-between rounded-t bg-plum px-3 py-2 text-white">
        <h2 className="font-bold">{title}</h2>
        <button type="button" onClick={onClose} aria-label={`Close ${title}`} className="px-2">
          ✕
        </button>
      </div>

      {/* Whatever you put inside the window */}
      <div className="p-4 text-ink">{children}</div>
    </section>
  );
}