import PageIntro from "../components/PageIntro";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data";

export default function Projects() {
  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <PageIntro
          eyebrow="Selected work"
          title="Projects with purpose."
          description="A mix of client-focused product work, technical training, and academic explorations — each one a step toward better digital problem-solving."
        />
        <div className="grid gap-5 pb-10 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
