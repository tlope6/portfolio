import type { ReactNode } from "react";

type PanelProps = {
  id: string;
  title: string;
  children: ReactNode;
};

// A section of Quick view, styled like one of the desktop's windows
export default function Panel({ id, title, children }: PanelProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-6"
    >
      {/* This inner box is what slides, so links to the section still land in the right place */}
      <div
        data-reveal
        className="overflow-hidden rounded-lg border-2 border-plum bg-paper text-ink shadow-xl"
      >
      <div className="flex items-center gap-2 gloss-dark px-4 py-2 text-white">
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-mist" fill="currentColor">
          <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
        </svg>
        <h2 id={`${id}-title`} className="font-fancy text-xl">
          {title}
        </h2>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
      </div>
    </section>
  );
}
