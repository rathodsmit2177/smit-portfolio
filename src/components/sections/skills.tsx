import { skillGroups } from "@/lib/data";
import { skillIcons } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <SectionHeading
        index="04"
        eyebrow="Skills & tools"
        title={
          <>
            My <span className="text-accent-text">toolkit.</span>
          </>
        }
        intro="The languages, libraries and practices I use every day to ship reliable interfaces."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal
              key={group.title}
              delay={i * 60}
              className="card group rounded-3xl p-7 transition hover:border-line-strong"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-elev-2 text-accent-text transition group-hover:bg-accent group-hover:text-accent-ink">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1.5 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
