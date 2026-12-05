import { ArrowDown } from "lucide-react";
import PageIntro from "../components/PageIntro";
import { experience } from "../data";

export default function Experience() {
  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <PageIntro
          eyebrow="Experience & education"
          title="Learning by building."
          description="A growing path across product development, cloud fundamentals, enterprise systems, and security — grounded in hands-on academic work."
        />
        <div className="grid gap-8 pb-12 lg:grid-cols-[0.55fr_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <p className="max-w-sm text-lg leading-8 text-black/55">
              Currently looking for an OJT placement where I can contribute, learn from a strong
              team, and keep turning ideas into useful software.
            </p>
            <ArrowDown className="mt-8 text-black/30" size={24} />
          </div>
          <div className="relative">
            <div className="absolute bottom-8 left-[7px] top-8 w-px bg-black/10 sm:left-[9px]" />
            <div className="space-y-5">
              {experience.map((item, index) => (
                <article key={item.role} className="relative pl-9 sm:pl-12">
                  <span className="absolute left-0 top-9 z-10 size-4 rounded-full border-[4px] border-[#fcfcfb] bg-[#77b9e5] sm:size-5" />
                  <div className="rounded-[1.75rem] border border-black/[0.07] bg-white p-6 transition-transform hover:-translate-y-0.5 sm:p-8">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#dff1ff] px-3 py-1.5 text-xs font-semibold">
                        {item.date}
                      </span>
                      <span className="text-xs font-medium text-black/30">0{index + 1}</span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                      {item.role}
                    </h2>
                    <p className="mt-1 font-semibold text-black/45">{item.company}</p>
                    <p className="mt-5 max-w-2xl leading-7 text-black/55">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
