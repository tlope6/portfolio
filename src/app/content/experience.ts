export type Experience = {
  org: string;
  title: string;
  dates: string;
  place: string;
  highlights: string[];
};

// One list feeds both the ID badge and Quick view
export const experience: Experience[] = [
  {
    org: "HERE Technologies",
    title: "Sales & Customer Intern",
    dates: "June to August 2026",
    place: "Chicago",
    highlights: [
      "Worked with a sales team member on a fleet and on-demand mobility demo that showed customers what HERE's platform can do.",
      "Built an internal knowledge system with another intern, so the BSA team could keep its information in one place.",
      "Added AI search, so the team could ask a question and find relevant solutions.",
    ],
  },
  {
    org: "Extern",
    title: "Supply Chain Document Processing Extern",
    dates: "April to June 2026",
    place: "Remote",
    highlights: [
      "Built Python tools that read pharmaceutical documents automatically, cutting manual work.",
      "Created a chatbot for asking questions about supply chain data, which reached 80% user satisfaction.",
      "Developed AI document search (RAG) that answers from the documents themselves.",
      "Compared OCR engines to see which handled complex document layouts best.",
      "Automated how documents are sorted and routed, and connected each part into one end-to-end pipeline.",
    ],
  },
  {
    org: "McDonald's Corporation",
    title: "Software Engineer Intern",
    dates: "May 2024",
    place: "Chicago",
    highlights: [
      "Designed and built an interactive prototype that turned onboarding for new hires into a game.",
      "Improved it with feedback from users and colleagues in other teams.",
      "Worked across teams to connect Squarespace and third-party tools, making the workflow more efficient.",
      "Used data analysis to find ways to improve the onboarding process.",
    ],
  },
];
