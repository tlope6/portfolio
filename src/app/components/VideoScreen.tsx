"use client";

import { useRef, useState } from "react";

type VideoScreenProps = { src: string; poster?: string; title: string };

// 75 seconds becomes "1:15"
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const button = "flex size-9 shrink-0 items-center justify-center rounded-full active:scale-95";

// A video with its own play button and time bar
export default function VideoScreen({ src, poster, title }: VideoScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    // The video tells us when it really starts, through onPlay below
    if (video.paused) video.play().catch(() => setIsPlaying(false));
    else video.pause();
  }

  function goTo(seconds: number) {
    if (videoRef.current) videoRef.current.currentTime = seconds;
    setTime(seconds);
  }

  function goFullScreen() {
    // iPhones have their own name for this
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  }

  return (
    <div>
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          aria-label={`${title} demo`}
          muted={isMuted}
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onLoadedMetadata={(event) => setLength(event.currentTarget.duration)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          className="size-full object-contain"
        />
        {!isPlaying && (
          <span aria-hidden="true" className="chrome pointer-events-none absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full text-ink">
            <svg viewBox="0 0 20 20" className="size-8" fill="currentColor">
              <path d="M5 3l12 7-12 7z" />
            </svg>
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 bg-ink px-3 py-2 text-white">
        <button type="button" onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"} className={`${button} chrome text-ink`}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            {isPlaying ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}
          </svg>
        </button>
        <input
          type="range"
          aria-label="Place in the video"
          aria-valuetext={`${clock(time)} of ${clock(length)}`}
          min={0}
          max={length || 1}
          step={0.1}
          value={time}
          onChange={(event) => goTo(Number(event.target.value))}
          className="min-w-0 flex-1 accent-lilac"
        />
        <span className="text-sm tabular-nums">
          {clock(time)} / {clock(length)}
        </span>
        <button type="button" onClick={() => setIsMuted(!isMuted)} aria-label="Mute" aria-pressed={isMuted} className={button}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8h3l4-4v12l-4-4H3z" fill="currentColor" />
            {isMuted ? <path d="M13 8l5 5M18 8l-5 5" /> : <path d="M13 7q2.500 3 0 6M15.500 5q4.500 5 0 10" />}
          </svg>
        </button>
        <button type="button" onClick={goFullScreen} aria-label="Full screen" className={button}>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
