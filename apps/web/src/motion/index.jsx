/* eslint-disable react/prop-types */
// Shared motion primitives for the Asios site.
// Everything here honours `prefers-reduced-motion` and animates once on scroll-in.
import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];
export const EXPO = [0.87, 0, 0.13, 1];

/* ------------------------------------------------------------------ */
/* Reveal — fade + rise when scrolled into view                        */
/* ------------------------------------------------------------------ */
export const Reveal = ({
  as = "div",
  children,
  delay = 0,
  y = 36,
  x = 0,
  duration = 0.95,
  amount = 0.2,
  className,
  ...rest
}) => {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
};

/* ------------------------------------------------------------------ */
/* Stagger — parent/child pair for lists and grids                     */
/* ------------------------------------------------------------------ */
export const Stagger = ({
  as = "div",
  children,
  className,
  stagger = 0.09,
  delay = 0,
  amount = 0.15,
  ...rest
}) => {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </M>
  );
};

export const StaggerItem = ({ as = "div", children, className, y = 34, ...rest }) => {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </M>
  );
};

/* ------------------------------------------------------------------ */
/* SplitText — words rise out of a mask, one after another             */
/*   <SplitText as="h2" className="display display-lg">                */
/*     Crafted in Morbi, <br /> <em className="...">shipped.</em>      */
/*   </SplitText>                                                      */
/* Strings are split into words; elements wrapping a string are split  */
/* too and keep their own className. `immediate` plays on mount.       */
/* ------------------------------------------------------------------ */
const wordVariants = {
  hidden: { y: "115%", rotate: 4 },
  visible: { y: "0%", rotate: 0, transition: { duration: 1.05, ease: EASE } },
};

const Word = ({ children, className }) => (
  <span
    className="inline-block overflow-hidden align-bottom"
    style={{ paddingBottom: "0.14em", marginBottom: "-0.14em", paddingRight: "0.06em", marginRight: "-0.06em" }}
  >
    <motion.span className={`inline-block origin-bottom-left ${className || ""}`} variants={wordVariants}>
      {children}
    </motion.span>
  </span>
);

const splitNode = (node, keyPrefix, className) => {
  if (typeof node === "string" || typeof node === "number") {
    const tokens = String(node).split(/(\s+)/);
    return tokens.map((t, i) =>
      /^\s+$/.test(t) || t === "" ? (
        t === "" ? null : " "
      ) : (
        <Word key={`${keyPrefix}-${i}`} className={className}>
          {t}
        </Word>
      )
    );
  }
  if (React.isValidElement(node)) {
    if (node.type === "br") return React.cloneElement(node, { key: keyPrefix });
    const inner = React.Children.toArray(node.props.children);
    return inner.map((child, i) =>
      splitNode(child, `${keyPrefix}-${i}`, `${className || ""} ${node.props.className || ""}`)
    );
  }
  return null;
};

export const SplitText = ({
  as = "div",
  children,
  className,
  delay = 0,
  stagger = 0.07,
  amount = 0.4,
  immediate = false,
  ...rest
}) => {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }
  const trigger = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, amount } };
  return (
    <M
      className={className}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {React.Children.toArray(children).map((c, i) => splitNode(c, `s${i}`))}
    </M>
  );
};

/* ------------------------------------------------------------------ */
/* ImageReveal — a shutter wipes away while the photo settles          */
/* ------------------------------------------------------------------ */
const CLIP_FROM = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};

