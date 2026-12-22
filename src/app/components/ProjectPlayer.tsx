"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { project } from "../content/projects";
import VideoScreen from "./VideoScreen";

const skipButton = "chrome flex size-10 shrink-0 items-center justify-center rounded-full text-ink active:scale-95";

export default function ProjectPlayer() {
  // Which project is on the screen
  const [current, setCurrent] = useState(0);
  const item = project[current];

  // The % makes the list loop: after the last project comes the first
  const previous = () => setCurrent((current - 1 + project.length) % project.length);
  const next = () => setCurrent((current + 1) % project.length);

  return (
    <div className="bg-ink text-paper">
      {/* The demo video, or the project's picture until there is one. The key starts each video fresh. */}
      {item.video ? (
        <VideoScreen key={item.slug} src={item.video} poster={item.image?.src} title={item.title} />
      ) : (
        <div className="relative aspect-video">
          {item.image && <Image src={item.image.src} alt={item.image.alt} fill className="object-contain" />}
          <p className="absolute right-2 bottom-2 bg-plum px-2 font-pixel">Video coming soon</p>
        </div>
      )}

      {/* What's playing, and the buttons to change it */}
      <div className="gloss-dark flex flex-wrap items-center gap-3 p-3">
        <button type="button" onClick={previous} aria-label="Previous project" className={skipButton}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            <path d="M4 4h2v12H4zM16 4v12L7 10z" />
          </svg>
        </button>
        <button type="button" onClick={next} aria-label="Next project" className={skipButton}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            <path d="M14 4h2v12h-2zM4 4v12l9-6z" />
          </svg>
        </button>
        <div aria-live="polite" className="min-w-0 flex-1 leading-tight">
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="text-sm text-mist">
            {current + 1} of {project.length} · {item.stage}
          </p>
        </div>
        {item.href && (
          <Link href={item.href} className="rounded bg-paper px-3 py-2 text-center font-bold text-violet max-sm:w-full">
            See the project
          </Link>
        )}
      </div>
    </div>
  );
}
