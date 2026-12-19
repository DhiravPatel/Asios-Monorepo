import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGlobe, FiLayers, FiMapPin } from "react-icons/fi";
import { EASE, Reveal, SectionHeading } from "../motion";
import imgProfile from "../assets/Tiles1.webp";
import imgInfra from "../assets/qc.webp";
import imgExport from "../assets/export.webp";

const pillars = [
  {
    index: "01",
    head: "Company Profile",
    para: "Headquartered in Morbi (the Ceramic Capital of India), Asios Global was built to create a category of materials suited to thoughtful interior and exterior construction.",
    Icon: FiMapPin,
    image: imgProfile,
    to: "/about",
  },
  {
    index: "02",
    head: "Infrastructure",
    para: "Our strength lies in a sound, modern infrastructure — manufacturing facilities equipped with the latest machinery and advent-grade technologies.",
    Icon: FiLayers,
    image: imgInfra,
    to: "/quality-assurance",
  },
  {
    index: "03",
    head: "Export Coverage",
    para: "High performance and refined aesthetics have made our products widely acknowledged by industry experts across the international panorama.",
    Icon: FiGlobe,
    image: imgExport,
    to: "/export",
  },
];

// Three pillars as an expanding accordion of panels: the hovered panel opens
// wide and reveals its photograph, the others fold to a spine.
const OurProfile = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section bg-bone relative overflow-hidden">
      <div className="shell">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
          <SectionHeading
            className="lg:col-span-8"
            index="03"
            eyebrow="Our profile"
            title={
              <>
                Founded on craft. <br />
                <em className="display-italic text-primary">Driven by reach.</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 lede">
            Three pillars define how Asios operates — from the foundry floor in Morbi to ports across fifty markets.
          </Reveal>
        </div>

        <Reveal className="flex flex-col lg:flex-row gap-3 lg:h-[560px]">
          {pillars.map((p, i) => {
            const open = active === i;
            return (
              <motion.article
                key={p.index}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative overflow-hidden bg-ink text-white cursor-pointer min-h-[300px] lg:min-h-0"
                animate={{ flexGrow: open ? 5 : 1 }}
                initial={false}
                transition={{ duration: 0.9, ease: EASE }}
                style={{ flexBasis: 0 }}
              >
                <motion.img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                  animate={{ scale: open ? 1 : 1.2, opacity: open ? 0.55 : 0.22 }}
                  transition={{ duration: 1.2, ease: EASE }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

                <div className="relative h-full flex flex-col justify-between p-7 md:p-9">
                  <div className="flex items-start justify-between">
                    <span className="mono text-[11px] tracking-[0.2em] text-ember">[ {p.index} ]</span>
                    <p.Icon className="w-6 h-6 text-white/70" />
                  </div>

                  <div>
                    <h3
                      className={`display !text-white leading-[1.05] transition-[font-size] duration-700 ease-editorial ${
                        open
                          ? "text-[30px] md:text-[40px]"
                          : "text-[30px] lg:text-[26px] lg:[writing-mode:vertical-rl] lg:rotate-180 lg:whitespace-nowrap"
                      }`}
                    >
                      {p.head}
                    </h3>
                    <motion.div
                      initial={false}
                      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: open ? 0.15 : 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-[14.5px] text-white/75 leading-[1.8] max-w-lg">{p.para}</p>
                      <Link to={p.to} className="btn-link btn-link--light mt-6">
                        Learn more <FiArrowUpRight className="arrow w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                <span
                  className={`absolute left-0 bottom-0 h-[3px] bg-primary transition-all duration-700 ease-editorial ${
                    open ? "w-full" : "w-0"
                  }`}
                />
              </motion.article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default OurProfile;
