import { FiGlobe } from "react-icons/fi";
import { Counter, Marquee, Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

// The markets pictured on the previous flag strip, set as type instead.
const rowA = ["Australia", "Somalia", "Azerbaijan", "United States", "United Kingdom", "UAE", "Maldives", "Nepal", "Ghana"];
const rowB = ["Serbia", "Vietnam", "Yemen", "Germany", "Malta", "Greece", "Cuba", "Brazil", "Peru"];

const stats = [
  { value: "50+", label: "Export Markets" },
  { value: "5", label: "Continents" },
  { value: "1,200+", label: "Designs Shipped" },
  { value: "8+", label: "Years of Craft" },
];

const Row = ({ names, outline }) =>
  names.map((n) => (
    <span key={n} className="inline-flex items-center gap-8 md:gap-14">
      <span
        className={`display text-[40px] md:text-[64px] leading-[1.1] transition-colors duration-500 ${
          outline ? "text-outline-dark hover:!text-primary hover:[-webkit-text-stroke:0px]" : "text-ink hover:text-primary"
        }`}
      >
        {n}
      </span>
      <span aria-hidden="true" className="block w-2.5 h-2.5 md:w-3.5 md:h-3.5 bg-primary rotate-45 shrink-0" />
    </span>
  ));

const GlobalFootprint = ({ index = "07" }) => {
  return (
    <section className="section bg-bone relative overflow-hidden">
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
          <SectionHeading
            className="lg:col-span-8"
            index={index}
            eyebrow="Global Reach"
            title={
              <>
                Where Asios <em className="display-italic text-primary">arrives.</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 flex lg:justify-end">
            <span className="relative flex items-center justify-center w-24 h-24 md:w-28 md:h-28">
              <span className="absolute inset-0 rounded-full border border-dashed border-ink/25 animate-spin-slow" />
              <FiGlobe className="w-9 h-9 text-primary" strokeWidth={1} />
            </span>
          </Reveal>
        </div>
      </div>

      <Reveal y={24} className="border-y border-ink/10 py-6 md:py-9 flex flex-col gap-1 md:gap-3">
        <Marquee duration={55} gap="2rem">
          <Row names={rowA} />
        </Marquee>
        <Marquee duration={62} reverse gap="2rem">
          <Row names={rowB} outline />
        </Marquee>
      </Reveal>

      <div className="shell">
        <Stagger className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 border-t border-l border-ink/10" stagger={0.09}>
          {stats.map((s) => (
            <StaggerItem key={s.label} className="group px-5 md:px-8 py-8 md:py-10 border-b border-r border-ink/10 transition-colors duration-700 ease-editorial hover:bg-paper">
              <div className="display text-[44px] md:text-[64px] leading-none text-ink group-hover:text-primary transition-colors duration-500">
                <Counter value={s.value} />
              </div>
              <div className="eyebrow mt-4 !text-[10px]">{s.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default GlobalFootprint;
