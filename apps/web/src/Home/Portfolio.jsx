import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { AppContext } from "../AppContext";
import SkeletonLoader from "../SkeletonLoader";
import { cldCard } from "../utils/cloudinary";
import { EASE, EXPO, Magnetic, Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

const pad = (n) => String(n + 1).padStart(2, "0");

const Portfolio = () => {
  const { categories, categoriesReady } = useContext(AppContext);
  const items = categories || [];
  const isLoading = !categoriesReady && items.length === 0;
  const [active, setActive] = useState(0);
  const current = items[active] || items[0];

  return (
    <section className="section surface-dark relative overflow-hidden grain">
      <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-20">
          <SectionHeading
            light
            index="02"
            eyebrow="The catalogue"
            title={
              <>
                Surfaces curated <br />
                <em className="display-italic text-ember">by category.</em>
              </>
            }
          />
          <Reveal delay={0.2}>
            <Magnetic>
              <Link to="/product" className="btn-primary btn-primary--outline-light">
                View all products <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonLoader key={i} width="100%" height="64px" />
              ))}
            </div>
            <div className="hidden md:block aspect-[4/5]">
              <SkeletonLoader width="100%" height="100%" />
            </div>
          </div>
        ) : items.length === 0 ? (
          <p className="text-white/60 text-[14px]">No collections available.</p>
        ) : (
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Index list */}
            <Stagger as="ul" className="lg:col-span-7 border-t border-white/15" stagger={0.07}>
              {items.map((item, i) => (
                <StaggerItem as="li" key={item._id}>
                  <Link
                    to={`/main-product/${item._id}`}
                    data-cursor="View"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex items-center gap-5 md:gap-8 py-6 md:py-8 border-b border-white/15 overflow-hidden"
                  >
                    {/* sweep fill */}
                    <span className="absolute inset-0 bg-white/[0.04] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-700 ease-editorial" />
                    <span
                      className={`relative mono text-[11px] tracking-[0.2em] transition-colors duration-500 ${
                        active === i ? "text-ember" : "text-white/40"
                      }`}
                    >
                      {pad(i)}
                    </span>

                    {/* thumbnail on small screens */}
                    <span className="relative lg:hidden w-16 h-16 shrink-0 overflow-hidden bg-white/10">
                      <img src={cldCard(item.image)} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </span>

                    <span
                      className={`relative display !text-white text-[30px] sm:text-[40px] md:text-[56px] xl:text-[64px] leading-[1] capitalize transition-all duration-700 ease-editorial lg:group-hover:translate-x-4 ${
                        active === i ? "lg:italic" : "lg:opacity-55 lg:group-hover:opacity-100"
                      }`}
                    >
                      {item.category}
                    </span>

                    <span className="relative ml-auto shrink-0 w-11 h-11 md:w-14 md:h-14 rounded-full border border-white/25 flex items-center justify-center transition-all duration-500 ease-editorial group-hover:bg-primary group-hover:border-primary group-hover:rotate-45">
                      <FiArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>

            {/* Sticky preview */}
            <div className="hidden lg:block lg:col-span-5">
              <Reveal className="sticky top-28">
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  <AnimatePresence initial={false}>
                    {current && (
                      <motion.div
                        key={current._id}
                        className="absolute inset-0"
                        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                        exit={{ opacity: 0.6, transition: { duration: 0.9 } }}
                        transition={{ duration: 0.95, ease: EXPO }}
                      >
                        <motion.img
                          src={cldCard(current.image)}
                          alt={current.category}
                          className="w-full h-full object-cover"
                          initial={{ scale: 1.25 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 1.6, ease: EASE }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute left-6 right-6 bottom-6 flex items-end justify-between pointer-events-none">
                    <span className="mono text-[10px] tracking-[0.2em] uppercase text-white/75">
                      Collection {pad(active)} / {pad(items.length - 1)}
                    </span>
                    <span className="display !text-white text-xl capitalize">{current?.category}</span>
                  </div>
                </div>
                <span className="absolute -top-3 -left-3 w-7 h-7 border-t border-l border-ember pointer-events-none" />
                <span className="absolute -bottom-3 -right-3 w-7 h-7 border-b border-r border-ember pointer-events-none" />
              </Reveal>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
