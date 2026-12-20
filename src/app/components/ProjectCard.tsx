type ProjectCardProps = {
    title: string, 
    oneLiner: string, 
    stage: string,
    builtWith: string;
};

export default function ProjectCard ({title, oneLiner, stage, builtWith}: ProjectCardProps) {
    return (
        <article className="rounded-lg border-2 border-violet p-6">
            <p className="text-sm">{stage}</p>
            <h2 className="text-2xl font-bold text-violet">{title}</h2>
            <p className="mt-2">{oneLiner}</p>
            <p className="text-sm">{builtWith}</p>
        </article>

        )
}