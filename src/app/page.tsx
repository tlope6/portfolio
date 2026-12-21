import ProjectCard from "./components/ProjectCard";
import {project} from "./content/projects";


export default function Home() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <h1 className="text-4xl font-bold text-violet"> Tatiana Lopez</h1>
      <p> I build prototypes that show people why a product matters to them</p>
      <p> Technical Product Manager * Technical Sales Engineer</p>
      <section className="mt-8 grid gap-6 md:grid-cols-3">
      {project.map((project) => (
        <ProjectCard
          key={project.slug}
          title={project.title}
          oneLiner={project.oneLiner}
          stage={project.stage} 
          builtWith={project.builtWith}
        />
      ))}
        
      </section>
    </main>
  );
}
