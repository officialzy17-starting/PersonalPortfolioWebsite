import { ArrowRight, Hand } from "lucide-react";
import { Link } from "react-router";
import CatEyes from "../components/CatEyes";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data";

export default function Home() {
  return (
    <>
      <section className="overflow-hidden px-5 md:px-8">
        <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1400px] flex-col items-center justify-center py-20 text-center md:py-28">
          <div className="hero-orb hero-orb--left" />
          <div className="hero-orb hero-orb--right" />
          <p className="relative mb-7 flex items-center gap-2 text-base font-medium text-black/60">
            <Hand size={18} className="text-[#4f9acb]" />
            Hello, I’m Zyrel
          </p>
          <h1 className="relative text-[clamp(4.4rem,14vw,12.5rem)] font-bold leading-[0.78] tracking-[-0.09em]">
            I’m Zyrel.
          </h1>
          <div className="relative mt-8 flex flex-col items-center gap-6">
            <span className="rounded-full bg-[#dff1ff] px-6 py-3 text-base font-semibold sm:text-lg">
              Project Developer
            </span>
            <p className="max-w-2xl text-lg leading-8 text-black/58 sm:text-xl">
              Building thoughtful digital products where clear design meets dependable code.
            </p>
            <Link
              to="/contact"
              className="group mt-2 flex items-center gap-3 rounded-full bg-[#101114] px-7 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-0.5"
            >
              Contact me
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <CatEyes />
          </div>
          <div className="absolute bottom-8 left-0 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-black/35 md:flex">
            <span className="h-px w-10 bg-black/20" />
            Scroll to explore
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-black/40">
                Selected work
              </p>
              <h2 className="text-4xl font-bold tracking-[-0.055em] sm:text-6xl">
                Featured projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="group flex w-fit items-center gap-2 text-sm font-semibold"
            >
              View all projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
