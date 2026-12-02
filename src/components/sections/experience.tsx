import { education, experience } from "@/lib/data";
import { GraduationCap } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve{" "}
            <span className="text-accent-text">worked & learned.</span>
          </>
        }
        intro="From internship to production features on a live real-estate platform, here's the journey so far."
      />

      <ol className="relative space-y-6 md:pl-12">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[15px] hidden w-px bg-gradient-to-b from-accent via-line-strong to-transparent md:block"
        />

        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 80} className="relative">
            <TimelineDot current={job.current} />
            <article className="card rounded-3xl p-7 md:p-9">
              <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-2xl font-bold md:text-3xl">
                      {job.company}
                    </h3>
                    {job.current && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-lg font-medium text-accent-text">
                    {job.role}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs text-muted md:flex-col md:items-end">
                  <span className="rounded-full border border-line px-3 py-1">
                    {job.period}
                  </span>
                  <span>
                    {job.type} · {job.location}
                  </span>
                </div>
              </header>

              <p className="mt-5 max-w-3xl leading-relaxed text-muted">
                {job.summary}
              </p>

              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[15px] leading-relaxed"
                  >
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-elev-2 px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}

        <Reveal as="li" delay={160} className="relative">
          <TimelineDot />
          <article className="card rounded-3xl p-7 md:p-9">
            <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-elev-2 text-accent-text">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold md:text-3xl">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-muted">{education.school}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-xs text-muted md:flex-col md:items-end">
                <span className="rounded-full border border-line px-3 py-1">
                  {education.period}
                </span>
                <span>
                  Score {education.score} · {education.location}
                </span>
              </div>
            </header>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted">
              {education.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {education.focus.map((subject) => (
                <li
                  key={subject}
                  className="rounded-full border border-line px-3 py-1 text-sm text-muted"
                >
                  {subject}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </ol>
    </section>
  );
}

function TimelineDot({ current }: { current?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-10 -left-12 hidden size-[31px] place-items-center rounded-full border border-line-strong bg-bg md:grid"
    >
      <span
        className={`relative size-2.5 rounded-full ${current ? "ping-dot bg-accent" : "bg-subtle"}`}
      />
    </span>
  );
}
