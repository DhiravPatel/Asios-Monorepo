/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { EASE } from "./motion";

const Breadcrumb = ({ items = [], className = "" }) => {
  return (
    <nav aria-label="Breadcrumb" className={`relative bg-bone border-b border-ink/10 ${className}`}>
      <div className="shell py-3.5">
        <ol className="flex items-center flex-wrap gap-x-3 gap-y-1 mono text-[10.5px] tracking-[0.18em] uppercase">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <motion.li
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.07, ease: EASE }}
              >
                {item.to && !isLast ? (
                  <Link to={item.to} className="text-sand-500 hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={`flex items-center gap-2 ${isLast ? "text-ink" : "text-sand-500"}`}>
                    {isLast && <span className="w-1.5 h-1.5 bg-primary rotate-45" aria-hidden="true" />}
                    {item.label}
                  </span>
                )}
                {!isLast && (
                  <span className="text-sand-300" aria-hidden="true">
                    /
                  </span>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;
