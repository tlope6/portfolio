"use client";

import { useState } from "react";
import DesktopWindow from "../components/DesktopWindow";
import ProjectCard from "../components/ProjectCard";
import { project } from "../content/projects";

export default function Desktop() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-linear-to-br from-violet to-plum p-6">
      <button type="button" onClick={() => setIsOpen(true)} className="mb-6 p-2 text-white">
        <span aria-hidden="true" className="block text-4xl">📁</span>
        Projects
      </button>

      {isOpen && (
        <DesktopWindow title="Projects" onClose={() => setIsOpen(false)}>
          <div className="grid gap-4">
            {project.map((item) => (
              <ProjectCard key={item.slug} {...item} />
            ))}
          </div>
        </DesktopWindow>
      )}
    </main>
  );
}