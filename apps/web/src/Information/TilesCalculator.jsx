/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { FiArrowUpRight, FiRotateCcw } from "react-icons/fi";
import { Link } from "react-router-dom";
import heroImg from "../assets/Tiles2.webp";
import PageHero from "../PageHero";
import {
  EASE,
  LineDraw,
  Reveal,
  SectionHeading,
  Stagger,
  StaggerItem,
  motion,
  useReducedMotion,
} from "../motion";

const tileSizes = [
  "300x600",
  "600x600",
  "600x1200",
  "800x800",
  "800x1600",
  "1200x1200",
  "1200x1800",
];

const tileData = {
  "300x600": { pcsPerBox: 8, sqm: 1.44, sqFt: 15.49 },
  "600x600": { pcsPerBox: 4, sqm: 1.44, sqFt: 15.49 },
  "600x1200": { pcsPerBox: 2, sqm: 1.44, sqFt: 15.49 },
  "800x800": { pcsPerBox: 3, sqm: 1.92, sqFt: 20.66 },
  "800x1600": { pcsPerBox: 2, sqm: 2.56, sqFt: 27.55 },
  "1200x1200": { pcsPerBox: 2, sqm: 2.88, sqFt: 30.99 },
  "1200x1800": { pcsPerBox: 2, sqm: 4.32, sqFt: 46.48 },
};

const pretty = (s) => s.replace("x", " × ");

// How the estimate is worked out — mirrors calculate() below.
const method = [
  { n: "01", title: "Measure the surface", body: "Length × width gives the total area in square feet." },
  { n: "02", title: "Divide by box coverage", body: "Area ÷ the square feet one box covers, rounded up to a full box." },
  { n: "03", title: "Count the tiles", body: "Boxes × pieces per box gives the number of tiles you receive." },
];

/* Number that rolls from its previous value to the new one. */
const Figure = ({ value, className }) => {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const shown = useRef(0);

  useEffect(() => {
    if (reduce) {
      shown.current = value;
      setN(value);
      return undefined;
    }
    const controls = animate(shown.current, value, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (v) => {
        shown.current = v;
        setN(Math.round(v));
      },
      onComplete: () => {
        shown.current = value;
        setN(value);
      },
    });
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {n}
    </span>
  );
};

/* Proportional floor plan that redraws as the measurements change. */
const PlanPreview = ({ length, width, size }) => {
  const l = parseFloat(length);
  const w = parseFloat(width);
  const valid = l > 0 && w > 0;
  const BOX_W = 260;
  const BOX_H = 150;
  const scale = valid ? Math.min(BOX_W / l, BOX_H / w) : 0;
  const rw = valid ? Math.max(l * scale, 6) : 150;
  const rh = valid ? Math.max(w * scale, 6) : 96;

  let tile = null;
  if (valid && size) {
    const [a, b] = size.split("x").map((v) => (parseFloat(v) / 304.8) * scale);
    if (a >= 4 && b >= 4) tile = { a, b };
  }

  return (
    <div className="relative border border-sand-200 bg-paper px-5 pt-5 pb-4">
      <div className="flex items-center justify-between mb-4">
        <span className="mono text-[10px] tracking-[0.2em] uppercase text-sand-500">Layout preview</span>
        <span className="mono text-[10px] tracking-[0.2em] uppercase text-sand-500">
          {valid ? `${l} × ${w} ft` : "— × — ft"}
        </span>
      </div>
      <div className="flex items-center justify-center h-[170px]">
        <motion.div
          className={`relative border ${valid ? "border-primary bg-white" : "border-dashed border-sand-300"}`}
          animate={{ width: rw, height: rh }}
          transition={{ duration: 0.8, ease: EASE }}
          style={
            tile
              ? {
                  backgroundImage:
                    "linear-gradient(to right, rgba(164,40,50,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(164,40,50,0.28) 1px, transparent 1px)",
                  backgroundSize: `${tile.b}px ${tile.a}px`,
                }
              : undefined
          }
        >
          <span className="absolute -top-[7px] -left-[7px] w-[13px] h-[13px] border-t border-l border-ink/40" />
          <span className="absolute -bottom-[7px] -right-[7px] w-[13px] h-[13px] border-b border-r border-ink/40" />
        </motion.div>
      </div>
      <p className="mt-3 mono text-[10px] tracking-[0.14em] uppercase text-sand-500">
        {tile ? `Grid drawn at ${pretty(size)} mm` : "Proportions update as you type"}
      </p>
    </div>
  );
};

