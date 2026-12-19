import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { EASE, Magnetic, SplitText } from "./motion";

const NotFound = () => {
  return (
    <main data-hero-dark className="relative min-h-screen lg:min-h-[125vh] bg-ink text-white overflow-hidden tile-grid-light flex items-center">
      <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-primary/25 blur-[140px]" />
      <div className="relative shell py-40">
        <motion.span
          className="eyebrow eyebrow-light mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Error 404 · Tile not found
        </motion.span>
        <div className="flex items-end gap-4 md:gap-8 overflow-hidden">
          {"404".split("").map((d, i) => (
            <motion.span
              key={i}
              className={`display leading-[0.8] text-[36vw] md:text-[24vw] ${i === 1 ? "text-outline-light" : "!text-white"}`}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
            >
              {d}
            </motion.span>
          ))}
        </div>
        <SplitText as="h1" immediate delay={0.7} className="display !text-white display-md mt-10 max-w-2xl">
          This page slipped out of <em className="display-italic text-ember">the layout.</em>
        </SplitText>
        <motion.div
          className="mt-10 flex flex-wrap items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
        >
          <Magnetic>
            <Link to="/" className="btn-primary btn-primary--red">
              Back to home <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </Magnetic>
          <Link to="/product" className="btn-link btn-link--light">
            Browse products <FiArrowUpRight className="arrow w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
};

export default NotFound;
