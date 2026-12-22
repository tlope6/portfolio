"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { songs } from "../content/songs";
import { loadSpotify, spotifyUri } from "./spotify";
import type { SpotifyPlayer } from "./spotify";

type MusicPlayerProps = { onFocus: () => void; onClose: () => void };

// How far the wheel turns, in degrees, to move by one song
const STEP = 30;

const wheelButton = "absolute flex items-center justify-center rounded-full text-[#6b6478] hover:text-violet focus-visible:outline-2 focus-visible:outline-violet";

// An iPod. MENU shows the songs, the wheel scrolls through them, and the middle button plays one.
export default function MusicPlayer({ onFocus, onClose }: MusicPlayerProps) {
  const [screen, setScreen] = useState<"menu" | "playing">("menu");
  // The highlighted song in the menu, and the one that's loaded
  const [selected, setSelected] = useState(0);
  const [current, setCurrent] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState("");

  const playerRef = useRef<SpotifyPlayer | null>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  // The last song asked for, in case someone skips while Spotify is still loading
  const wanted = useRef<string | null>(null);
  const isLoading = useRef(false);
  // Where the finger is on the wheel, how far it has turned, and whether it turned at all
  const spin = useRef<{ angle: number; turned: number } | null>(null);
  const didSpin = useRef(false);

  const song = current === null ? null : songs[current];

  // Closing the iPod stops the music
  useEffect(() => {
    return () => {
      wanted.current = null;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  // Keep the highlighted song in view
  useEffect(() => {
    listRef.current?.children[selected]?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  async function playSong(index: number) {
    if (!songs[index]) return;
    const uri = spotifyUri(songs[index].spotify);
    setSelected(index);
    setCurrent(index);
    setScreen("playing");
    setMessage(uri ? "" : "This song has no Spotify link yet");
    wanted.current = uri;
    if (!uri) {
      playerRef.current?.pause();
      setIsPlaying(false);
      return;
    }
    if (playerRef.current) {
      playerRef.current.loadEntity(uri);
      playerRef.current.play();
      return;
    }
    setMessage("Loading...");
    if (isLoading.current) return;

    isLoading.current = true;
    try {
      const api = await loadSpotify();
      const slot = slotRef.current;
      if (!slot) return;
      if (!wanted.current) {
        isLoading.current = false;
        return;
      }
      // Spotify swaps this box for its own player
      const box = document.createElement("div");
      slot.append(box);
      const first = wanted.current;
      api.createController(box, { uri: first, width: "100%", height: 80 }, (player) => {
        let hasStarted = false;
        player.addListener("playback_update", (update) => {
          if (!update.data.isPaused) hasStarted = true;
          // A pause can get lost while a song loads, so stop anything that shouldn't be playing
          if (!update.data.isPaused && !wanted.current) player.pause();
          setIsPlaying(!update.data.isPaused);
        });
        player.addListener("ready", () => {
          // The iPod may have been closed while this was loading
          if (!slotRef.current) return player.destroy();
          playerRef.current = player;
          isLoading.current = false;
          // Play the last song picked, even if it changed while loading
          if (wanted.current) setMessage("");
          if (wanted.current && wanted.current !== first) player.loadEntity(wanted.current);
          // Spotify can say it's ready a moment too early, so ask again until the music starts
          for (const delay of [0, 1000, 2500]) {
            setTimeout(() => {
              if (!hasStarted && playerRef.current === player && wanted.current) player.play();
            }, delay);
          }
        });
      });
    } catch {
      setMessage("Spotify didn't load. Try again?");
      isLoading.current = false;
    }
  }

  function skip(step: number) {
    if (songs.length === 0) return;
    playSong(((current ?? selected) + step + songs.length) % songs.length);
  }

  function playPause() {
    const isLoaded = song && spotifyUri(song.spotify) && playerRef.current;
    if (isLoaded) playerRef.current?.togglePlay();
    else playSong(current ?? selected);
  }

  function pressMiddle() {
    if (screen === "menu") playSong(selected);
    else playPause();
  }

  // The angle from the middle of the wheel to the finger
  function angleOf(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left - box.width / 2;
    const y = event.clientY - box.top - box.height / 2;
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  function startSpin(event: PointerEvent<HTMLDivElement>) {
    didSpin.current = false;
    spin.current = { angle: angleOf(event), turned: 0 };
  }

  function moveSpin(event: PointerEvent<HTMLDivElement>) {
    if (!spin.current) return;
    if (event.buttons === 0) {
      spin.current = null;
      return;
    }
    const angle = angleOf(event);
    // Going past the left side jumps from 180 to -180, so bring the change back into range
    const change = ((angle - spin.current.angle + 540) % 360) - 180;
    spin.current.angle = angle;
    spin.current.turned += change;

    const steps = Math.trunc(spin.current.turned / STEP);
    if (steps === 0) return;
    spin.current.turned -= steps * STEP;
    if (!didSpin.current) {
      didSpin.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (screen === "menu") setSelected((index) => Math.max(0, Math.min(songs.length - 1, index + steps)));
  }

  return (
    <section
      aria-label="Music"
      onPointerDown={onFocus}
      onFocusCapture={onFocus}
      className="ipod relative mx-auto w-72 rounded-[1.6rem] px-5 pt-5 pb-7"
    >
      {/* Drag it by its metal body. The screen and wheel sit on top of this layer. */}
      <div data-drag-handle className="absolute inset-0 rounded-[1.6rem] md:cursor-grab md:touch-none md:active:cursor-grabbing" />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close Music"
        className="chrome absolute -top-1 -right-1 z-10 size-8 rounded-full leading-none text-ink"
      >
        ✕
      </button>

      {/* Screen */}
      <div className="relative aspect-4/3 overflow-hidden rounded-md border-4 border-[#0c0612] bg-white text-ink">
        <div className="flex h-6 items-center justify-between bg-linear-to-b from-mist to-lilac px-2 text-xs font-bold">
          <span aria-hidden="true" className="w-6">{isPlaying ? "▶" : ""}</span>
          <span>{screen === "menu" ? "Tatiana's songs" : "Now Playing"}</span>
          <span aria-hidden="true" className="flex h-2.5 w-6 border border-ink p-px">
            <span className="w-4/5 bg-violet" />
          </span>
        </div>

        {/* Now playing. It stays here behind the menu, so the music keeps going. */}
        <div inert={screen === "menu"} className="absolute inset-x-0 top-6 bottom-0 flex flex-col justify-center gap-2 p-2">
          <div aria-live="polite" className="text-center leading-tight">
            <p className="truncate font-bold">{song?.title}</p>
            <p className="truncate text-sm">{song?.artist}</p>
            {message && <p className="mt-1 text-xs text-violet">{message}</p>}
          </div>
          <div ref={slotRef} className="overflow-hidden rounded-lg empty:hidden" />
        </div>

        {screen === "menu" && (
          <div className="absolute inset-x-0 top-6 bottom-0 overflow-y-auto bg-white">
            {songs.length === 0 && <p className="p-6 text-center">Songs coming soon</p>}
            <ol ref={listRef}>
              {songs.map((item, index) => (
                <li key={`${item.title}-${item.artist}`}>
                  <button
                    type="button"
                    onClick={() => playSong(index)}
                    onFocus={() => setSelected(index)}
                    className={`flex w-full items-center gap-2 px-2 py-1 text-left text-sm leading-tight outline-none ${
                      index === selected ? "bg-linear-to-b from-[#8a55a8] to-violet text-white" : ""
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{item.title}</span>
                      <span className="block truncate text-xs">{item.artist}</span>
                    </span>
                    <span aria-hidden="true">{index === current && isPlaying ? "♪" : "›"}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Click wheel. A click that ends a spin doesn't count as pressing a button. */}
      <div
        onPointerDown={startSpin}
        onPointerMove={moveSpin}
        onPointerUp={() => (spin.current = null)}
        onPointerCancel={() => (spin.current = null)}
        onClickCapture={(event) => {
          if (didSpin.current) event.stopPropagation();
          didSpin.current = false;
        }}
        className="relative mx-auto mt-7 size-48 touch-none rounded-full bg-[#f4f1f8] shadow-[0_0_0_1px_#8f86a0,inset_0_2px_6px_rgb(19_9_24/0.15)] select-none"
      >
        <button type="button" onClick={() => setScreen("menu")} className={`${wheelButton} top-1 left-1/2 h-11 w-20 -translate-x-1/2 text-sm font-bold`}>
          MENU
        </button>
        <button type="button" onClick={() => skip(-1)} aria-label="Previous song" className={`${wheelButton} top-1/2 left-1 size-12 -translate-y-1/2`}>
          <svg aria-hidden="true" viewBox="0 0 24 20" className="w-6" fill="currentColor">
            <path d="M2 4h2v12H2zM13 4v12l-8-6zM22 4v12l-8-6z" />
          </svg>
        </button>
        <button type="button" onClick={() => skip(1)} aria-label="Next song" className={`${wheelButton} top-1/2 right-1 size-12 -translate-y-1/2`}>
          <svg aria-hidden="true" viewBox="0 0 24 20" className="w-6" fill="currentColor">
            <path d="M20 4h2v12h-2zM11 4v12l8-6zM2 4v12l8-6z" />
          </svg>
        </button>
        <button type="button" onClick={playPause} aria-label={isPlaying ? "Pause" : "Play"} className={`${wheelButton} bottom-1 left-1/2 h-11 w-20 -translate-x-1/2`}>
          <svg aria-hidden="true" viewBox="0 0 28 20" className="w-7" fill="currentColor">
            <path d="M3 4v12l10-6zM17 4h3v12h-3zM22 4h3v12h-3z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={pressMiddle}
          aria-label={screen === "menu" ? "Play the highlighted song" : "Play or pause"}
          className="ipod-middle absolute top-1/2 left-1/2 size-[4.4rem] -translate-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-violet active:brightness-90"
        />
      </div>
    </section>
  );
}
