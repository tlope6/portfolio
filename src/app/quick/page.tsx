import type { Metadata } from "next";
import Link from "next/link";
import ContactPopup from "../components/ContactPopup";
import IdBadge from "../components/IdBadge";
import Panel from "../components/Panel";
import ProjectCard from "../components/ProjectCard";
import ScrollEffects from "../components/ScrollEffects";
import SmoothScroll from "../components/SmoothScroll";
import Wallpaper from "../components/Wallpaper";
import SplitText from "../components/reactbits/SplitText";
import { experience } from "../content/experience";
import { project } from "../content/projects";
import { skills } from "../content/skills";

export const metadata: Metadata = {
  title: "Quick view | Tatiana Lopez",
  description: "Tatiana Lopez's projects, experience, skills and résumé on one page.",
};

const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function QuickView() {
  return (
    <ScrollEffects>
      <SmoothScroll />

      {/* The wallpaper stays behind the page and drifts slowly as you scroll */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div data-drift className="absolute inset-x-0 top-0 h-[115%]">
          <Wallpaper kind="liquid" />
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 pb-10 sm:px-6">
        {/* Introduction, with the badge hanging beside it */}
        <header className="grid items-center gap-6 lg:-mt-6 lg:grid-cols-[1fr_18rem]">
          <div className="rounded-lg border-2 border-plum bg-paper p-6 text-ink shadow-xl sm:p-10">
            <SplitText
              tag="h1"
              text="Tatiana Lopez"
              effect="pop"
              trigger="load"
              splitType="words, chars"
              hoverEffect="wave"
              delay={35}
              duration={0.6}
              textAlign="left"
              className="font-pixel text-5xl text-violet sm:text-7xl"
            />
            {/* The effect hides the name until it runs, so show it if JavaScript is off */}
            <noscript>
              <style>{".split-parent { visibility: visible !important; }"}</style>
            </noscript>
            <p className="mt-4 max-w-xl text-xl sm:text-2xl">
              I build prototypes that show people why a product matters to them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/projects/Resume/resume.pdf"
                download="Tatiana-Lopez-Resume.pdf"
                className="rounded border-2 border-violet bg-violet px-4 py-2 font-bold text-white hover:bg-plum"
              >
                Download résumé
              </a>
              <Link
                href="/"
                className="rounded border-2 border-violet px-4 py-2 font-bold text-violet hover:bg-mist"
              >
                Explore my desktop
              </Link>
            </div>
          </div>
          <IdBadge />
        </header>

        <Panel id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-3">
            {project.map((item) => (
              <ProjectCard
                key={item.slug}
                title={item.title}
                oneLiner={item.oneLiner}
                stage={item.stage}
                builtWith={item.builtWith}
                href={item.href}
                image={item.image}
              />
            ))}
          </div>
        </Panel>

        <Panel id="experience" title="Experience">
          {/* <details> opens and closes by itself, with no JavaScript */}
          <div className="grid gap-3">
            {experience.map((job, index) => (
              <details key={job.org} open={index === 0} className="group rounded border-2 border-violet bg-white">
                <summary className="flex cursor-pointer list-none items-center gap-4 p-4 hover:bg-mist [&::-webkit-details-marker]:hidden">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-violet">{job.org}</h3>
                    <p>{job.title}</p>
                    <p className="text-sm">
                      {job.dates} · {job.place}
                    </p>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="size-5 shrink-0 text-violet transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M3 7l7 7 7-7" />
                  </svg>
                </summary>
                <ul className="list-disc space-y-1 px-4 pb-4 pl-9">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <h3 className="mt-6 text-lg font-bold text-violet">Education</h3>
          <p className="font-bold">University of Illinois Chicago</p>
          <p>BS in Computer Science, minor in Psychology</p>
          <p className="text-sm">Expected May 2027</p>
        </Panel>

        <Panel id="skills" title="Skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.group}>
                <h3 className="font-bold text-violet">{skill.group}</h3>
                <ul data-chips className="mt-2 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded bg-mist px-2 py-1 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>

        <Panel id="contact" title="New message">
          <ContactPopup />
        </Panel>
      </main>

      {/* The same taskbar idea as the desktop. It stays at the bottom while you scroll. */}
      <nav
        aria-label="Sections"
        className="sticky bottom-0 z-10 flex items-center gap-1 border-t-2 border-lilac bg-plum p-2 font-pixel text-sm text-white sm:gap-2 sm:text-base"
      >
        <div className="flex flex-1 overflow-x-auto sm:gap-2">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="shrink-0 rounded px-1 py-1 hover:bg-violet sm:px-3">
              {section.label}
            </a>
          ))}
        </div>
        <Link href="/" className="shrink-0 rounded bg-paper px-2 py-1 text-violet sm:px-3">
          Desktop
        </Link>
      </nav>
    </ScrollEffects>
  );
}
