import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuidedDemo from "../../components/GuidedDemo";

export const metadata: Metadata = {
  title: "Supply Chain Assistant | Tatiana Lopez",
  description: "Checks invoices against purchase orders and flags what doesn't match.",
};

const demoSteps = [
  {
    title: "Who it's for",
    text: "A receiving clerk at a pharmacy distributor who checks each invoice against its purchase order.",
  },
  {
    title: "What's hard today",
    text: "Comparing them by hand is slow, and a wrong quantity or price is easy to miss.",
  },
  {
    title: "Watch it work",
    text: "The clerk uploads an invoice. Here, the supplier billed 75 units but the order was for 65, so the app flags it.",
  },
  {
    title: "Why it matters",
    text: "The clerk sees what's wrong before the invoice is paid, and decides whether to alert the team.",
  },
  {
    title: "Go deeper",
    text: "The project is still in progress. You can follow along in the code.",
    link: {
      href: "https://github.com/tlope6/supply-chain-doc-assistant",
      label: "See the code on GitHub",
    },
  },
];

export default function SupplyChainPage() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <article className="mx-auto max-w-2xl">
        <Link href="/quick#projects" className="text-violet underline">
          Back to projects
        </Link>

        <p className="mt-8 text-sm">In progress</p>
        <h1 className="text-4xl font-fancy text-violet">Supply Chain Assistant</h1>
        <p className="mt-2 text-xl">
          Checks invoices against purchase orders and flags what doesn&apos;t
          match.
        </p>
        <a
          href="https://github.com/tlope6/supply-chain-doc-assistant"
          className="mt-4 inline-block text-violet underline"
        >
          See the code on GitHub
        </a>

        <Image
          src="/projects/SupplyChain/supply-chain-cover.webp"
          alt="The assistant comparing an invoice with its order, with a red warning that 75 units were billed but 65 were ordered"
          width={1600}
          height={800}
          className="mt-6 h-auto w-full rounded-lg border-2 border-violet"
        />

        <GuidedDemo steps={demoSteps} />

        <h2 className="mt-8 text-2xl font-bold">What it does so far</h2>
        <ul className="mt-2 list-disc pl-6">
          <li>
            <strong>Reads the invoice:</strong> it pulls the invoice number,
            order number, quantity and unit price from an image.
          </li>
          <li>
            <strong>Finds mismatches:</strong> it flags a wrong quantity, a
            wrong price, a missing order or anything it couldn&apos;t read.
          </li>
          <li>
            <strong>Keeps the clerk in charge:</strong> the Slack alert is set
            up to go out only after the clerk chooses to send it.
          </li>
          <li>
            <strong>Takes questions:</strong> a chat, still being set up, will
            answer from the saved invoice records.
          </li>
        </ul>

        <h2 className="mt-8 text-2xl font-bold">How it&apos;s doing</h2>
        <p className="mt-2">
          On 24 clean sample invoices, it caught all 8 with planted errors and
          raised no false alarms. Those samples share one simple layout. When
          they were tilted by 10 degrees, it couldn&apos;t read any of them and
          sent them all for review.
        </p>

        <h2 className="mt-8 text-2xl font-bold">What I&apos;m adding next</h2>
        <ol className="mt-2 list-decimal pl-6">
          <li>
            <strong>Duplicate check:</strong> warn the clerk when the same
            invoice comes in twice, so it isn&apos;t paid twice.
          </li>
          <li>
            <strong>Item and total checks:</strong> confirm it&apos;s the right
            product and that the math adds up.
          </li>
          <li>
            <strong>Delivery check:</strong> compare what was ordered, what
            arrived and what was billed.
          </li>
          <li>
            <strong>Fix and approve:</strong> let the clerk correct a misread
            field, then approve or reject the invoice with a reason.
          </li>
          <li>
            <strong>Messier scans:</strong> handle tilted and blurry invoices,
            and more than one layout.
          </li>
        </ol>

        <h2 className="mt-8 text-2xl font-bold">Good to know</h2>
        <p className="mt-2">
          The distributor, invoices and orders are made up. I began with
          AI-generated starter code, and my focus now is understanding it and
          making it my own.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Built with</h2>
        <p className="mt-2">
          Python, FastAPI, Tesseract OCR, SQLAlchemy, React
        </p>
      </article>
    </main>
  );
}