export const ImageReveal = ({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  direction = "up",
  parallax = 0,
  delay = 0,
  loading = "lazy",
  children,
  ...rest
}) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  // Observe the unclipped outer box: a fully clipped element never reports as
  // intersecting, so the shutter itself can't be the scroll trigger.
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-parallax, parallax]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} {...rest}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={reduce ? { opacity: 0 } : { clipPath: CLIP_FROM[direction] || CLIP_FROM.up }}
        animate={
          inView
            ? reduce
              ? { opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0%)" }
            : undefined
        }
        transition={{ duration: 1.35, delay, ease: EXPO }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`absolute left-0 w-full object-cover ${imgClassName}`}
          style={{
            y: reduce ? 0 : y,
            top: -Math.abs(parallax),
            height: `calc(100% + ${Math.abs(parallax) * 2}px)`,
          }}
          initial={reduce ? false : { scale: 1.28 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ duration: 1.9, delay, ease: EASE }}
        />
        {children}
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Parallax — drifts children against the scroll                       */
/* ------------------------------------------------------------------ */
export const Parallax = ({ children, offset = 60, className, ...rest }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(raw, { stiffness: 90, damping: 24, mass: 0.4 });
  return (
    <motion.div ref={ref} className={className} style={{ y: reduce ? 0 : y }} {...rest}>
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Magnetic — element leans toward the pointer                         */
/* ------------------------------------------------------------------ */
export const Magnetic = ({ children, strength = 0.35, className = "inline-block", ...rest }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Counter — counts up to a figure like "1,200+" when visible          */
/* ------------------------------------------------------------------ */
export const Counter = ({ value, duration = 2, className }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const str = String(value);
  const match = str.match(/^(\D*)([\d.,]+)(.*)$/);
  const target = match ? parseFloat(match[2].replace(/,/g, "")) : 0;
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!match || !inView) return undefined;
    if (reduce) {
      setN(target);
      return undefined;
    }
    const controls = animate(0, target, { duration, ease: EASE, onUpdate: (v) => setN(v) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration, reduce]);

  if (!match) return <span className={className}>{str}</span>;
  const shown = n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {match[1]}
      {shown}
      {match[3]}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Marquee — endless horizontal band; children are duplicated          */
/* ------------------------------------------------------------------ */
export const Marquee = ({ children, duration = 38, reverse = false, fade = false, className = "", gap }) => (
  <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${fade ? "marquee--fade" : ""} ${className}`}>
    <div
      className="marquee__track"
      style={{ "--marquee-duration": `${duration}s`, ...(gap ? { gap, paddingRight: gap } : {}) }}
    >
      {children}
      {React.Children.map(children, (c) =>
        React.isValidElement(c) ? React.cloneElement(c, { "aria-hidden": true }) : c
      )}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* ScrollWords — a statement that "inks in" word by word as you scroll */
/* ------------------------------------------------------------------ */
const ScrollWord = ({ children, progress, range, accent }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? "display-italic text-primary" : undefined}>
      {children}{" "}
    </motion.span>
  );
};

// Wrap a word in *asterisks* to render it as a red italic accent.
export const ScrollWords = ({ text, as = "p", className }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(/\s+/);
  const Tag = as;
  if (reduce) {
    return (
      <Tag className={className}>
        {words.map((w, i) =>
          /^\*.*\*[.,]?$/.test(w) ? (
            <span key={i} className="display-italic text-primary">{w.replace(/\*/g, "")} </span>
          ) : (
            `${w} `
          )
        )}
      </Tag>
    );
  }
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => {
        const accent = /^\*.*\*[.,]?$/.test(w);
        const start = i / words.length;
        return (
          <ScrollWord
            key={i}
            progress={scrollYProgress}
            range={[start, Math.min(1, start + 1.6 / words.length)]}
            accent={accent}
          >
            {accent ? w.replace(/\*/g, "") : w}
          </ScrollWord>
        );
      })}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */
/* Spotlight — card with a soft red glow that follows the pointer      */
/* ------------------------------------------------------------------ */
export const Spotlight = ({ as = "div", children, className = "", ...rest }) => {
  const Tag = as;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <Tag className={`spot ${className}`} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */
/* LineDraw — hairline that draws itself across                        */
/* ------------------------------------------------------------------ */
export const LineDraw = ({ className = "bg-sand-300", delay = 0, vertical = false }) => (
  <motion.span
    aria-hidden="true"
    className={`block ${vertical ? "w-px h-full origin-top" : "h-px w-full origin-left"} ${className}`}
    initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
    whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 1.4, delay, ease: EXPO }}
  />
);

/* ------------------------------------------------------------------ */
/* SectionHeading — the standard section opener                        */
/*   [ 02 ] ——— The Catalogue                                          */
/*   Big split-text headline with an italic red accent                 */
/* ------------------------------------------------------------------ */
export const SectionHeading = ({
  index,
  eyebrow,
  title,
  light = false,
  align = "left",
  as = "h2",
  size = "display-lg",
  className = "",
  children,
}) => (
  <div className={`${align === "center" ? "text-center mx-auto" : ""} ${className}`}>
    {(eyebrow || index) && (
      <Reveal
        y={14}
        className={`flex items-center gap-4 mb-7 ${align === "center" ? "justify-center" : ""}`}
      >
        {index && (
          <span className={`mono text-[11px] tracking-[0.2em] ${light ? "text-ember" : "text-primary"}`}>
            [ {index} ]
          </span>
        )}
        <motion.span
          aria-hidden="true"
          className={`block h-px w-12 origin-left ${light ? "bg-white/40" : "bg-ink/30"}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: EXPO }}
        />
        {eyebrow && <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</span>}
      </Reveal>
    )}
    <SplitText as={as} className={`display ${size} ${light ? "!text-white" : ""}`}>
      {title}
    </SplitText>
    {children && (
      <Reveal delay={0.25} className={`mt-7 max-w-xl lede ${light ? "lede-light" : ""} ${align === "center" ? "mx-auto" : ""}`}>
        {children}
      </Reveal>
    )}
  </div>
);

export { motion, useReducedMotion, useScroll, useTransform, useSpring, useInView };