const ResultRow = ({ label, unit, value, accent }) => (
  <div className="py-5 flex items-end justify-between gap-6 border-b border-white/10">
    <span className="mono text-[11px] tracking-[0.18em] uppercase text-white/55 pb-2">{label}</span>
    <span className="flex items-baseline gap-2">
      {value === null ? (
        <span className="display !text-white/25 text-4xl md:text-5xl leading-none">—</span>
      ) : (
        <Figure
          value={value}
          className={`display text-4xl md:text-5xl leading-none ${accent ? "!text-ember" : "!text-white"}`}
        />
      )}
      {unit && <span className="mono text-[10px] tracking-[0.18em] uppercase text-white/40">{unit}</span>}
    </span>
  </div>
);

const TilesCalculator = () => {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [size, setSize] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    if (!l || !w || !size) return;
    const areaInFeet = l * w;
    const areaInMeters = areaInFeet / 10.76;
    const tile = tileData[size];
    const boxesRequired = Math.ceil(areaInFeet / tile.sqFt);
    const tilesRequired = boxesRequired * tile.pcsPerBox;
    setResult({
      sqm: Math.ceil(areaInMeters),
      sqFt: Math.ceil(areaInFeet),
      boxes: boxesRequired,
      tiles: tilesRequired,
    });
  };

  const reset = () => {
    setLength("");
    setWidth("");
    setSize("");
    setResult(null);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    calculate();
  };

  return (
    <main>
      <PageHero
        image={heroImg}
        eyebrow="Plan Ahead"
        title="Tiles"
        italicTitle="calculator."
        description="Estimate the surface area, tiles, and boxes required for your project — accurate to the nearest box."
        height="medium"
      />

      {/* 01 — Calculator */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
            <SectionHeading
              className="lg:col-span-8"
              index="01"
              eyebrow="Project Details"
              title={
                <>
                  Enter your <em className="display-italic text-primary">measurements.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede">
              Fill in the dimensions and tile size to see your estimated coverage, total tiles, and
              boxes required.
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Inputs */}
            <Reveal className="lg:col-span-7">
              <form
                noValidate
                onSubmit={onSubmit}
                className="h-full bg-white border border-sand-200 shadow-soft p-6 sm:p-8 md:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                  <label className="field">
                    <span className="field__label">Length (Feet)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      placeholder="e.g. 12"
                      className="field__input"
                    />
                  </label>
                  <label className="field">
                    <span className="field__label">Width (Feet)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      placeholder="e.g. 10"
                      className="field__input"
                    />
                  </label>
                </div>

                <div className="mt-9" role="group" aria-label="Tile size in millimetres">
                  <span className="field__label">Tile Size (mm)</span>
                  <div className="flex flex-wrap gap-2.5">
                    {tileSizes.map((s) => {
                      const active = size === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSize(active ? "" : s)}
                          className={`mono text-[12px] tracking-[0.08em] px-4 py-3 border transition-colors duration-500 ease-editorial ${
                            active
                              ? "bg-ink border-ink text-white"
                              : "bg-transparent border-sand-300 text-ink hover:border-primary hover:text-primary"
                          }`}
                        >
                          {pretty(s)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-9">
                  <PlanPreview length={length} width={width} size={size} />
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <button type="submit" disabled={!length || !width || !size} className="btn-primary">
                    Calculate
                  </button>
                  <button type="button" onClick={reset} className="btn-link">
                    <FiRotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </form>
            </Reveal>

            {/* Results */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="surface-dark relative overflow-hidden h-full flex flex-col p-6 sm:p-8 md:p-10 lg:p-12">
                <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="block h-px w-10 bg-white/40" />
                    <span className="eyebrow eyebrow-light">Estimate</span>
                    {result && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="ml-auto w-2 h-2 rounded-full bg-ember animate-pulse-ring"
                      />
                    )}
                  </div>
                  <h2 className="display !text-white text-3xl md:text-[40px] leading-[1.05] mb-6">
                    Your <em className="display-italic text-ember">requirement.</em>
                  </h2>

                  <div className="border-t border-white/10" aria-live="polite">
                    <ResultRow label="Total Area" unit="Sq. Ft." value={result ? result.sqFt : null} />
                    <ResultRow label="Total Area" unit="Sq. M." value={result ? result.sqm : null} />
                    <ResultRow label="Tiles Required" unit="Pcs" value={result ? result.tiles : null} />
                    <ResultRow label="Boxes Required" unit="Boxes" value={result ? result.boxes : null} accent />
                  </div>

                  <p className="mt-auto pt-8 text-[12px] text-white/45 leading-[1.7]">
                    This is an approximate estimate. Actual requirement may vary based on cuts,
                    wastage, and pattern. We recommend ordering 5–10% extra.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — Box coverage reference */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                index="02"
                eyebrow="Behind the Numbers"
                size="display-md"
                title={
                  <>
                    Coverage, <em className="display-italic text-primary">box by box.</em>
                  </>
                }
              />
              <Stagger className="mt-10 md:mt-12">
                {method.map((m) => (
                  <StaggerItem key={m.n} className="group flex gap-5 py-5 border-t border-sand-300 last:border-b">
                    <span className="mono text-[11px] tracking-[0.2em] text-primary pt-1">{m.n}</span>
                    <div>
                      <h3 className="display text-[22px] leading-tight mb-1.5">{m.title}</h3>
                      <p className="text-[14px] text-sand-600 leading-[1.75]">{m.body}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <Reveal delay={0.2} className="mt-10">
                <Link to="/packing-details" className="btn-link">
                  Full packing details
                  <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <Reveal className="flex items-end justify-between gap-4 mb-4">
                <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-600">
                  Formats used by the calculator
                </span>
                <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500">
                  {tileSizes.length} sizes
                </span>
              </Reveal>
              <LineDraw className="bg-ink/30" />
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse">
                  <thead>
                    <tr className="border-b border-sand-300">
                      {["Tile Size (mm)", "Pcs / Box", "Sq. M. / Box", "Sq. Ft. / Box"].map((h, i) => (
                        <th
                          key={h}
                          className={`mono font-normal text-[10.5px] tracking-[0.18em] uppercase text-sand-600 py-4 px-3 whitespace-nowrap ${
                            i === 0 ? "text-left pl-0" : "text-right"
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <Stagger as="tbody" stagger={0.06}>
                    {tileSizes.map((s) => {
                      const t = tileData[s];
                      const active = size === s;
                      return (
                        <StaggerItem
                          as="tr"
                          y={16}
                          key={s}
                          onClick={() => setSize(s)}
                          className={`group cursor-pointer border-b border-sand-300 transition-colors duration-500 ${
                            active ? "bg-white" : "hover:bg-white/70"
                          }`}
                        >
                          <td className="py-4 pr-3 whitespace-nowrap">
                            <span className="flex items-center gap-3">
                              <span
                                className={`block h-px transition-all duration-500 ease-editorial ${
                                  active ? "w-6 bg-primary" : "w-0 bg-primary group-hover:w-4"
                                }`}
                              />
                              <span className={`display text-[20px] ${active ? "!text-primary" : ""}`}>{pretty(s)}</span>
                            </span>
                          </td>
                          <td className="mono text-[13px] text-ink/85 py-4 px-3 text-right">{t.pcsPerBox}</td>
                          <td className="mono text-[13px] text-ink/85 py-4 px-3 text-right">{t.sqm.toFixed(2)}</td>
                          <td className="mono text-[13px] text-ink/85 py-4 px-3 text-right">{t.sqFt.toFixed(2)}</td>
                        </StaggerItem>
                      );
                    })}
                  </Stagger>
                </table>
              </div>
              <Reveal delay={0.1} className="mt-5 mono text-[10.5px] tracking-[0.14em] uppercase text-sand-500">
                Select a row to use that format above
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TilesCalculator;
