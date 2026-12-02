import { marquee } from "@/lib/data";

export function TechMarquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee overflow-hidden border-y border-line py-6">
      <ul
        aria-label="Technologies I use"
        className="marquee-track flex w-max gap-12"
      >
        {items.map((item, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: list is duplicated on purpose for the loop
            key={`${item}-${i}`}
            aria-hidden={i >= marquee.length}
            className="flex items-center gap-12 font-display text-2xl font-semibold whitespace-nowrap text-subtle md:text-3xl"
          >
            {item}
            <span className="text-accent-text">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
