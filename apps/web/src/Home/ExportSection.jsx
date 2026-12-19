import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import exportImg from "../assets/export.webp";
import { Counter, ImageReveal, Magnetic, Marquee, Parallax, Reveal, SectionHeading } from "../motion";

const lanes = ["Porcelain tiles", "Sanitary ware", "Wall & ceiling panels", "Residential", "Commercial", "Industrial"];

const ExportSection = () => {
  return (
    <section className="section bg-bone relative overflow-hidden">
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image with floating figure */}
          <div className="lg:col-span-6 relative">
            <ImageReveal
              src={exportImg}
              alt="Container ship leaving port"
              parallax={50}
              direction="right"
              className="w-full h-[420px] lg:h-[640px]"
            />
            <Parallax offset={36} className="absolute -bottom-8 right-4 lg:-right-10 z-10">
              <div className="bg-ink text-white px-8 py-7 min-w-[210px] shadow-lift">
                <span className="display !text-white text-6xl lg:text-7xl leading-none block">
                  <Counter value="50+" />
                </span>
                <span className="eyebrow eyebrow-light mt-4 block">Export markets</span>
                <span className="text-[12.5px] text-white/55 mt-1 block">Across 5 continents</span>
                <span className="absolute left-0 top-0 h-full w-[3px] bg-primary" />
              </div>
            </Parallax>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 lg:pl-8 pt-8 lg:pt-0">
            <SectionHeading
              index="06"
              eyebrow="Global reach"
              title={
                <>
                  Crafted in Morbi, <br />
                  <em className="display-italic text-primary">shipped worldwide.</em>
                </>
              }
            />
            <Reveal delay={0.15} className="mt-8">
              <p className="lede mb-5">
                At Asios Global, we deliver high-quality building materials to every corner of the world. Our
                extensive product range — porcelain tiles, sanitary ware, wall &amp; ceiling panels — caters to
                diverse needs across global markets.
              </p>
              <p className="lede mb-10">
                A robust logistics network and global supply chain enable reliable export to international
                destinations. For residential, commercial, or industrial spaces — our materials combine style,
                durability, and cost-effectiveness.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="flex flex-wrap items-center gap-8">
              <Magnetic>
                <Link to="/export" className="btn-primary">
                  Explore export <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </Magnetic>
              <Link to="/catalogue" className="btn-link">
                Download e-catalogue <FiArrowUpRight className="arrow w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-24 md:mt-32 border-y border-ink/10 py-5" aria-hidden="true">
        <Marquee duration={30} reverse gap="2.5rem">
          {lanes.map((l) => (
            <span key={l} className="inline-flex items-center gap-10 mono text-[12px] tracking-[0.22em] uppercase text-sand-600">
              {l}
              <span className="w-1.5 h-1.5 bg-primary rotate-45 inline-block" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default ExportSection;
