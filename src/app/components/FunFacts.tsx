"use client";

import { useState } from "react";
import Image from "next/image";
import { facts } from "../content/about";
import SpeechBubble from "./SpeechBubble";

const pictures = ["moon", "sun", "star"];

// Three cards lie face down. Picking one flips it and tells a fact from content/about.ts.
export default function FunFacts() {
  // Which three facts are on the table, and which cards have been flipped
  const [round, setRound] = useState(0);
  const [flipped, setFlipped] = useState<number[]>([]);
  const cards = facts.slice(round * 3, round * 3 + 3);
  const picked = flipped[flipped.length - 1];
  const allFlipped = flipped.length === cards.length;

  function pick(index: number) {
    // The last card in the list is the one being read, so picking a card again moves it to the end
    setFlipped((list) => [...list.filter((item) => item !== index), index]);
  }

  function dealAgain() {
    setFlipped([]);
    setRound((round + 1) % Math.ceil(facts.length / 3));
  }

  return (
    <div className="bg-paper p-4">
      <div className="flex justify-center gap-2 sm:gap-4">
        {cards.map((fact, index) => {
          const isFlipped = flipped.includes(index);
          return (
            <button
              key={fact}
              type="button"
              onClick={() => pick(index)}
              aria-label={isFlipped ? `Read the ${pictures[index]} card again` : `Flip card ${index + 1}`}
              className={`aspect-44/64 w-[88px] rounded-md perspective-midrange transition-transform outline-offset-4 outline-violet focus-visible:outline-3 motion-safe:hover:-translate-y-2 sm:w-[132px] ${
                picked === index ? "-translate-y-1" : ""
              }`}
            >
              <span
                className={`relative block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none ${
                  isFlipped ? "rotate-y-180" : ""
                }`}
              >
                {["back", pictures[index]].map((side, sideIndex) => (
                  <Image
                    key={side}
                    src={`/pixels/card-${side}.png`}
                    alt=""
                    fill
                    sizes="132px"
                    draggable={false}
                    className={`backface-hidden [image-rendering:pixelated] ${sideIndex === 1 ? "rotate-y-180" : ""}`}
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <SpeechBubble className="mt-5">
        <p aria-live="polite" className="min-h-18">
          {picked === undefined ? "Pick a card, any card. Each one tells you something about me." : cards[picked]}
        </p>
      </SpeechBubble>

      <button type="button" onClick={dealAgain} disabled={!allFlipped} className="keycap keycap-dark mt-4 text-sm disabled:invisible">
        Deal again
      </button>
    </div>
  );
}
