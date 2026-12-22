import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "eMotion | Tatiana Lopez",
  description: "A webcam app that reads hand gestures and responds with calming prompts.",
};

export default function EmotionPage() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-violet underline">
          Back to home
        </Link>

        <p className="mt-8 text-sm">Working app</p>
        <h1 className="text-4xl font-bold text-violet">eMotion</h1>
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

        <h2 className="mt-8 text-2xl font-bold">Who it&apos;s for</h2>
        <p className="mt-2">
          Someone who is overwhelmed and can&apos;t easily put it into words.
        </p>

        <h2 className="mt-8 text-2xl font-bold">The problem</h2>
        <p className="mt-2">
          Typing or talking about a feeling is hardest when the feeling is
          strongest.
        </p>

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
