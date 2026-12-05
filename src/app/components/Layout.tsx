import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const links = [
  { label: "Home", to: "/" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#fcfcfb] text-[#101114]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#fcfcfb]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-8">
          <Link to="/" className="group flex items-center gap-3" aria-label="Zyrel Suello — Home">
            <span className="grid size-10 place-items-center rounded-full bg-[#101114] text-sm font-bold text-white transition-transform group-hover:-rotate-6">
              ZS
            </span>
            <span className="hidden text-[17px] font-bold tracking-[-0.03em] sm:block">
              Zyrel Suello
            </span>
          </Link>

          <nav className="hidden items-center rounded-full bg-[#f1f2f3] p-1.5 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white text-black shadow-[0_1px_8px_rgba(0,0,0,0.06)]"
                      : "text-black/55 hover:text-black"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/Zyrel-Suello-Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-black hover:text-white sm:flex"
            >
              Resume <Download size={15} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full bg-[#101114] text-white lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-black/5 bg-[#fcfcfb] px-5 py-5 lg:hidden">
            <div className="mx-auto grid max-w-[1400px] gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-lg font-semibold ${
                      isActive ? "bg-[#dff1ff]" : "hover:bg-black/5"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href="/Zyrel-Suello-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-2 flex items-center justify-between rounded-2xl bg-[#101114] px-4 py-3 text-lg font-semibold text-white"
              >
                Resume <Download size={18} />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="px-5 pb-5 pt-16 md:px-8 md:pt-24">
        <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-[#101114] px-6 py-8 text-white md:px-10 md:py-10">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-medium text-white/55">
                Have a project or opportunity?
              </p>
              <Link
                to="/contact"
                className="group flex items-center gap-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl"
              >
                Let’s talk
                <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65">
              <a className="hover:text-white" href="mailto:officialzy17@gmail.com">
                Email
              </a>
              <a
                className="hover:text-white"
                href="https://linkedin.com/in/zyrel-suello"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="hover:text-white"
                href="https://github.com/officialzy17-starting"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/40 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} Zyrel Suello</p>
            <p>Mendez, Cavite, Philippines</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
