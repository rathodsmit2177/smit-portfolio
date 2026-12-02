import { education, profile, values } from "@/lib/data";
import { Briefcase, GraduationCap, MapPin } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <SectionHeading
        index="01"
        eyebrow="About me"
        title={
          <>
            Turning product ideas into{" "}
            <span className="text-accent-text">interfaces people enjoy.</span>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="card rounded-3xl p-7 md:col-span-4 md:p-9">
          <div className="space-y-5 text-lg leading-relaxed text-muted text-pretty">
            <p>
              I&apos;m{" "}
              <span className="font-medium text-fg">{profile.name}</span>, a
              frontend engineer from Gujarat. Since November 2024 I&apos;ve been
              building features for{" "}
              <span className="font-medium text-fg">Housivity</span>, a
              real-estate platform, working across the buyer website and the
              admin panel with React, Next.js and TypeScript.
            </p>
            <p>
              My path started with a{" "}
              <span className="font-medium text-fg">BCA degree</span> at MKBU
              and an internship at IT Hub Software, where I learned to turn
              designs into clean, responsive pages. Today I ship production
              features, integrate APIs, manage state with Zustand and Redux, and
              build client websites and AI tools on the side.
            </p>
            <p>
              I care about the details: loading states that feel instant,
              layouts that never break on a phone, and code the next developer
              can read.
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={100}
          className="card relative flex flex-col overflow-hidden rounded-3xl p-7 md:col-span-2"
        >
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 size-48 rounded-full blur-2xl"
            style={{ background: "var(--glow-1)" }}
          />
          <Briefcase className="text-accent-text" size={22} />
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">
            Currently
          </p>
          <p className="mt-2 font-display text-2xl font-bold leading-tight">
            Software Developer at Housivity
          </p>
          <p className="mt-2 text-sm text-muted">
            Nov 2024 — Present · Full-time
          </p>
          <div className="mt-auto flex items-center gap-2 pt-6 text-sm text-muted">
            <MapPin size={15} /> {profile.location}
          </div>
        </Reveal>

        <Reveal
          delay={150}
          className="card relative overflow-hidden rounded-3xl p-7 md:col-span-3 md:p-9"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-ink">
              <GraduationCap size={22} />
            </span>
            <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              {education.period}
            </span>
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">
            Education
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold leading-tight">
            {education.degree}
          </h3>
          <p className="mt-1.5 text-muted">{education.school}</p>
          <div className="mt-5 flex items-end gap-3">
            <span className="font-display text-5xl font-extrabold text-accent-text">
              {education.score}
            </span>
            <span className="pb-2 text-sm text-muted">aggregate score</span>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {education.focus.slice(0, 4).map((subject) => (
              <li
                key={subject}
                className="rounded-full border border-line px-3 py-1 text-sm text-muted"
              >
                {subject}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-4 md:col-span-3">
          {values.map((value, i) => (
            <Reveal
              key={value.title}
              delay={200 + i * 60}
              className="card flex gap-4 rounded-3xl p-6"
            >
              <span className="font-mono text-sm text-accent-text">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">
                  {value.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {value.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
