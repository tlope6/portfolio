import type { ReactNode } from "react";

// A pixel speech bubble. Its corners are stepped by four flat shadows, one on each side.
type SpeechBubbleProps = {
  children: ReactNode;
  className?: string;
  // Where the tail sits along the bottom edge
  tailPlace?: string;
};

export default function SpeechBubble({ children, className = "", tailPlace = "left-6" }: SpeechBubbleProps) {
  return (
    <div className={`relative m-1 bg-white p-3 text-ink shadow-[0_-4px_0_#9b6eab,0_4px_0_#9b6eab,-4px_0_0_#9b6eab,4px_0_0_#9b6eab] ${className}`}>
      {children}
      {/* The tail */}
      <svg aria-hidden="true" viewBox="0 0 6 3" shapeRendering="crispEdges" className={`absolute top-full w-6 ${tailPlace}`}>
        <path d="M0 0h6v1H5v1H4v1H2V2H1V1H0z" fill="#9b6eab" />
        <path d="M1 0h4v1H4v1H2V1H1z" fill="#ffffff" />
      </svg>
    </div>
  );
}
