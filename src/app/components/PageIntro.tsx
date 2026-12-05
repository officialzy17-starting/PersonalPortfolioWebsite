export default function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-4xl pb-12 pt-16 md:pb-20 md:pt-24">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-black/45">
        {eyebrow}
      </p>
      <h1 className="text-[clamp(3.25rem,9vw,7.6rem)] font-bold leading-[0.88] tracking-[-0.075em]">
        {title}
      </h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-black/55 md:text-xl">{description}</p>
    </div>
  );
}
