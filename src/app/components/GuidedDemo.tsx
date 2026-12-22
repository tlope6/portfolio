"use client";

import { useState } from "react";

type Step = {
  title: string;
  text: string;
  link?: { href: string; label: string };
};

export default function GuidedDemo({ steps }: { steps: Step[] }) {
  // React remembers which step the visitor is on. Lists count from 0.
  const [current, setCurrent] = useState(0);
  const step = steps[current];

  return (
    <section
      aria-label="Guided demo"
      className="mt-8 rounded-lg border-2 border-violet p-6"
    >
      <div aria-live="polite" className="min-h-40">
        <p className="text-sm">
          Step {current + 1} of {steps.length}
        </p>
        <h2 className="text-2xl font-bold text-violet">{step.title}</h2>
        <p className="mt-2">{step.text}</p>
        {step.link && (
          <a
            href={step.link.href}
            className="mt-4 inline-block text-violet underline"
          >
            {step.link.label}
          </a>
        )}
      </div>

      <div className="mt-4 flex gap-4">
        <button
          type="button"
          onClick={() => setCurrent(current - 1)}
          disabled={current === 0}
          className="rounded border-2 border-violet px-4 py-2 disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setCurrent(current + 1)}
          disabled={current === steps.length - 1}
          className="rounded bg-violet px-4 py-2 text-white disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}
