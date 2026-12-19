import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiArrowDown } from "react-icons/fi";
import { EASE, EXPO, Magnetic } from "../motion";
import { INTRO_DELAY } from "../motion/chrome";

import b1 from "../assets/Tiles1.webp";
import b2 from "../assets/sanitry.webp";
import b3 from "../assets/Tiles2.webp";
import b4 from "../assets/pvc1.webp";
import b5 from "../assets/celing-panel.webp";

const slides = [
  {
    src: b3,
    title: ["Porcelain", "Tiles"],
    description:
      "Engineered for strength and water resistance, our porcelain finishes endure where elegance and durability must meet.",
  },
  {
    src: b2,
    title: ["Sanitary", "ware"],
    description:
      "Bathroom essentials shaped with quiet precision — fixtures that pair function with the warmth of considered design.",
  },
  {
    src: b1,
    title: ["Vitrified", "Tiles"],
    description:
      "Stain-resistant, low-maintenance, and quietly luminous. Built for spaces that move from morning light to evening calm.",
  },
  {
    src: b4,
    title: ["Polymer", "Wall Panels"],
    description:
      "Lightweight, moisture-resistant, and refined. Wall surfaces that transform interiors with minimal installation footprint.",
  },
  {
    src: b5,
    title: ["Ceiling", "Panels"],
    description:
      "Architectural ceilings finished to last. Acoustic comfort and durability dressed in textures that read as still and intentional.",
  },
];

const DURATION = 6500;
const pad = (n) => String(n + 1).padStart(2, "0");

const Banner = () => {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const first = useRef(true);
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = useCallback(
    (next) => {
      setIndex((cur) => {
        const target = typeof next === "function" ? next(cur) : next;
        if (target === cur) return cur;
        setPrev(cur);
        first.current = false;
        return target;
      });
    },
    []
  );

  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = setTimeout(() => go((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  // preload the rest so wipes never reveal an empty frame
  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, []);

  const slide = slides[index];
  const baseDelay = first.current ? INTRO_DELAY : 0.35;

  return (
    <section
      ref={ref}
      data-hero-dark
      className="relative w-full h-[100svh] lg:h-[125svh] min-h-[640px] bg-ink overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Media */}
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : mediaY }}>
        {prev !== null && (
          <img src={slides[prev].src} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-105" />
        )}
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={first.current || reduce ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: "inset(0% 0% 0% 100%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.45, ease: EXPO }}
        >
          <motion.img
            src={slide.src}
            alt={slide.title.join(" ")}
            className="absolute inset-0 w-full h-full object-cover"
            initial={reduce ? false : { scale: 1.28 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 7.5, ease: [0.16, 1, 0.3, 1] }}
            fetchpriority={index === 0 ? "high" : undefined}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
      </motion.div>

      <div className="absolute inset-0 tile-grid-light opacity-40 pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative h-full shell flex flex-col justify-end pb-28 md:pb-32"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={index} className="max-w-[1100px]" exit={{ opacity: 0, y: -24, transition: { duration: 0.35, ease: EASE } }}>
            <motion.div
              className="flex items-center gap-4 mb-6 md:mb-8"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: baseDelay, ease: EASE }}
            >
              <span className="mono text-[11px] tracking-[0.2em] text-ember">[ {pad(index)} / {pad(slides.length - 1)} ]</span>
              <span className="block h-px w-12 bg-white/40" />
              <span className="eyebrow eyebrow-light">Asios collection</span>
            </motion.div>

            <h1 className="display !text-white display-xl" aria-label={slide.title.join(" ")}>
              {slide.title.map((line, li) => (
                <span key={li} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <motion.span
                    className={`block ${li === 1 ? "display-italic text-white/95 pl-[0.6em] md:pl-[1.1em]" : ""}`}
                    initial={reduce ? { opacity: 0 } : { y: "112%" }}
                    animate={reduce ? { opacity: 1 } : { y: "0%" }}
                    transition={{ duration: 1.2, delay: baseDelay + 0.08 + li * 0.12, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-center gap-7 md:gap-12"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: baseDelay + 0.45, ease: EASE }}
            >
              <p className="text-[15px] md:text-[16.5px] text-white/80 leading-[1.8] max-w-md">{slide.description}</p>
              <div className="flex items-center gap-6">
                <Magnetic>
                  <Link to="/product" className="btn-primary btn-primary--red">
                    Explore collection <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </Magnetic>
                <Link to="/catalogue" className="btn-link btn-link--light hidden sm:inline-flex">
                  E-Catalogue <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Slide index — bottom rail */}
      <motion.div
        className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/20 backdrop-blur-sm"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: INTRO_DELAY + 0.5, ease: EASE }}
      >
        <div className="shell flex items-stretch">
          <div className="flex-1 grid grid-cols-5">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.title.join(" ")}`}
                aria-current={i === index}
                className={`group relative text-left py-4 md:py-5 pr-3 transition-colors duration-500 ${
                  i === index ? "text-white" : "text-white/45 hover:text-white/80"
                }`}
              >
                <span className="absolute top-0 left-0 right-3 h-px bg-white/0">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 bg-ember origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || reduce ? 1 : 1 }}
                      transition={{ duration: paused || reduce ? 0.4 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span className="mono text-[10px] tracking-[0.2em] block mb-1">{pad(i)}</span>
                <span className="hidden md:block text-[12px] font-semibold tracking-[0.12em] uppercase truncate">
                  {s.title.join(" ").replace("Sanitary ware", "Sanitaryware")}
                </span>
              </button>
            ))}
          </div>
          <a
            href="#story"
            className="hidden lg:flex items-center gap-3 pl-8 border-l border-white/15 mono text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
          >
            Scroll
            <span className="relative flex items-center justify-center w-9 h-9 rounded-full border border-white/30">
              <FiArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Banner;
