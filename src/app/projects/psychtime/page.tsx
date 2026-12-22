import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuidedDemo from "../../components/GuidedDemo";

export const metadata: Metadata = {
  title: "PsychTime | Tatiana Lopez",
  description:
    "A companion app that helps people ride out urges and notice their patterns.",
};


const demoSteps = [
  {
    title: "Who it's for",
    text: "Someone who knows what they want an image to look like but can't describe it in a prompt.",
  },
  {
    title: "What's hard today",
    text: "The AI guesses wrong, and people rewrite the prompt again and again.",
  },
  {
    title: "Watch it work",
    text: "Circle part of an image, say what should change, and see a preview first.",
  },
  {
    title: "Why it matters",
    text: "People can correct a misunderstanding before anything is generated.",
  },
  {
    title: "Try it",
    text: "Open the prototype and click through it yourself.",
    link: {
      href: "https://www.figma.com/proto/ptigYLs4ZxECUS5IgwwGiE/SketchSpeak-Frameworks?node-id=0-1&t=G3eLflO4Fniv2J5V-1",
      label: "Try the Figma prototype",
    },
  },
];

export default function PsychTimePage() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <article className="mx-auto max-w-2xl">
        <Link href="/quick#projects" className="text-violet underline">
          Back to projects
        </Link>

        <p className="mt-8 text-sm">In progress</p>
        <h1 className="text-4xl font-fancy text-violet">PsychTime</h1>
        <p className="mt-2 text-xl">
          A companion app that helps people ride out urges and notice their
          patterns.
        </p>
        <a
          href="https://www.figma.com/proto/WJRK4gBMgVKvfP85s4i6yE/PsychTime-Prototype?t=G3eLflO4Fniv2J5V-1"
          className="mt-4 inline-block text-violet underline"
        >
          Try the Figma prototype
        </a>

        <Image
          src="/projects/PsychTime/psychtime-screen.webp"
          alt="PsychTime's welcome screen, with a purple jellyfish above the app's name and a Get started button"
          width={438}
          height={962}
          className="mx-auto mt-6 h-auto w-full max-w-64 rounded-lg"
        />

        <h2 className="mt-8 text-2xl font-bold">What the prototype shows</h2>
        <ul className="mt-2 list-disc pl-6">
          <li>
            <strong>A companion:</strong> people choose an animal, name it and
            pick the app&apos;s colors.
          </li>
          <li>
            <strong>Help in the moment:</strong> one tap when an urge shows up,
            and the companion helps them ride it out.
          </li>
          <li>
            <strong>An if-then plan:</strong> a small step to take when a hard
            moment comes, such as a five-minute walk.
          </li>
          <li>
            <strong>Patterns:</strong> the app shares what it noticed and asks,
            &quot;Does this sound right?&quot;
          </li>
        </ul>

        <h2 className="mt-8 text-2xl font-bold">Good to know</h2>
        <p className="mt-2">
          PsychTime supports self-reflection. It isn&apos;t a replacement for
          professional care.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Built with</h2>
        <p className="mt-2">Figma, Flutter</p>
      </article>
    </main>
  );
}
