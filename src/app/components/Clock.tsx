"use client";

import { useEffect, useState } from "react";

const readTime = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

// The little clock in the corner of the taskbar
export default function Clock() {
  const [time, setTime] = useState(readTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(readTime()), 5000);
    return () => clearInterval(timer);
  }, []);

  return <span className="hidden shrink-0 rounded bg-ink/40 px-3 py-1 tabular-nums sm:block">{time}</span>;
}
