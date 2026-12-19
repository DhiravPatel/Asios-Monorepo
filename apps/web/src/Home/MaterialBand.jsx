import { Marquee } from "../motion";

const words = ["Porcelain", "Vitrified", "Sanitaryware", "Wall Panels", "Ceiling Panels", "Slabs"];

// Oversized running band that separates the hero from the story.
const MaterialBand = () => (
  <section className="bg-paper border-b border-ink/10 py-6 md:py-9 overflow-hidden" aria-hidden="true">
    <Marquee duration={36} gap="2.5rem">
      {words.map((w, i) => (
        <span key={w} className="inline-flex items-center gap-10 display text-[52px] md:text-[92px] leading-none">
          <span className={i % 2 ? "text-outline-dark" : ""}>{w}</span>
          <span className="w-3 h-3 md:w-4 md:h-4 bg-primary rotate-45 inline-block" />
        </span>
      ))}
    </Marquee>
  </section>
);

export default MaterialBand;
