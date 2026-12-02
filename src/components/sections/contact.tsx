import { profile } from "@/lib/data";
import { CopyEmail } from "../copy-email";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "../icons";
import { Reveal } from "../reveal";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "in/smitrathod",
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "rathodsmit2177",
    href: profile.github,
    Icon: Github,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    Icon: Phone,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <Reveal className="card relative overflow-hidden rounded-[2rem] p-8 md:p-16">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-20 size-[460px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--glow-1), transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-20 size-[420px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--glow-2), transparent 65%)",
          }}
        />

        <div className="relative">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent-text">05</span>
            <span className="h-px w-8 bg-line-strong" />
            Contact
          </p>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance md:text-7xl">
            Have a project in mind?{" "}
            <span className="text-accent-text">Let&apos;s talk.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted text-pretty">
            I&apos;m open to frontend roles, freelance websites and
            collaborations. Send a message and I&apos;ll reply within a day.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-ink shadow-[0_10px_40px_-10px_var(--accent)] transition hover:-translate-y-0.5"
            >
              <Mail size={17} /> Say hello
            </a>
            <CopyEmail email={profile.email} />
          </div>

          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-bg/60 p-4 backdrop-blur transition hover:border-line-strong"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-elev-2 text-accent-text">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block truncate text-sm font-medium">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
