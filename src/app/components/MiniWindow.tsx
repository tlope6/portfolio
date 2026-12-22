import type { ReactNode } from "react";

type MiniWindowProps = {
  title: string;
  onClose?: () => void;
  className?: string;
  children: ReactNode;
};

// The small windows on the laptop's screen
export default function MiniWindow({ title, onClose, className = "bg-paper", children }: MiniWindowProps) {
  return (
    <section
      aria-label={title}
      className={`raised border-2 border-ink p-1 drop-shadow-[5px_5px_0_rgb(19_9_24/0.3)]`}
    >
      <div className="flex items-center gap-1.5 gloss-dark px-2.5 py-1 text-white select-none">
        <span aria-hidden="true" className="size-2 rounded-full max-md:hidden bg-lilac" />
        <span aria-hidden="true" className="size-2 rounded-full max-md:hidden bg-mist" />
        <span className="ml-1 flex-1 truncate font-pixel">{title}</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={`Close ${title}`} className="raised raised-button size-6 text-sm leading-none text-ink">
            ✕
          </button>
        )}
      </div>
      <div className={`mt-1 border-2 border-orchid ${className}`}>{children}</div>
    </section>
  );
}
