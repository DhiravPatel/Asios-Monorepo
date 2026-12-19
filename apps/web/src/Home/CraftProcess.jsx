import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

const steps = [
  {
    index: "01",
    label: "Sourced",
    title: "Clay & minerals.",
    desc: "Carefully selected raw materials from the rich mineral belts of Gujarat — graded, batched, and tested before they ever reach the line.",
  },
  {
    index: "02",
    label: "Pressed",
    title: "Form & body.",
    desc: "High-pressure forming under Italian-grade hydraulic presses gives our tile bodies the density and dimensional precision specifiers expect.",
  },
  {
    index: "03",
    label: "Glazed",
    title: "Surface & art.",
    desc: "Digital printing meets traditional glaze chemistry. Every finish — matte, polished, structured — is calibrated against a master sample.",
  },
  {
    index: "04",
    label: "Fired & inspected",
    title: "Kiln to crate.",
    desc: "Tunnel kilns at 1,200°C, then a four-stage QC pass. Only what passes the master inspector reaches a container.",
  },
];

const CraftProcess = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  // The red line fills as the timeline crosses the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

  return (
    <section className="section bg-paper relative overflow-hidden">
      <div className="absolute inset-0 tile-grid opacity-50 pointer-events-none" />
      <div className="relative shell">
        <div className="grid lg:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <SectionHeading
            className="lg:col-span-8"
            index="04"
            eyebrow="The craft"
            title={
              <>
                From clay to <em className="display-italic text-primary">container.</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 lede">
            Four stages, one standard. The work happens on the same floor every day — and we&apos;d rather show you
            than tell you.
          </Reveal>
        </div>

        <div ref={ref} className="relative">
          {/* timeline rail */}
          <div className="hidden lg:block absolute left-0 right-0 top-[9px] h-px bg-ink/15">
            <motion.div className="absolute inset-0 bg-primary origin-left" style={{ scaleX: reduce ? 1 : fill }} />
          </div>
          <div className="lg:hidden absolute top-0 bottom-0 left-[9px] w-px bg-ink/15">
            <motion.div className="absolute inset-0 bg-primary origin-top" style={{ scaleY: reduce ? 1 : fill }} />
          </div>

          <Stagger className="grid lg:grid-cols-4 gap-12 lg:gap-8" stagger={0.14}>
            {steps.map((s) => (
              <StaggerItem key={s.index} className="group relative pl-10 lg:pl-0 lg:pr-6">
                {/* node */}
                <span className="absolute left-0 top-0 lg:static flex items-center justify-center w-[19px] h-[19px] bg-paper border border-primary rotate-45 lg:mb-10">
                  <span className="w-[7px] h-[7px] bg-primary transition-transform duration-500 ease-editorial group-hover:scale-[2.4]" />
                </span>

                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <span className="display text-[72px] md:text-[96px] leading-[0.8] text-outline-dark transition-all duration-700 ease-editorial group-hover:!text-primary group-hover:[-webkit-text-stroke:0px]">
                    {s.index}
                  </span>
                  <span className="eyebrow !text-[10px]">{s.label}</span>
                </div>
                <h3 className="display text-[28px] md:text-[32px] leading-tight mb-4">{s.title}</h3>
                <p className="text-[14.5px] text-sand-600 leading-[1.85]">{s.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-16 md:mt-20">
          <Link to="/quality-assurance" className="btn-link">
            See the quality process <FiArrowUpRight className="arrow w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default CraftProcess;
