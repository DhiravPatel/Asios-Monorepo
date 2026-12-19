/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASE, EXPO, SplitText } from "./motion";

// Full-bleed dark hero used at the top of inner pages. The fixed header reads
// `data-hero-dark` and floats over it in white.
const PageHero = ({ image, eyebrow, title, italicTitle, description, height = "tall", children }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Desktop renders at zoom 0.8 (index.css), so lg heights are divided by 0.8.
  const heightClass =
    height === "short"
      ? "min-h-[440px] h-[58vh] lg:h-[72.5vh]"
      : height === "tall"
      ? "min-h-[560px] h-[82vh] lg:h-[102.5vh]"
      : "min-h-[500px] h-[70vh] lg:h-[87.5vh]";

  return (
    <section ref={ref} data-hero-dark className={`relative w-full bg-ink overflow-hidden ${heightClass}`}>
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : y }}>
        <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          initial={reduce ? false : { scale: 1.25, clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ scale: 1.04, clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ scale: { duration: 2.6, ease: EASE }, clipPath: { duration: 1.3, ease: EXPO } }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
      <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />

      <motion.div
        className="relative h-full shell flex flex-col justify-end pb-14 md:pb-20"
        style={{ opacity: reduce ? 1 : fade }}
      >
        {eyebrow && (
          <motion.div
            className="flex items-center gap-4 mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          >
            <span className="block h-px w-12 bg-ember" />
            <span className="eyebrow eyebrow-light">{eyebrow}</span>
          </motion.div>
        )}

        <SplitText
          as="h1"
          immediate
          delay={0.55}
          className="display !text-white text-[44px] sm:text-5xl md:text-6xl lg:text-[78px] leading-[1.02] max-w-5xl"
        >
          {title} {italicTitle && <em className="display-italic text-ember ml-[0.05em]">{italicTitle}</em>}
        </SplitText>

        {(description || children) && (
          <motion.div
            className="mt-8 md:mt-10 pt-7 border-t border-white/20 grid md:grid-cols-12 gap-6 items-end"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease: EASE }}
          >
            {description && (
              <p className="md:col-span-7 lg:col-span-6 text-[15px] md:text-[16px] text-white/75 leading-[1.85]">
                {description}
              </p>
            )}
            <div className="md:col-span-5 lg:col-span-6 flex md:justify-end items-center gap-4">
              {children || (
                <span className="hidden md:inline-flex items-center gap-3 mono text-[10px] tracking-[0.22em] uppercase text-white/60">
                  Scroll
                  <span className="relative block w-px h-10 bg-white/20 overflow-hidden">
                    <span className="absolute inset-0 bg-white animate-scroll-cue" />
                  </span>
                </span>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default PageHero;
