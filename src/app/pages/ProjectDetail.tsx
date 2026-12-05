import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, useParams } from "react-router";
import { projects } from "../data";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
        <h1 className="text-5xl font-bold tracking-[-0.06em]">Project not found.</h1>
        <Link to="/projects" className="mt-8 inline-flex items-center gap-2 font-semibold">
          <ArrowLeft size={17} /> Back to projects
        </Link>
      </section>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="px-5 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <Link
          to="/projects"
          className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-black/50 hover:text-black"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>
        <header className="max-w-5xl pb-14 pt-14 md:pb-20 md:pt-20">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-black/40">
            {project.kicker} · {project.year}
          </p>
          <h1 className="text-[clamp(3.4rem,9vw,8rem)] font-bold leading-[0.86] tracking-[-0.075em]">
            {project.title}
          </h1>
        </header>

        <div
          className={`project-visual project-visual--${project.tone} relative aspect-[16/7] overflow-hidden rounded-[2rem] md:rounded-[3rem]`}
        />

        <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-[0.45fr_1fr] lg:gap-24">
          <aside>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/35">
              My role
            </p>
            <p className="mt-2 font-semibold">{project.role}</p>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-black/35">
              Tools & topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#dff1ff] px-3 py-1.5 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </aside>
          <div>
            <p className="text-2xl font-medium leading-[1.55] tracking-[-0.025em] sm:text-3xl">
              {project.longDescription}
            </p>
            <div className="mt-12 border-t border-black/10 pt-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/40">
                Key contributions
              </h2>
              <ul className="mt-6 space-y-5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-4 text-base leading-7 text-black/60">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#dff1ff]">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-[2rem] border border-black/[0.07] bg-white p-7 transition-colors hover:bg-[#dff1ff] sm:p-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/40">
              Next project
            </p>
            <p className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-4xl">
              {nextProject.title}
            </p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#101114] text-white sm:size-14">
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </article>
  );
}
