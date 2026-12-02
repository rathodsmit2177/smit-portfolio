import { Reveal } from "../reveal";
import { ProjectGrid } from "./projects";
import { SectionHeading } from "./section-heading";

export function Work() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title={
          <>
            Things I&apos;ve{" "}
            <span className="text-accent-text">designed & built.</span>
          </>
        }
        intro="Production features, client websites with their own admin panels, and an AI tool, all shipped with React and Next.js."
      />
      <Reveal>
        <ProjectGrid />
      </Reveal>
    </section>
  );
}
