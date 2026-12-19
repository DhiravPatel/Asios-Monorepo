/* eslint-disable react/prop-types */
/* Shared building blocks for the catalogue pages (categories → series → products). */
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import SkeletonLoader from "../SkeletonLoader";
import {
  EASE,
  EXPO,
  LineDraw,
  Magnetic,
  Reveal,
  SplitText,
  motion,
  useReducedMotion,
} from "../motion";

export const pad = (n) => String(n + 1).padStart(2, "0");

export const GRID_CLASS =
  "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 md:gap-x-8 md:gap-y-16";

/* ------------------------------------------------------------------ */
/* Page opener for the routes without a hero                           */
/* ------------------------------------------------------------------ */
export const CatalogueIntro = ({ index, eyebrow, title, count, countLabel, loading }) => (
  <header className="relative overflow-hidden bg-paper">
    <div className="absolute inset-0 tile-grid opacity-50 pointer-events-none" aria-hidden="true" />
    <div
      className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[130px] pointer-events-none"
      aria-hidden="true"
    />
    <div className="shell relative pt-12 md:pt-20 pb-10 md:pb-14">
      <Reveal y={14} amount={0} className="flex items-center gap-4 mb-6 md:mb-8">
        <span className="mono text-[11px] tracking-[0.2em] text-primary">[ {index} ]</span>
        <span className="h-px w-10 bg-ink/25" />
        <span className="eyebrow capitalize">{eyebrow}</span>
      </Reveal>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10">
        <SplitText
          key={title}
          as="h1"
          immediate
          delay={0.2}
          className="display display-lg capitalize max-w-4xl break-words"
        >
          {title}
        </SplitText>

        <Reveal delay={0.35} y={18} amount={0} className="flex items-end gap-3 shrink-0">
          {loading ? (
            <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500">Loading…</span>
          ) : (
            <>
              <span className="display text-5xl md:text-7xl leading-[0.85] text-primary">
                {String(count).padStart(2, "0")}
              </span>
              <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500 pb-1">
                {countLabel}
              </span>
            </>
          )}
        </Reveal>
      </div>

      <div className="mt-10 md:mt-14">
        <LineDraw className="bg-ink/20" delay={0.3} />
      </div>
    </div>
  </header>
);

/* ------------------------------------------------------------------ */
/* Card — shutter reveal, hover zoom, sliding name plate               */
/* ------------------------------------------------------------------ */
export const CatalogueCard = ({
  to,
  state,
  image,
  title,
  label,
  index,
  cta = "View",
  aspect = "aspect-[3/4]",
  contain = false,
  framed = false,
}) => {
  const reduce = useReducedMotion();
  const col = index % 4;

  return (
    <motion.article
      className="group min-w-0"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ hidden: {}, visible: { transition: { delayChildren: col * 0.08 } } }}
    >
      <Link to={to} state={state} data-cursor="View" className="block">
        <div className="ticks">
          <motion.div
            className={`relative overflow-hidden bg-bone ${aspect} ${framed ? "border border-ink/10" : ""}`}
            variants={
              reduce
                ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6 } } }
                : {
                    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                    visible: {
                      clipPath: "inset(0% 0% 0% 0%)",
                      transition: { duration: 1.15, ease: EXPO },
                    },
                  }
            }
          >
            <span className="block w-full h-full transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.06]">
              <motion.img
                src={image || "fallback-image.jpg"}
                alt={title}
                loading="lazy"
                decoding="async"
                className={`w-full h-full ${contain ? "object-contain p-4" : "object-cover"}`}
                variants={
                  reduce
                    ? {}
                    : {
                        hidden: { scale: 1.25 },
                        visible: { scale: 1, transition: { duration: 1.7, ease: EASE } },
                      }
                }
              />
            </span>
            <span className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-700 ease-editorial" />

            {/* index chip */}
            <span className="absolute top-3 left-3 md:top-4 md:left-4 mono text-[10px] tracking-[0.2em] text-white bg-ink/70 backdrop-blur-sm px-2 py-1">
              {pad(index)}
            </span>

            {/* sliding plate */}
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-ink text-white px-4 py-3 mono text-[10.5px] tracking-[0.2em] uppercase translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-700 ease-editorial">
              <span className="truncate">{cta}</span>
              <FiArrowUpRight className="w-4 h-4 shrink-0 text-ember" />
            </span>
          </motion.div>
        </div>

        {/* name plate */}
        <motion.div
          className="mt-4 md:mt-5"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.35, ease: EASE } },
          }}
        >
          <span className="flex items-center gap-2 mono text-[10px] tracking-[0.2em] uppercase text-sand-500 mb-2">
            <span
              className="w-1.5 h-1.5 bg-primary rotate-45 transition-transform duration-700 ease-editorial group-hover:rotate-[225deg]"
              aria-hidden="true"
            />
            {label}
          </span>
          <span className="flex items-start justify-between gap-3">
            <h3 className="display text-[19px] sm:text-2xl md:text-[26px] leading-[1.12] capitalize break-words min-w-0 transition-colors duration-500 group-hover:text-primary">
              {title}
            </h3>
            <FiArrowUpRight className="hidden sm:block w-5 h-5 mt-1 shrink-0 text-ink/40 transition-all duration-500 ease-editorial group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
          <span className="block mt-3 md:mt-4 h-px bg-ink/15 relative overflow-hidden">
            <span className="absolute inset-0 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-editorial" />
          </span>
        </motion.div>
      </Link>
    </motion.article>
  );
};

/* ------------------------------------------------------------------ */
/* Loading + empty states                                              */
/* ------------------------------------------------------------------ */
export const CardSkeletons = ({ count = 8, aspect = "aspect-[3/4]" }) =>
  Array.from({ length: count }).map((_, i) => (
    <div key={`skeleton-${i}`}>
      <div className={aspect}>
        <SkeletonLoader width="100%" height="100%" />
      </div>
      <div className="mt-4">
        <SkeletonLoader width="60%" height="14px" />
      </div>
    </div>
  ));

export const EmptyState = ({ children }) => (
  <Reveal className="col-span-full text-center py-20 border border-dashed border-ink/20 bg-bone/60">
    <span className="inline-block w-2 h-2 bg-primary rotate-45 mb-5" aria-hidden="true" />
    <p className="text-sand-600 text-[15px]">{children}</p>
  </Reveal>
);

/* ------------------------------------------------------------------ */
/* Closing band                                                        */
/* ------------------------------------------------------------------ */
export const CatalogueCTA = ({ index = "02" }) => (
  <section className="section surface-dark relative overflow-hidden grain">
    <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" aria-hidden="true" />
    <div
      className="absolute -bottom-40 -right-32 w-[480px] h-[480px] bg-primary/25 rounded-full blur-[150px] pointer-events-none"
      aria-hidden="true"
    />
    <div className="shell">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <div className="max-w-3xl">
          <Reveal y={14} className="flex items-center gap-4 mb-6">
            <span className="mono text-[11px] tracking-[0.2em] text-ember">[ {index} ]</span>
            <span className="h-px w-10 bg-white/30" />
            <span className="eyebrow">Enquiries</span>
          </Reveal>
          <SplitText as="h2" className="display display-lg text-white">
            Looking for a <br />
            <em className="display-italic text-ember">particular surface?</em>
          </SplitText>
          <Reveal delay={0.2} className="mt-6 max-w-xl">
            <p className="lede">
              Tell us what you have in mind and our team will help you find the right product from
              the catalogue.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.3}>
          <Magnetic>
            <Link to="/contact" className="btn-primary btn-primary--red">
              Contact us <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </div>
  </section>
);
