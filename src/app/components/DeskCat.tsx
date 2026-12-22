"use client";

import { useEffect, useState } from "react";
import SpeechBubble from "./SpeechBubble";

// What the cat says, in order. Change these to anything you like.
const lines = ["Meow!", "Try the Wallpaper button.", "Purrr...", "Did you pick a card in Fun facts?", "What's on the mixtape?"];

// A little cat that sits on the taskbar. It blinks, flicks its tail, and talks when you pet it.
export default function DeskCat() {
  const [pets, setPets] = useState(0);
  const [isTalking, setIsTalking] = useState(false);

  // Each pet starts a new timer, and the old one is cancelled
  useEffect(() => {
    if (pets === 0) return;
    const timer = setTimeout(() => setIsTalking(false), 3000);
    return () => clearTimeout(timer);
  }, [pets]);

  function pet() {
    setPets(pets + 1);
    setIsTalking(true);
  }

  return (
    <div className="absolute right-6 bottom-full">
      <div role="status" className="absolute right-0 bottom-full mb-3 w-max max-w-52 text-center font-semibold">
        {/* The tail points at the top of the cat's head */}
        {isTalking && <SpeechBubble tailPlace="right-[29px]">{lines[(pets - 1) % lines.length]}</SpeechBubble>}
      </div>
      <button
        type="button"
        onClick={pet}
        aria-label="Pet the cat"
        className="block h-[60px] w-[72px] bg-[url(/pixels/cat.png)] bg-[length:216px_60px] outline-offset-2 outline-white [image-rendering:pixelated] focus-visible:outline-2 motion-safe:animate-cat motion-safe:active:translate-y-0.5"
      />
    </div>
  );
}
