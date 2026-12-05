import { ArrowUpRight, Cloud, Code2, ShieldCheck, Stethoscope } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../data";

const icons = {
  "toothpeak-dental-clinic": Stethoscope,
  "aws-cloud-labs": Cloud,
  "cybersecurity-simulations": ShieldCheck,
  "academic-app-prototypes": Code2,
};

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const Icon = icons[project.slug as keyof typeof icons] ?? Code2;

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group block rounded-[1.75rem] border border-black/[0.07] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(15,20,30,0.08)] ${
        featured ? "h-full" : ""
      }`}
    >
      <div
        className={`project-visual project-visual--${project.tone} relative flex aspect-[16/10] overflow-hidden rounded-[1.3rem] p-6`}
      >
        <span className="relative z-10 grid size-12 place-items-center rounded-2xl bg-white/80 shadow-sm backdrop-blur">
          <Icon size={23} />
        </span>
        <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-[#101114] text-white transition-transform duration-300 group-hover:rotate-12">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="px-2 pb-3 pt-5 sm:px-3">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/40">
          <span>{project.kicker}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-2xl font-bold tracking-[-0.04em] sm:text-[1.7rem]">{project.title}</h3>
        <p className="mt-2 max-w-xl text-sm leading-6 text-black/55">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-[#eef7ff] px-3 py-1.5 text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
