"use client";

import { useState } from "react";
import Image from "next/image";
import { email } from "../content/about";
import SpeechBubble from "./SpeechBubble";

export default function ContactPopup() {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied!");
    } catch {
      setMessage("Couldn't copy. Select the address above instead.");
    }
  }

  return (
    <div className="bg-mist p-4">
      <SpeechBubble>
        <Image
          src="/pixels/night.png"
          alt=""
          width={100}
          height={72}
          className="float-right ml-2 [image-rendering:pixelated]"
        />
        <p>Hiring, building something, or just curious? Say hi.</p>
        <p className="clear-both mt-1 font-bold break-all">{email}</p>
      </SpeechBubble>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copyEmail} className="rounded bg-violet px-3 py-1 font-bold text-white">
          Copy email
        </button>
        <a href={`mailto:${email}`} className="text-violet underline">
          Email me
        </a>
        <a href="https://www.linkedin.com/in/tatianamlopez" className="text-violet underline">
          LinkedIn
        </a>
        <a href="https://github.com/tlope6" className="text-violet underline">
          GitHub
        </a>
      </div>
      <p role="status" className="mt-2 min-h-6 text-sm">
        {message}
      </p>
    </div>
  );
}
