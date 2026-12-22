"use client";

import { useState } from "react";
import Image from "next/image";
import { experience } from "../content/experience";
import { portrait } from "../content/photos";

type IdBadgeProps = {
  onFocus?: () => void;
  // Leave this out when the badge should always stay on the page
  onClose?: () => void;
};

export default function IdBadge({ onFocus, onClose }: IdBadgeProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Both sides share the same leather holder
  const side =
    "absolute inset-0 rounded-2xl border-2 border-dashed border-orchid bg-plum p-4 shadow-2xl backface-hidden";

  return (
    <section
      aria-label="About me"
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      className="mx-auto w-72 origin-top motion-safe:animate-swing"
    >
      <div data-drag-handle className={onClose ? "select-none md:cursor-grab md:touch-none md:active:cursor-grabbing" : ""}>
      {/* Lanyard and metal clip */}
      <svg aria-hidden="true" viewBox="0 0 288 90" className="block w-full">
        <path d="M112 0 L144 58 L176 0" fill="none" stroke="#B698E1" strokeWidth="18" />
        <path d="M112 0 L144 58 L176 0" fill="none" stroke="#4F2E62" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx="144" cy="52" r="11" fill="#dcd7e6" />
        <rect x="139" y="60" width="10" height="30" rx="4" fill="#c4bdd3" />
      </svg>

      {/* The card. Flipping it turns this box around. */}
      <div className="h-96 perspective-distant">
        <div
          className={`relative size-full transition-transform duration-500 transform-3d motion-reduce:transition-none ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          <div className={side} inert={isFlipped}>
            <div className="flex size-full flex-col items-center rounded-lg bg-paper p-4 text-center text-ink">
              {/* Shows your initials until you add a portrait in content/photos.ts */}
              {portrait ? (
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={224}
                  height={224}
                  draggable={false}
                  className="size-28 rounded-lg object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex size-28 items-center justify-center rounded-lg bg-violet font-pixel text-5xl text-white"
                >
                  TL
                </div>
              )}
              <h2 className="mt-3 text-2xl font-bold text-violet">Tatiana Lopez</h2>
              <p>Computer science and psychology</p>
              <p className="text-sm">University of Illinois Chicago, class of 2027</p>
              <p className="mt-3 text-sm">
                <strong>Looking for:</strong> technical product management and sales engineering
              </p>
            </div>
          </div>

          <div className={`${side} rotate-y-180`} inert={!isFlipped}>
            <div className="size-full rounded-lg bg-paper p-4 text-ink">
              <h2 className="font-pixel text-xl text-violet">Experience</h2>
              <ul className="mt-2 grid gap-3">
                {experience.map((job) => (
                  <li key={job.org}>
                    <p className="font-bold">{job.org}</p>
                    <p className="text-sm">{job.title}</p>
                    <p className="text-sm">{job.dates}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      </div>

      <div className="mt-3 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsFlipped(!isFlipped)}
          className="rounded border-2 border-white bg-violet px-4 py-1 font-bold text-white"
        >
          {isFlipped ? "Show front" : "See experience"}
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close About me"
            className="rounded border-2 border-white bg-plum px-4 py-1 text-white"
          >
            Close
          </button>
        )}
      </div>
    </section>
  );
}
