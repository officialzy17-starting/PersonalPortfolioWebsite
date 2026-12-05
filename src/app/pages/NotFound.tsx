import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-[1400px] flex-col items-start justify-center px-5 md:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-black/40">
        404 — Not found
      </p>
      <h1 className="mt-4 text-6xl font-bold tracking-[-0.07em] sm:text-8xl">Wrong turn.</h1>
      <p className="mt-5 max-w-md text-lg leading-8 text-black/50">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white"
      >
        <ArrowLeft size={16} /> Back home
      </Link>
    </section>
  );
}
