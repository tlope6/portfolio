"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { project } from "../content/projects";

export default function ProjectPlayer() {
  // Which project is on the screen
  const [current, setCurrent] = useState(0);
  const item = project[current];

  // The % makes the list loop: after the last project comes the first
  const previous = () => setCurrent((current - 1 + project.length) % project.length);
  const next = () => setCurrent((current + 1) % project.length);

  return (
    <div>
      {/* The player's screen */}
      <div className="flex aspect-2/1 items-center justify-center bg-ink">
        {item.image && (
          <Image
            key={item.slug}
            src={item.image.src}
            alt={item.image.alt}
            width={1600}
            height={800}
            className="size-full object-contain"
          />
        )}
      </div>

      {/* What's playing */}
      <div aria-live="polite" className="min-h-36 bg-ink px-4 pb-4 text-paper">
        <p className="font-semibold text-lilac">
          {current + 1} of {project.length} · {item.stage}
        </p>
        <h3 className="text-2xl font-bold">{item.title}</h3>
        <p>{item.oneLiner}</p>
        <p className="mt-1 text-sm text-mist">{item.builtWith}</p>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 bg-linear-to-b from-violet to-plum p-3">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous project"
          className="flex size-10 items-center justify-center rounded-full bg-mist text-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            <path d="M4 4h2v12H4zM16 4v12L7 10z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="flex size-10 items-center justify-center rounded-full bg-mist text-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            <path d="M14 4h2v12h-2zM4 4v12l9-6z" />
          </svg>
        </button>

        {/* One segment per project; the bright one is on screen now */}
        <div aria-hidden="true" className="flex flex-1 gap-1">
          {project.map((track, index) => (
            <span
              key={track.slug}
              className={`h-1.5 flex-1 rounded-full ${index === current ? "bg-white" : "bg-orchid"}`}
            />
          ))}
        </div>

        {item.href && (
          <Link href={item.href} className="rounded bg-paper px-3 py-2 font-bold text-violet">
            See the demo
          </Link>
        )}
      </div>
    </div>
  );
}
