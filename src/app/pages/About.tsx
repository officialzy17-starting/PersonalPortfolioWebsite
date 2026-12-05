import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import PageIntro from "../components/PageIntro";
import { skills } from "../data";

export default function About() {
  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <PageIntro
          eyebrow="About me"
          title="Curious by default."
          description="I’m an IT student and aspiring developer who enjoys understanding how systems work — then making them clearer, more useful, and easier to use."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="about-portrait relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#dff1ff] sm:min-h-[560px]">
            <div className="absolute inset-x-8 bottom-8 rounded-[1.5rem] bg-white/85 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <MapPin size={16} />
                Mendez, Cavite
              </div>
              <p className="mt-1 text-sm text-black/45">Philippines</p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2rem] bg-[#101114] p-7 text-white sm:p-10 lg:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-white/40">
                A little more
              </p>
              <p className="mt-7 text-2xl font-medium leading-[1.5] tracking-[-0.025em] sm:text-3xl">
                I’m a fourth-year BS Information Technology student at STI College Tagaytay. My
                experience spans web development, databases, SAP S/4HANA, AWS fundamentals, and
                cybersecurity labs.
              </p>
              <p className="mt-7 max-w-2xl leading-7 text-white/55">
                I care about the details behind a good experience: thoughtful structure, accessible
                interfaces, reliable implementation, and a team that communicates clearly. I’m
                currently seeking an OJT placement where I can keep learning through meaningful
                work.
              </p>
            </div>
            <Link
              to="/contact"
              className="group mt-12 flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
            >
              Get in touch
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="py-20 md:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.45fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-black/40">
                Toolkit
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-[-0.055em]">Skills I’m growing.</h2>
            </div>
            <div className="flex flex-wrap content-start gap-3">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  className={`rounded-full px-5 py-3 text-sm font-semibold ${
                    index % 4 === 0 ? "bg-[#dff1ff]" : "border border-black/10 bg-white"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
