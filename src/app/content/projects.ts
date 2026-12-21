export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  stage: string;
  builtWith: string;
};

export const project: Project[] = [
  {
    slug: "emotion",
    title: "eMotion",
    oneLiner: "A webcam app that reads hand gestures and responds with calming prompts.",
    stage: "Working app",
    builtWith: "Python, OpenCV, MediaPipe, scikit-learn",
  },
  {
    slug: "sketchspeak",
    title: "SketchSpeak",
    oneLiner: "Edit AI images by sketching, pointing and talking, and see what the AI understood first.",
    stage: "Figma prototype",
    builtWith: "Figma",
  },
  {
    slug: "psychtime",
    title: "PsychTime",
    oneLiner: "A journaling app that helps people notice patterns in their thoughts.",
    stage: "In progress",
    builtWith: "Flutter",
  },
];
