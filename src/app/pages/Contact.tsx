import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FormEvent, useState } from "react";
import PageIntro from "../components/PageIntro";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    setSent(true);
    window.location.href = `mailto:officialzy17@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="px-5 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <PageIntro
          eyebrow="Get in touch"
          title="Let’s build something."
          description="Have an OJT opportunity, project idea, or just want to say hello? Send a note and I’ll get back to you."
        />

        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="flex flex-col justify-between rounded-[2rem] bg-[#dff1ff] p-7 sm:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-black/40">
                Direct contact
              </p>
              <a
                href="mailto:officialzy17@gmail.com"
                className="mt-6 flex items-start gap-3 text-xl font-bold tracking-[-0.03em] sm:text-2xl"
              >
                <Mail className="mt-1 shrink-0" size={20} />
                <span className="break-all">officialzy17@gmail.com</span>
              </a>
              <p className="mt-5 flex items-center gap-3 text-sm text-black/55">
                <MapPin size={18} />
                Mendez, Cavite, Philippines
              </p>
            </div>
            <div className="mt-16 space-y-2">
              <a
                href="https://linkedin.com/in/zyrel-suello"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white/70 px-5 py-4 font-semibold transition-colors hover:bg-white"
              >
                LinkedIn
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://github.com/officialzy17-starting"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white/70 px-5 py-4 font-semibold transition-colors hover:bg-white"
              >
                GitHub
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-black/[0.07] bg-white p-7 sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Your name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  className="w-full rounded-2xl border border-black/10 bg-[#f7f7f5] px-4 py-4 outline-none transition focus:border-[#70b8e5] focus:ring-4 focus:ring-[#dff1ff]"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Email address</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="jane@example.com"
                  className="w-full rounded-2xl border border-black/10 bg-[#f7f7f5] px-4 py-4 outline-none transition focus:border-[#70b8e5] focus:ring-4 focus:ring-[#dff1ff]"
                />
              </label>
            </div>
            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-semibold">Message</span>
              <textarea
                required
                name="message"
                rows={7}
                placeholder="Tell me a little about the opportunity or project..."
                className="w-full resize-none rounded-2xl border border-black/10 bg-[#f7f7f5] px-4 py-4 outline-none transition focus:border-[#70b8e5] focus:ring-4 focus:ring-[#dff1ff]"
              />
            </label>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-black/40">
                Submitting opens your email app with the message ready to send.
              </p>
              <button
                type="submit"
                className="rounded-full bg-[#101114] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                {sent ? "Message prepared" : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
