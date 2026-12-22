import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
    title: string, 
    oneLiner: string, 
    stage: string,
    builtWith: string;
    href?: string;
    image?: { src: string; alt: string };
};

export default function ProjectCard ({title, oneLiner, stage, builtWith, href, image}: ProjectCardProps) {
    return (
        <article className="rounded-lg border-2 border-violet p-6">
            {image && (
                <Image
                    src={image.src}
                    alt={image.alt}
                    width={1600}
                    height={800}
                    className="mb-4 aspect-2/1 w-full rounded object-cover"
                />
            )}
            <p className="text-sm">{stage}</p>
            <h2 className="text-2xl font-bold text-violet">{title}</h2>
            <p className="mt-2">{oneLiner}</p>
            <p className="text-sm">{builtWith}</p>
            {href && (
                <Link href={href} className="mt-4 inline-block text-violet underline">
                    Read about {title}
                </Link>
            )}
        </article>

        )
}