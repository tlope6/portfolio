import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuidedDemo from "../../components/GuidedDemo";

export const metadata: Metadata = {
  title: "eMotion | Tatiana Lopez",
  description: "A webcam app that reads hand gestures and responds with calming prompts.",
};

const demoSteps = [
  {
    title: "Who it's for",
    text: "Someone who is overwhelmed and can't easily put it into words.",
  },
  {
    title: "What's hard today",
    text: "Typing or talking about a feeling is hardest when the feeling is strongest.",
  },
  {
    title: "Watch it work",
    text: "Make a hand gesture, and eMotion shows which emotion it sees and how confident it is. Then it answers with a short, supportive message.",
  },
  {
    title: "Why it matters",
    text: "People can share how they feel without words and without touching the keyboard.",
  },
  {
    title: "Try it",
    text: "Look through the code, or keep reading to see how we built it.",
    link: {
      href: "https://github.com/tlope6/eMotion",
      label: "See the code on GitHub",
    },
  },
];

export default function EmotionPage() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <article className="mx-auto max-w-2xl">
        <Link href="/quick#projects" className="text-violet underline">
          Back to projects
        </Link>

        <p className="mt-8 text-sm">Working app</p>
        <h1 className="text-4xl font-fancy text-violet">eMotion</h1>
        <p className="mt-2 text-xl">
          A webcam app that reads hand gestures and responds with calming prompts.
        </p>
        <a
          href="https://github.com/tlope6/eMotion"
          className="mt-4 inline-block text-violet underline"
        >
          See the code on GitHub
        </a>

        <Image
          src="/projects/eMotion/emotion-cover.webp"
          alt="eMotion's start screen, with a list of five emotions and a confidence percentage for each"
          width={1600}
          height={787}
          className="mt-6 h-auto w-full rounded-lg"
        />

        <GuidedDemo steps={demoSteps} />

        <h2 className="mt-8 text-2xl font-bold">What we built</h2>
        <p className="mt-2">
          Our team of three made an app that recognizes five emotions from hand
          gestures in real time. It answers each one with a short, supportive
          message, such as a reminder to take a deep breath.
        </p>

        <h2 className="mt-8 text-2xl font-bold">My part</h2>
        <p className="mt-2">
          I focused on the interface and helped collect data. I made sure the
          screen shows how confident the app is in each result.
        </p>

        <h2 className="mt-8 text-2xl font-bold">What we learned</h2>
        <p className="mt-2">
          Thirteen people tried it, and we saw that people show the same emotion
          in different ways. We used their input to give the app more varied
          examples, and its accuracy improved.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Privacy</h2>
        <p className="mt-2">
          eMotion doesn&apos;t save webcam video. When someone records training
          examples, it saves only the positions of their hands.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Good to know</h2>
        <p className="mt-2">
          eMotion supports reflection and calming down. It isn&apos;t therapy or
          a diagnosis.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Built with</h2>
        <p className="mt-2">Python, OpenCV, MediaPipe, scikit-learn</p>
      </article>
    </main>
  );
}
