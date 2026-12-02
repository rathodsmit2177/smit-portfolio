import { Reveal } from "../reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span className="text-accent-text">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
