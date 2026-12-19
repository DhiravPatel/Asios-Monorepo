/* eslint-disable react/prop-types */
// Site-wide motion chrome: intro loader, route curtain, scroll progress, cursor.
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { EASE, EXPO } from "./index";
import logo from "../assets/asios_logo.svg";

// True when the intro loader will play on this page load. Hero animations use
// INTRO_DELAY so they start as the loader lifts rather than behind it.
const introPending = (() => {
  try {
    return typeof window !== "undefined" && !sessionStorage.getItem("asios_intro_seen");
  } catch {
    return false;
  }
})();
export const INTRO_DELAY = introPending ? 1.45 : 0.25;

/* ---------------------- Scroll progress hairline ---------------------- */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[70] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

/* ----------------------------- Intro loader ----------------------------- */
// A quiet light screen: the logo wipes in, a hairline fills, then the whole
// panel opens from the centre to reveal the page. Plays once per session.
export const Preloader = () => {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem("asios_intro_seen");
    } catch {
      return false;
    }
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) return undefined;
    if (reduce) {
      setShow(false);
      return undefined;
    }
    try {
      sessionStorage.setItem("asios_intro_seen", "1");
    } catch {
      /* private mode */
    }
    document.documentElement.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: 1.15,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(() => setShow(false), 120),
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, [show, reduce]);

  useEffect(() => {
    if (!show) document.documentElement.style.overflow = "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] bg-white flex items-center justify-center"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(50% 0% 50% 0%)" }}
          transition={{ duration: 0.75, ease: EXPO }}
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <motion.img
              src={logo}
              alt="Asios Global"
              className="h-14 md:h-16 w-auto"
              initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.4 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              transition={{ duration: 0.9, ease: EXPO }}
            />
            <div className="mt-8 h-px w-44 md:w-56 bg-ink/10 overflow-hidden">
              <div className="h-full bg-primary origin-left" style={{ transform: `scaleX(${count / 100})` }} />
            </div>
            <span className="mt-4 mono text-[10px] tracking-[0.28em] text-ink/45 tabular-nums">
              {String(count).padStart(3, "0")}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ------------------------------ Route change ------------------------------ */
// A light veil that clears quickly, with a hairline sweeping across the top.
// The new page is already mounted underneath.
export const RouteCurtain = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [key, setKey] = useState(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setKey(pathname + ":" + Date.now());
  }, [pathname]);

  if (reduce || !key) return null;
  return (
    <div key={key} className="fixed inset-0 z-[90] pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
      />
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-primary origin-left"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.5, ease: EXPO }, opacity: { duration: 0.25, delay: 0.5 } }}
      />
    </div>
  );
};

/* ------------------------------- Custom cursor ------------------------------- */
// A small red dot plus a trailing ring. The native cursor stays visible, so
// nothing depends on this. Add data-cursor="View" to show a label on hover.
export const Cursor = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState("");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (reduce || typeof window === "undefined") return undefined;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      setMode(
        t?.closest("[data-cursor], a, button, [role='button'], input, textarea, select, label") ? "is-link" : ""
      );
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden="true"
        className={`cursor-ring ${mode}`}
        style={{ x: rx, y: ry, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        aria-hidden="true"
        className="cursor-dot"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      />
    </>
  );
};
