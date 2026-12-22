import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "../content/projects";
import SpotlightCard from "./reactbits/SpotlightCard";

// Our colors for the spotlight that follows the mouse
const cardColors = {
  "--spotlight-card-surface": "#ffffff",
  "--spotlight-card-border": "transparent",
  "--spotlight-card-shadow": "none",
} as CSSProperties;

type ProjectCardProps = Omit<Project, "slug">;

export default function ProjectCard({ title, oneLiner, stage, builtWith, href, image }: ProjectCardProps) {
  return (
    // "group" lets the picture react when any part of the card is hovered
    <article className="group rounded-lg border-2 border-violet bg-white transition duration-200 focus-within:shadow-xl hover:shadow-xl motion-safe:hover:-translate-y-1">
      <SpotlightCard
        theme="light"
        spotlightColor="#9B6EAB"
        intensity={1}
        borderGlow={1}
        style={cardColors}
        className="flex h-full flex-col rounded-md! p-0!"
      >
      {image && (
        <div className="overflow-hidden bg-ink">
          <Image
            src={image.src}
            alt={image.alt}
            width={1600}
            height={800}
            className="aspect-2/1 w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className="self-start rounded bg-mist px-2 py-0.5 text-sm">{stage}</p>
        <h3 className="mt-2 font-fancy text-2xl text-violet">{title}</h3>
        <p className="mt-1">{oneLiner}</p>
        <p className="mt-2 text-sm">{builtWith}</p>
        {href && (
          // The ::after layer makes the whole card clickable
          <Link
            href={href}
            className="mt-auto pt-4 font-bold text-violet underline after:absolute after:inset-0"
          >
            See the {title} demo
          </Link>
        )}
      </div>
      </SpotlightCard>
    </article>
  );
}
