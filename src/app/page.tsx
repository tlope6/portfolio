import ProjectCard from "./components/ProjectCard";
import { project } from "./content/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <h1 className="text-4xl font-bold text-violet">Tatiana Lopez</h1>
      <p>I build prototypes that show people why a product matters to them.</p>
      <p>Technical Product Manager · Technical Sales Engineer</p>

      <h2 className="mt-8 text-2xl font-bold">Projects</h2>
      <section className="mt-4 grid gap-6 md:grid-cols-3">
        {project.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            oneLiner={project.oneLiner}
            stage={project.stage}
            builtWith={project.builtWith}
            href={project.href}
            image={project.image}
          />
        ))}
      </section>

      <h2 className="mt-8 text-2xl font-bold">Education</h2>
      <h3 className="mt-4 font-bold">University of Illinois Chicago</h3>
      <p>BS in Computer Science, minor in Psychology</p>
      <p>Expected May 2027</p>

      <h2 className="mt-8 text-2xl font-bold">Experience</h2>

      <h3 className="mt-4 font-bold">HERE Technologies, Sales &amp; Customer Intern</h3>
      <p>June to August 2026, Chicago</p>
      <ul className="list-disc pl-6">
        <li>
          Worked with a sales team member on a fleet and on-demand mobility demo
          that showed customers what HERE&apos;s platform can do.
        </li>
        <li>
          Built an internal knowledge system with another intern, so the BSA team
          could keep its information in one place.
        </li>
        <li>Added AI search, so the team could ask a question and find relevant solutions.</li>
      </ul>

      <h3 className="mt-6 font-bold">Extern, Supply Chain Document Processing Extern</h3>
      <p>March to June 2026, remote</p>
      <ul className="list-disc pl-6">
        <li>Built Python tools that read pharmaceutical documents automatically, cutting manual work.</li>
        <li>
          Created a chatbot for asking questions about supply chain data, which
          reached 80% user satisfaction.
        </li>
        <li>Developed AI document search (RAG) that answers from the documents themselves.</li>
        <li>Compared OCR engines to see which handled complex document layouts best.</li>
        <li>
          Automated how documents are sorted and routed, and connected each part
          into one end-to-end pipeline.
        </li>
      </ul>

      <h3 className="mt-6 font-bold">McDonald&apos;s Corporation, Software Engineer Intern</h3>
      <p>May 2024, Chicago</p>
      <ul className="list-disc pl-6">
        <li>
          Designed and built an interactive prototype that turned onboarding for
          new hires into a game.
        </li>
        <li>Improved it with feedback from users and colleagues in other teams.</li>
        <li>
          Worked across teams to connect Squarespace and third-party tools,
          making the workflow more efficient.
        </li>
        <li>Used data analysis to find ways to improve the onboarding process.</li>
      </ul>

      <h2 className="mt-8 text-2xl font-bold">Skills</h2>
      <ul className="mt-4 list-disc pl-6">
        <li>
          <strong>Languages:</strong> Python, Java, C++, C, JavaScript, SQL, Go,
          HTML and CSS
        </li>
        <li>
          <strong>Prototyping and demos:</strong> Figma, React, Three.js, Mapbox
          GL JS, Tailwind CSS, Flutter, Streamlit
        </li>
        <li>
          <strong>AI and data:</strong> scikit-learn, OpenCV, MediaPipe, spaCy,
          Hugging Face Transformers, OCR, RAG, NumPy, Plotly
        </li>
        <li>
          <strong>Backend and tools:</strong> Node.js, Express, FastAPI,
          PostgreSQL, Supabase, Git, Linux
        </li>
      </ul>

      <h2 className="mt-8 text-2xl font-bold">Contact</h2>
      <p className="mt-4">Hiring, building something, or just curious? Say hi.</p>
      <ul className="mt-2 flex flex-wrap gap-6">
        <li>
          <a className="text-violet underline" href="mailto:tatianamlopez27@gmail.com">
            Email
          </a>
        </li>
        <li>
          <a className="text-violet underline" href="https://www.linkedin.com/in/tatianamlopez">
            LinkedIn
          </a>
        </li>
        <li>
          <a className="text-violet underline" href="https://github.com/tlope6">
            GitHub
          </a>
        </li>
      </ul>
    </main>
  );
}
