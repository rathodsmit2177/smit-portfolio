"use client";

import { useState } from "react";
import { type Project, type ProjectCategory, projects } from "@/lib/data";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Product",
  "Client",
  "AI",
  "Personal",
];

const categoryLabel: Record<ProjectCategory, string> = {
  Product: "Product work",
  Client: "Client website",
  AI: "AI tool",
  Personal: "Personal project",
};

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects"
        className="mb-10 flex flex-wrap gap-2"
      >
        {filters.map((f) => {
          const count =
            f === "All"
              ? projects.length
              : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                filter === f
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {f}
              <span className="font-mono text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      {featured.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <FeaturedCard key={project.title} project={project} />
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div
          className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${featured.length ? "mt-5" : ""}`}
        >
          {rest.map((project) => (
            <CompactCard key={project.title} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article
      className="card group relative flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-line-strong"
      style={{ "--pa": project.accent } as React.CSSProperties}
    >
      <div className="relative h-60 overflow-hidden border-b border-line bg-elev-2">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 transition duration-500 group-hover:opacity-70"
          style={{
            background: `radial-gradient(circle at 80% 0%, ${project.accent}55, transparent 55%), radial-gradient(circle at 0% 100%, ${project.accent}33, transparent 50%)`,
          }}
        />
        <div className="absolute inset-x-8 top-8 bottom-0 transition duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
          <Visual project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between gap-3 font-mono text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span
              className="size-2 rounded-full"
              style={{ background: project.accent }}
            />
            {categoryLabel[project.category]}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight md:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-1 font-medium text-accent-text">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm">
              <span className="mt-[3px] text-accent-text">↳</span>
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2 pt-7">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-elev-2 px-3 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CompactCard({ project }: { project: Project }) {
  return (
    <article className="card group relative flex flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 size-44 rounded-full opacity-30 blur-2xl transition group-hover:opacity-60"
        style={{ background: project.accent }}
      />
      <div className="relative flex items-center justify-between font-mono text-xs text-muted">
        <span>{categoryLabel[project.category]}</span>
        <span>{project.year}</span>
      </div>
      <h3 className="relative mt-5 font-display text-xl font-bold">
        {project.title}
      </h3>
      <p className="relative mt-1 text-sm font-medium text-accent-text">
        {project.tagline}
      </p>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-6">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-elev-2 px-2.5 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* Small CSS-only mock-ups so each card has a visual without screenshots. */
function Visual({ project }: { project: Project }) {
  const a = project.accent;
  return (
    <div className="h-full overflow-hidden rounded-t-2xl border border-b-0 border-line-strong bg-bg shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="ml-2 h-3 w-32 rounded-full bg-elev-2" />
      </div>
      {project.visual === "dashboard" && <Dashboard a={a} />}
      {project.visual === "shop" && <Shop a={a} />}
      {project.visual === "paper" && <Paper a={a} />}
      {project.visual === "site" && <Site a={a} />}
    </div>
  );
}

const bars = [42, 68, 55, 80, 62, 92, 74];

function Dashboard({ a }: { a: string }) {
  return (
    <div className="flex h-full">
      <div className="w-1/5 space-y-2 border-r border-line p-3">
        {[70, 90, 60, 80, 50].map((w, i) => (
          <div
            key={w}
            className="h-2 rounded"
            style={{
              width: `${w}%`,
              background: i === 1 ? a : "var(--line-strong)",
            }}
          />
        ))}
      </div>
      <div className="flex-1 space-y-3 p-3">
        <div className="grid grid-cols-3 gap-2">
          {["1.2k", "86", "24"].map((n, i) => (
            <div key={n} className="rounded-lg border border-line p-2">
              <div className="h-1.5 w-1/2 rounded bg-line-strong" />
              <div
                className="mt-1.5 font-display text-sm font-bold"
                style={{ color: i === 0 ? a : undefined }}
              >
                {n}
              </div>
            </div>
          ))}
        </div>
        <div className="flex h-20 items-end gap-1.5 rounded-lg border border-line p-2">
          {bars.map((h, i) => (
            <div
              key={h}
              className="flex-1 rounded-t"
              style={{
                height: `${h}%`,
                background: i === 5 ? a : "var(--line-strong)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Shop({ a }: { a: string }) {
  return (
    <div className="grid grid-cols-3 gap-2.5 p-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="space-y-1.5">
          <div
            className="aspect-square rounded-lg"
            style={{ background: i % 2 ? "var(--bg-elev-2)" : `${a}40` }}
          />
          <div className="h-1.5 w-3/4 rounded bg-line-strong" />
          <div className="h-1.5 w-1/3 rounded" style={{ background: a }} />
        </div>
      ))}
    </div>
  );
}

function Paper({ a }: { a: string }) {
  return (
    <div className="flex h-full gap-3 p-3">
      <div className="w-1/3 space-y-2 rounded-lg border border-line p-2.5">
        {["Std 10", "Science", "Ch 1–5"].map((t) => (
          <div
            key={t}
            className="rounded-md bg-elev-2 px-2 py-1 font-mono text-[9px] text-muted"
          >
            {t}
          </div>
        ))}
        <div
          className="rounded-md px-2 py-1 text-center font-mono text-[9px] font-bold text-black"
          style={{ background: a }}
        >
          Generate ✦
        </div>
      </div>
      <div className="flex-1 space-y-2 rounded-lg bg-elev p-3">
        <div className="mx-auto h-2 w-1/2 rounded bg-line-strong" />
        {[1, 2, 3, 4].map((q) => (
          <div key={q} className="flex items-center gap-2">
            <span className="font-mono text-[9px]" style={{ color: a }}>
              Q{q}
            </span>
            <div className="h-1.5 flex-1 rounded bg-line-strong" />
            <span className="rounded bg-elev-2 px-1 font-mono text-[8px] text-muted">
              p.{q * 12}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Site({ a }: { a: string }) {
  return (
    <div className="space-y-3 p-4">
      <div className="h-3 w-2/3 rounded" style={{ background: a }} />
      <div className="h-2 w-1/2 rounded bg-line-strong" />
      <div className="flex gap-2">
        <div className="h-5 w-16 rounded-full" style={{ background: a }} />
        <div className="h-5 w-16 rounded-full border border-line-strong" />
      </div>
      <div className="grid grid-cols-3 gap-2 pt-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-14 rounded-lg border border-line bg-elev-2"
          />
        ))}
      </div>
    </div>
  );
}
