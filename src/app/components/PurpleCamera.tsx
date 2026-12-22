"use client";

import { useState } from "react";
import Image from "next/image";
import { photos as otherPhotos, portrait } from "../content/photos";

// Your portrait comes first, then the rest
const photos = portrait ? [portrait, ...otherPhotos] : otherPhotos;

export default function PurpleCamera() {
  const [current, setCurrent] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const photo = photos[current];

  function show(step: number) {
    setCurrent((current + step + photos.length) % photos.length);
    setIsZoomed(false);
  }

  const button =
    "flex items-center justify-center rounded-full bg-linear-to-b from-paper to-lilac font-bold text-ink shadow disabled:opacity-50";

  return (
    <div className="bg-mist p-3 sm:p-4">
      {/* Camera body */}
      <div className="flex flex-col gap-3 rounded-2xl bg-linear-to-b from-[#7d4aa8] to-plum p-3 shadow-xl sm:flex-row sm:p-4">
        {/* Screen */}
        <div className="relative aspect-4/3 flex-1 overflow-hidden rounded border-4 border-ink bg-ink text-white">
          {photo ? (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              className={`object-contain transition-transform motion-reduce:transition-none ${isZoomed ? "scale-175" : ""}`}
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
              {/* Focus corners around a smile */}
              <svg aria-hidden="true" viewBox="0 0 80 60" className="w-28 text-lilac" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M4 16V4h12M64 4h12v12M76 44v12H64M16 56H4V44" />
                <circle cx="40" cy="30" r="15" />
                <path d="M34 27v1M46 27v1M33 34c4 5 10 5 14 0" />
              </svg>
              <p className="font-fancy text-xl">Photos coming soon</p>
            </div>
          )}
          {photo && (
            <p aria-live="polite" className="absolute inset-x-0 bottom-0 flex justify-between gap-3 bg-ink/80 px-3 py-1 text-sm">
              <span>{photo.caption}</span>
              <span>{current + 1} / {photos.length}</span>
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-4 sm:w-32 sm:flex-col">
          <button
            type="button"
            aria-pressed={isZoomed}
            disabled={!photo}
            onClick={() => setIsZoomed(!isZoomed)}
            className={`${button} h-9 px-4`}
          >
            Zoom
          </button>
          <div className="flex size-28 items-center justify-between rounded-full border-2 border-lilac bg-violet p-1">
            <button type="button" aria-label="Previous photo" disabled={photos.length < 2} onClick={() => show(-1)} className={`${button} size-11`}>
              ◀
            </button>
            <button type="button" aria-label="Next photo" disabled={photos.length < 2} onClick={() => show(1)} className={`${button} size-11`}>
              ▶
            </button>
          </div>
          <p aria-hidden="true" className="font-semibold text-mist">TL-2003</p>
        </div>
      </div>
    </div>
  );
}
