import ProjectCard from "./components/ProjectCard";


export default function Home() {
  return (
    <main className="min-h-screen bg-paper p-8 text-ink">
      <h1 className="text-4xl font-bold text-violet"> Tatiana Lopez</h1>
      <p> I build prototypes that show people why a product matters to them</p>
      <p> Technical Product Manager * Technical Sales Engineer</p>
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <ProjectCard
          title="eMotion"
          oneLiner="A webcam app that reads hand gestures and responds with calming prompts."
          stage="Working app"
          builtWith = "Python, OpenCV, sckit-Learn"
        />
        <ProjectCard
          title="SketchSpeak"
          oneLiner="A prototype of an AI generative photo editor."
          stage="Figma Prototype"
          builtWith = "Figma"
        />
        <ProjectCard
          title="PsychTime"
          oneLiner="A journaling app that helps people notice patterns in their thoughts"
          stage="Working app"
          builtWith = "Flutter"
        />
        
      </section>
    </main>
  );
}
