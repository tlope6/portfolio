import type { ReactNode } from "react";

type MiniWindowProps = {
  title: string;
  onClose?: () => void;
  className?: string;
  children: ReactNode;
};

// The small windows on the laptop's screen. Put one inside <Draggable> to make it move.
export default function MiniWindow({ title, onClose, className = "bg-paper", children }: MiniWindowProps) {
  return (
    <section
      aria-label={title}
      className={`overflow-hidden rounded-lg border-2 border-plum shadow-xl ${className}`}
    >
      <div
        data-drag-handle
        className="flex items-center gap-1.5 bg-plum px-2.5 py-1 text-white select-none md:cursor-grab md:touch-none md:active:cursor-grabbing"
      >
        <span aria-hidden="true" className="size-2 rounded-full max-md:hidden bg-lilac" />
        <span aria-hidden="true" className="size-2 rounded-full max-md:hidden bg-mist" />
        <span className="ml-1 flex-1 truncate font-semibold text-sm">{title}</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={`Close ${title}`} className="px-1 leading-none">
            ✕
          </button>
        )}
      </div>
      {children}
    </section>
  );
}
