import { profile, rotatingWords, stats } from "@/lib/data";
import { ArrowRight, MapPin } from "../icons";
import { Reveal } from "../reveal";
import { Spotlight } from "../spotlight";

export function Hero() {
  return (
    <Spotlight className="overflow-hidden">
      <section
        id="top"
        className="relative mx-auto grid max-w-6xl gap-14 px-4 pt-36 pb-20 sm:px-6 md:pt-44 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:pb-28"
      >
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 -z-10"
        />
        <div
          aria-hidden="true"
          className="float-slow pointer-events-none absolute -top-24 right-[-10%] -z-10 size-[520px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--glow-2), transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 left-[-15%] -z-10 size-[420px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--glow-1), transparent 65%)",
          }}
        />

        <div>
          <Reveal>
            {profile.available && (
              <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-elev/60 py-1.5 pr-4 pl-3 text-sm text-muted backdrop-blur">
                <span className="ping-dot relative size-2 rounded-full bg-accent" />
                Open to new opportunities
              </p>
            )}
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display text-[2.75rem] leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient">
                Hi, I&apos;m {profile.firstName}.
              </span>
              <br />I build{" "}
              <span
                className="word-rotator text-accent-text"
                style={
                  { "--count": rotatingWords.length } as React.CSSProperties
                }
              >
                {rotatingWords.map((word, i) => (
                  <span
                    key={word}
                    style={{ "--i": i } as React.CSSProperties}
                    aria-hidden={i > 0}
                  >
                    {word}
                  </span>
                ))}
              </span>
              <br />
              for the web.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              I&apos;m a frontend engineer at{" "}
              <span className="font-medium text-fg">Housivity</span>, building
              scalable, responsive web apps with React, Next.js and TypeScript.
              I care about clean UI, smooth loading states and the small details
              that make a product feel fast.
            </p>
          </Reveal>

          <Reveal
            delay={240}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-ink shadow-[0_10px_40px_-10px_var(--accent)] transition hover:-translate-y-0.5"
            >
              See my work
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 font-medium transition hover:bg-elev-2"
            >
              Get in touch
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} /> {profile.location}
            </span>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <CodeCard />
        </Reveal>

        <Reveal delay={300} className="lg:col-span-2">
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4 [&>div]:bg-bg">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 p-6">
                <dt className="order-2 text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-4xl font-bold tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </Spotlight>
  );
}

function CodeCard() {
  const k = "text-[var(--syn-key)]";
  const s = "text-[var(--syn-str)]";
  const p = "text-[var(--syn-fn)]";
  const c = "text-subtle";
  return (
    <div className="relative mx-auto w-full max-w-md lg:rotate-[1.5deg]">
      {/* Floating shimmer card: a nod to the loading states I build */}
      <div className="card absolute -top-10 -right-4 z-10 hidden w-48 rounded-2xl p-3.5 sm:block lg:-right-10">
        <div className="mb-2.5 flex items-center gap-2.5">
          <div className="shimmer size-8 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <div className="shimmer h-2 w-4/5 rounded" />
            <div className="shimmer h-2 w-1/2 rounded" />
          </div>
        </div>
        <p className="font-mono text-[10px] text-muted">loading users…</p>
      </div>

      <div className="card overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-muted">smit.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
          <code>
            <span className={c}>{"// hello, world 👋"}</span>
            {"\n"}
            <span className={k}>const</span> <span className={p}>smit</span> ={" "}
            {"{"}
            {"\n"} role:{" "}
            <span className={s}>&quot;Frontend Engineer&quot;</span>,{"\n"}{" "}
            company: <span className={s}>&quot;Housivity&quot;</span>,{"\n"}{" "}
            degree: <span className={s}>&quot;BCA · MKBU&quot;</span>,{"\n"}{" "}
            stack: [{"\n"} <span className={s}>&quot;React&quot;</span>,{" "}
            <span className={s}>&quot;Next.js&quot;</span>,{"\n"}{" "}
            <span className={s}>&quot;TypeScript&quot;</span>,{" "}
            <span className={s}>&quot;Tailwind&quot;</span>,{"\n"} ],
            {"\n"} loves: <span className={s}>&quot;clean, fast UI&quot;</span>,
            {"\n"} available: <span className={k}>true</span>,{"\n"}
            {"}"};{"\n\n"}
            <span className={p}>smit</span>.<span className={p}>build</span>(
            <span className={s}>&quot;your next idea&quot;</span>)
            <span className="blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </code>
        </pre>
      </div>
    </div>
  );
}
