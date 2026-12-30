export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  stage: string;
  builtWith: string;
  href?: string;
  // The demo video. "npm run videos" fills this in.
  video?: string;
  image?: { src: string; alt: string };
};

export const project: Project[] = [
  {
    slug: "emotion",
    title: "eMotion",
    oneLiner: "A webcam app that reads hand gestures and responds with calming prompts.",
    stage: "Working app",
    builtWith: "Python, OpenCV, MediaPipe, scikit-learn",
    href: "/projects/emotion",
    image: {
      src: "/projects/eMotion/emotion-cover.webp",
      alt: "eMotion's start screen, with a list of five emotions and a confidence percentage for each",
    },
  },
  {
    slug: "sketchspeak",
    title: "SketchSpeak",
    oneLiner: "Edit AI images by sketching, pointing and talking, and see what the AI understood first.",
    stage: "Figma prototype",
    builtWith: "Figma",
    href: "/projects/sketchspeak",
    image: {
      src: "/projects/SketchSpeak/sketchspeak-cover.webp",
      alt: "Two SketchSpeak screens: a rough sketch of four apples, then the AI listing what it understood",
    },
  },
  {
    slug: "psychtime",
    title: "PsychTime",
    oneLiner: "A companion app that helps people ride out urges and notice their patterns.",
    stage: "In progress",
    builtWith: "Flutter",
    href: "/projects/psychtime",
    image: {
      src: "/projects/PsychTime/psychtime-cover.webp",
      alt: "PsychTime's logo, a purple jellyfish above the app's name",
    },
  },
  {
    slug: "supply-chain",
    title: "Supply Chain Assistant",
    oneLiner: "Checks invoices against purchase orders and flags what doesn't match.",
    stage: "In progress",
    builtWith: "Python, FastAPI, Tesseract OCR, React",
    href: "/projects/supply-chain",
    image: {
      src: "/projects/SupplyChain/supply-chain-cover.webp",
      alt: "The assistant comparing an invoice with its order, with a red warning that 75 units were billed but 65 were ordered",
    },
  },
];
