/* eslint-disable react/prop-types */
import { useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// Abstract dotted globe with route lines fanning out of Morbi. Purely
// decorative: positions are approximate and only the corridor numbers are
// labelled, so it stays legible when the graphic scales down on phones.

const SIZE = 560;
const C = SIZE / 2;
const R = 206;
const LAT0 = (16 * Math.PI) / 180;
const LON0 = 45;
const EXPO = [0.87, 0, 0.13, 1];

const project = (lat, lon) => {
  const p = (lat * Math.PI) / 180;
  const l = ((lon - LON0) * Math.PI) / 180;
  const z = Math.sin(LAT0) * Math.sin(p) + Math.cos(LAT0) * Math.cos(p) * Math.cos(l);
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(LAT0) * Math.sin(p) - Math.sin(LAT0) * Math.cos(p) * Math.cos(l);
  return { x: C + R * x, y: C - R * y, z };
};

const ORIGIN = project(22.8, 70.9);

// Same order as the corridor list on the page.
const TARGETS = [
  { lat: 24, lon: 46 }, // Middle East
  { lat: -3, lon: 30 }, // Africa
  { lat: 8, lon: 106 }, // Southeast Asia
  { lat: -8, lon: -35 }, // Americas
  { lat: 50, lon: 8 }, // Europe
];

const buildDots = () => {
  const dots = [];
  for (let lat = -84; lat <= 84; lat += 6) {
    const count = Math.max(6, Math.round(64 * Math.cos((lat * Math.PI) / 180)));
    for (let i = 0; i < count; i += 1) {
      const lon = (i / count) * 360 - 180 + (lat % 12 === 0 ? 0 : 180 / count);
      const p = project(lat, lon);
      if (p.z > 0.02) dots.push(p);
    }
  }
  return dots;
};

const buildRoute = (t) => {
  const p = project(t.lat, t.lon);
  const mx = (ORIGIN.x + p.x) / 2;
  const my = (ORIGIN.y + p.y) / 2;
  const dist = Math.hypot(p.x - ORIGIN.x, p.y - ORIGIN.y);
  let ox = mx - C;
  let oy = my - C;
  const len = Math.hypot(ox, oy) || 1;
  ox /= len;
  oy /= len;
  const lift = 14 + dist * 0.34;
  const cx = mx + ox * lift;
  const cy = my + oy * lift;
  // Number badge sits just outside the destination, away from the centre.
  let bx = p.x - C;
  let by = p.y - C;
  const bl = Math.hypot(bx, by) || 1;
  bx = p.x + (bx / bl) * 26;
  by = p.y + (by / bl) * 26;
  return { p, d: `M${ORIGIN.x.toFixed(1)} ${ORIGIN.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`, bx, by };
};

const RouteGlobe = ({ active = 0, onSelect, className = "" }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const dots = useMemo(buildDots, []);
  const routes = useMemo(() => TARGETS.map(buildRoute), []);

  return (
    <div ref={ref} className={`relative aspect-square ${className}`}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-full overflow-visible" role="img" aria-label="Route lines from Morbi to five export corridors">
        <defs>
          <radialGradient id="rg-glow" cx="62%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#a42832" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#a42832" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#a42832" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* orbit rings */}
        <g style={{ transformOrigin: "50% 50%" }} className={reduce ? "" : "animate-spin-slow"}>
          <circle cx={C} cy={C} r={R + 54} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="2 10" />
          <rect x={C - 4} y={C - R - 58} width="8" height="8" fill="#d8515c" transform={`rotate(45 ${C} ${C - R - 54})`} />
        </g>
        <circle cx={C} cy={C} r={R + 22} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* sphere */}
        <motion.g
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "50% 50%" }}
        >
          <circle cx={C} cy={C} r={R} fill="url(#rg-glow)" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          {dots.map((d, i) => (
            <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={(0.7 + d.z * 0.75).toFixed(2)} fill="#fff" opacity={(0.16 + d.z * 0.46).toFixed(2)} />
          ))}
        </motion.g>

        {/* routes */}
        {routes.map((r, i) => {
          const on = i === active;
          return (
            <g key={i} onMouseEnter={() => onSelect?.(i)} onClick={() => onSelect?.(i)} className="cursor-pointer">
              <motion.path
                d={r.d}
                fill="none"
                strokeLinecap="round"
                stroke={on ? "#d8515c" : "rgba(255,255,255,0.42)"}
                strokeWidth={on ? 2 : 1.1}
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={inView ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.6, delay: 0.5 + i * 0.16, ease: EXPO }}
                style={{ transition: "stroke 0.5s, stroke-width 0.5s" }}
              />
              {/* wide invisible hit area */}
              <path d={r.d} fill="none" stroke="transparent" strokeWidth="18" />
              {!reduce && inView && (
                <circle r={on ? 3.4 : 2.2} fill={on ? "#fff" : "#d8515c"}>
                  <animateMotion dur={`${3.2 + i * 0.5}s`} begin={`${1.6 + i * 0.3}s`} repeatCount="indefinite" path={r.d} />
                </circle>
              )}
              <motion.g
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : undefined}
                transition={{ duration: 0.6, delay: 1.5 + i * 0.16 }}
              >
                <circle cx={r.p.x} cy={r.p.y} r={on ? 5 : 3.2} fill={on ? "#d8515c" : "#fff"} style={{ transition: "all 0.5s" }} />
                {on && (
                  <circle cx={r.p.x} cy={r.p.y} r="5" fill="none" stroke="#d8515c" strokeWidth="1">
                    {!reduce && <animate attributeName="r" from="5" to="20" dur="1.8s" repeatCount="indefinite" />}
                    {!reduce && <animate attributeName="opacity" from="0.9" to="0" dur="1.8s" repeatCount="indefinite" />}
                  </circle>
                )}
                <circle cx={r.bx} cy={r.by} r="15" fill={on ? "#d8515c" : "#14110f"} stroke={on ? "#d8515c" : "rgba(255,255,255,0.3)"} strokeWidth="1" style={{ transition: "all 0.5s" }} />
                <text
                  x={r.bx}
                  y={r.by + 4.5}
                  textAnchor="middle"
                  fontFamily="'DM Mono', ui-monospace, monospace"
                  fontSize="13"
                  fill="#fff"
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
              </motion.g>
            </g>
          );
        })}

        {/* origin */}
        <g>
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r="6" fill="none" stroke="#fff" strokeWidth="1">
            {!reduce && <animate attributeName="r" from="6" to="26" dur="2.4s" repeatCount="indefinite" />}
            {!reduce && <animate attributeName="opacity" from="0.8" to="0" dur="2.4s" repeatCount="indefinite" />}
          </circle>
          <rect x={ORIGIN.x - 5} y={ORIGIN.y - 5} width="10" height="10" fill="#fff" transform={`rotate(45 ${ORIGIN.x} ${ORIGIN.y})`} />
          <text
            x={ORIGIN.x + 14}
            y={ORIGIN.y - 14}
            fontFamily="'DM Mono', ui-monospace, monospace"
            fontSize="13"
            letterSpacing="2.5"
            fill="#fff"
          >
            MORBI
          </text>
        </g>
      </svg>
    </div>
  );
};

export default RouteGlobe;
