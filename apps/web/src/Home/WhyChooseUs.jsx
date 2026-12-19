import { FiAward, FiCpu, FiHeadphones, FiPenTool, FiTag, FiTruck } from "react-icons/fi";
import { Reveal, SectionHeading, Spotlight, Stagger, StaggerItem } from "../motion";

const items = [
  { Icon: FiCpu, title: "Italian Technology", description: "Cutting-edge Italian machinery underpins every line we run, holding finish and tolerance to a single standard." },
  { Icon: FiAward, title: "Premium Quality", description: "Materials sourced and graded with deliberation. We ship only what we'd lay in our own homes." },
  { Icon: FiPenTool, title: "Considered Design", description: "Modern, restrained, and tailored — our designs read as confidently quiet rather than fashionable." },
  { Icon: FiTag, title: "Honest Pricing", description: "Direct-from-manufacturer pricing means competitive cost without trade-offs on craft." },
  { Icon: FiTruck, title: "Timely Delivery", description: "Logistics tuned for export — your shipments leave when planned, arrive when promised." },
  { Icon: FiHeadphones, title: "Customer Care", description: "Long-term relationships, not transactions. We're here before, during, and after the order." },
];

const WhyChooseUs = () => {
  return (
    <section className="section surface-dark relative overflow-hidden">
      <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
      <div className="absolute -bottom-52 right-0 w-[640px] h-[520px] bg-primary/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative shell">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
          <SectionHeading
            light
            className="lg:col-span-8"
            index="05"
            eyebrow="Why Asios"
            title={
              <>
                The standard <br />
                <em className="display-italic text-ember">we hold ourselves to.</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 lede lede-light">
            Six commitments shape every product, every shipment, and every conversation. They are the reason our
            partners stay.
          </Reveal>
        </div>

        <Stagger className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 border-t border-l border-white/10" stagger={0.08}>
          {items.map(({ Icon, title, description }, i) => (
            <StaggerItem key={title}>
              <Spotlight className="group h-full p-8 md:p-10 border-b border-r border-white/10 min-h-[280px] flex flex-col">
                <div className="relative flex items-start justify-between mb-12">
                  <span className="relative flex items-center justify-center w-14 h-14 border border-white/20 transition-all duration-700 ease-editorial group-hover:border-ember group-hover:rotate-45">
                    <Icon className="w-6 h-6 text-white transition-transform duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-ember" />
                  </span>
                  <span className="mono text-[11px] tracking-[0.2em] text-white/35 group-hover:text-ember transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="relative display !text-white text-[28px] md:text-[32px] mb-3 leading-tight">{title}</h3>
                <p className="relative text-[14.5px] text-white/60 leading-[1.8] group-hover:text-white/80 transition-colors duration-500">
                  {description}
                </p>
                <span className="relative mt-auto pt-8 block">
                  <span className="block h-px w-8 bg-white/25 group-hover:w-full group-hover:bg-ember transition-all duration-700 ease-editorial" />
                </span>
              </Spotlight>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default WhyChooseUs;
