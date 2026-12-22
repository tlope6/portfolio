import { useEffect, useState } from "react";

// A custom hook: a function that uses React's hooks so any component can type out text.
// It returns how many letters have been typed so far.
export default function useTyping(text: string, startDelay: number) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;

    // Visitors who ask for less motion see all the text at once
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const firstLine = text.indexOf("\n");

    let wait = 34;
    if (count === 0) wait = startDelay;
    else if (count < firstLine) wait = 95;
    else if (count === firstLine || count === firstLine + 1) wait = 380;

    // Each letter sets a timer for the next one
    const timer = setTimeout(() => setCount(lessMotion ? text.length : count + 1), lessMotion ? 0 : wait);
    return () => clearTimeout(timer);
  }, [count, text, startDelay]);

  return count;
}
