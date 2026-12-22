"use client";

import { useState } from "react";

const email = "tatianamlopez27@gmail.com";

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
      <div className="flex gap-3">
        {/* Speech bubble */}
        <svg aria-hidden="true" viewBox="0 0 48 48" className="size-12 shrink-0">
          <path d="M24 5C12 5 4 12 4 21c0 6 4 11 10 14l-2 9 11-7h1c12 0 20-7 20-16S36 5 24 5Z" fill="#ffffff" stroke="#6A3683" strokeWidth="2.5" />
        </svg>
        <div>
          <p>Hiring, building something, or just curious? Say hi.</p>
          <p className="mt-1 font-bold break-all">{email}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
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
