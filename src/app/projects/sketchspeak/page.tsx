import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuidedDemo from "../../components/GuidedDemo";

export const metadata: Metadata = {
  title: "SketchSpeak | Tatiana Lopez",
  description:
    "A phone interface for editing AI images by sketching, pointing and talking.",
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

export default function SketchSpeakPage() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <article className="mx-auto max-w-2xl">
        <Link href="/quick#projects" className="text-violet underline">
          Back to projects
        </Link>

        <p className="mt-8 text-sm">Figma prototype</p>
        <h1 className="text-4xl font-fancy text-violet">SketchSpeak</h1>
        <p className="mt-2 text-xl">
          Edit AI images by sketching, pointing and talking, and see what the AI
          understood first.
        </p>
        <a
          href="https://www.figma.com/proto/ptigYLs4ZxECUS5IgwwGiE/SketchSpeak-Frameworks?node-id=0-1&t=G3eLflO4Fniv2J5V-1"
          className="mt-4 inline-block text-violet underline"
        >
          Try the Figma prototype
        </a>

        <Image
          src="/projects/SketchSpeak/sketchspeak-screens.webp"
          alt="Two SketchSpeak screens. In the first, someone draws four rough circles and asks for four identical apples on a table. In the second, the AI lists what it understood before generating anything."
          width={1030}
          height={784}
          className="mt-6 h-auto w-full rounded-lg"
        />

        <GuidedDemo steps={demoSteps} />

        <h2 className="mt-8 text-2xl font-bold">The problem</h2>
        <p className="mt-2">
          Image tools ask people to turn a picture in their head into words, and
          then hide how the AI read those words. When it guesses wrong, people
          rewrite the prompt again and again.
        </p>

        <h2 className="mt-8 text-2xl font-bold">The design</h2>
        <p className="mt-2">
          SketchSpeak is a phone interface where people sketch, point, gesture
          and talk directly on the image, with no menus to dig through.
        </p>

        <h2 className="mt-8 text-2xl font-bold">A decision that mattered</h2>
        <p className="mt-2">
          The AI shows what it understood before it acts, previews changes and
          sums up the result. That adds a step, but it lowers the risk of
          getting the wrong image.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Built with</h2>
        <p className="mt-2">Figma</p>
      </article>
    </main>
  );
}
