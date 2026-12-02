import { profile } from "@/lib/data";
import { Github, Linkedin, Mail } from "../icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-10 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © 2026 {profile.name}. Designed & built with Next.js and Tailwind CSS.
        </p>
        <div className="flex items-center gap-2">
          {[
            { href: profile.github, label: "GitHub", Icon: Github },
            { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="grid size-9 place-items-center rounded-full border border-line transition hover:border-line-strong hover:text-fg"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#top"
            className="ml-2 rounded-full border border-line px-4 py-2 transition hover:text-fg"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
