"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { photos as otherPhotos, portrait } from "../content/photos";

// Your portrait comes first, then the rest
const photos = portrait ? [portrait, ...otherPhotos] : otherPhotos;

// The zoom lever moves between these. 0 shows every photo at once, like a real camera.
const zooms = [0, 1, 1.6, 2.4];

export default function PurpleCamera() {
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [showInfo, setShowInfo] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const photo = photos[current];
  const isGrid = zoom === 0;

  function show(index: number) {
    setCurrent((index + photos.length) % photos.length);
    setZoom(1);
  }

  // The slideshow moves on every 3.5 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % photos.length);
      setZoom(1);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="bg-mist p-3 pt-6 sm:p-5 sm:pt-8">
      {/* Camera body */}
      <div className="camera-body relative flex flex-col gap-3 rounded-[1.4rem] p-3 sm:flex-row sm:p-4">
        {/* Shutter button and power light on top */}
        <span aria-hidden="true" className="chrome absolute -top-2.5 right-20 -z-0 h-3 w-14 rounded-t-lg" />
        <span aria-hidden="true" className="absolute -top-1.5 right-40 h-1.5 w-8 rounded-t bg-plum" />

        {/* Screen */}
        <div className="relative aspect-4/3 min-w-0 flex-1 overflow-hidden rounded-md border-[6px] border-ink bg-black text-white shadow-[0_0_0_1px_#9b6eab,inset_0_0_30px_#000]">
          {isGrid ? (
            <ul className="grid h-full auto-rows-min grid-cols-3 gap-1.5 overflow-auto p-2">
              {photos.map((item, index) => (
                <li key={item.src}>
                  <button
                    type="button"
                    onClick={() => show(index)}
                    aria-label={`Show: ${item.caption}`}
                    className={`relative block aspect-4/3 w-full overflow-hidden rounded-sm border-2 ${
                      index === current ? "border-lilac" : "border-transparent"
                    }`}
                  >
                    <Image src={item.src} alt="" fill sizes="160px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          ) : photo ? (
            <>
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                draggable={false}
                style={{ scale: zooms[zoom] }}
                className="object-contain transition-[scale] duration-300 motion-safe:animate-develop motion-reduce:transition-none"
              />
              {/* A quick flash each time the photo changes */}
              <span key={`flash-${current}`} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white opacity-0 motion-safe:animate-flash" />
            </>
          ) : (
            <p className="flex size-full items-center justify-center font-fancy text-xl">Photos coming soon</p>
          )}

          {photo && !isGrid && showInfo && (
            <>
              <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-center justify-between bg-linear-to-b from-black/80 to-transparent px-3 pt-1.5 pb-4 text-xs font-semibold">
                <span>{isPlaying ? "▶ SLIDESHOW" : "▶ PLAYBACK"}</span>
                <span className="flex items-center gap-2">
                  {zoom > 1 && <span>×{zooms[zoom]}</span>}
                  {/* Battery */}
                  <span className="flex h-3 w-6 gap-px rounded-xs border border-white p-px">
                    <span className="flex-1 bg-white" />
                    <span className="flex-1 bg-white" />
                    <span className="flex-1 bg-white" />
                  </span>
                </span>
              </div>
              <p
                aria-live={isPlaying ? "off" : "polite"}
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-ink/80 px-3 py-1.5 text-sm"
              >
                <span>{photo.caption}</span>
                <span className="shrink-0 tabular-nums">
                  {current + 1}/{photos.length}
                </span>
              </p>
            </>
          )}
          {/* Shine across the glass */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.16)_0_18%,transparent_18.5%)]" />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-2 sm:w-32 sm:flex-col">
          {/* Zoom lever */}
          <div role="group" aria-label="Zoom" className="chrome flex overflow-hidden rounded-md sm:self-end">
            <button
              type="button"
              aria-label={zoom === 1 ? "Show all photos" : "Zoom out"}
              disabled={!photo || zoom === 0}
              onClick={() => setZoom(zoom - 1)}
              className="h-9 w-10 font-bold text-ink hover:bg-white/60 active:bg-lilac disabled:opacity-40"
            >
              W
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={!photo || zoom === zooms.length - 1}
              onClick={() => setZoom(zoom + 1)}
              className="h-9 w-10 border-l border-orchid font-bold text-ink hover:bg-white/60 active:bg-lilac disabled:opacity-40"
            >
              T
            </button>
          </div>

          {/* Control pad */}
          <div className="chrome relative size-28 shrink-0 rounded-full text-ink sm:size-32">
            <button
              type="button"
              aria-label={showInfo ? "Hide captions" : "Show captions"}
              aria-pressed={showInfo}
              onClick={() => setShowInfo(!showInfo)}
              className="absolute top-1 left-1/2 h-8 w-12 -translate-x-1/2 rounded-full text-[0.65rem] font-bold hover:bg-white/60"
            >
              DISP
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              disabled={photos.length < 2}
              onClick={() => show(current - 1)}
              className="absolute top-1/2 left-1 size-9 -translate-y-1/2 rounded-full hover:bg-white/60 active:scale-90"
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Next photo"
              disabled={photos.length < 2}
              onClick={() => show(current + 1)}
              className="absolute top-1/2 right-1 size-9 -translate-y-1/2 rounded-full hover:bg-white/60 active:scale-90"
            >
              ▶
            </button>
            <button
              type="button"
              aria-label={isPlaying ? "Stop slideshow" : "Play slideshow"}
              aria-pressed={isPlaying}
              disabled={photos.length < 2}
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute top-1/2 left-1/2 flex size-10 -translate-1/2 items-center justify-center rounded-full border-2 border-white bg-linear-to-b from-orchid to-plum text-white shadow active:scale-95"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor">
                {isPlaying ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}
              </svg>
            </button>
          </div>

          <p aria-hidden="true" className="hidden text-center font-fancy text-mist sm:block">
            Tatiana&apos;s cam
          </p>
        </div>
      </div>
    </div>
  );
}
