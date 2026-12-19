import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiBox, FiGrid, FiLayers, FiTruck } from "react-icons/fi";
import heroImg from "../assets/photos/marble-dark.webp";
import PageHero from "../PageHero";
import { Counter, LineDraw, Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

const rows = [
  { product: "Porcelain Tiles", size: "30x60", thickness: "8.50", weight: "26.5", pcs: "8", sqm: "1.44", boxPallet: "40", palletCont: "26", boxCont: "1040", sqmCont: "1497.60", weightCont: "27910.00", container: "20ft" },
  { product: "Porcelain Tiles", size: "60x60", thickness: "8.00", weight: "25.0", pcs: "4", sqm: "1.44", boxPallet: "40", palletCont: "27", boxCont: "1080", sqmCont: "1555.20", weightCont: "27350.00", container: "20ft" },
  { product: "Porcelain Tiles", size: "60x120", thickness: "8.00", weight: "26.0", pcs: "2", sqm: "1.44", boxPallet: "60 & 30", palletCont: "12 & 11", boxCont: "1050", sqmCont: "1512.00", weightCont: "27650.00", container: "20ft" },
  { product: "Porcelain Tiles", size: "80x80", thickness: "8.50", weight: "36.5", pcs: "3", sqm: "1.92", boxPallet: "36", palletCont: "21", boxCont: "756", sqmCont: "1451.52", weightCont: "27944.00", container: "20ft" },
  { product: "Porcelain Slab Tiles", size: "80x160", thickness: "9.00", weight: "52.0", pcs: "2", sqm: "2.56", boxPallet: "28", palletCont: "19", boxCont: "532", sqmCont: "1361.92", weightCont: "27964.00", container: "20ft" },
  { product: "Ceramic Wall Tiles", size: "20x30", thickness: "6.00", weight: "9.0", pcs: "16", sqm: "0.96", boxPallet: "120", palletCont: "24", boxCont: "2880", sqmCont: "2764.80", weightCont: "26270.00", container: "20ft" },
  { product: "Ceramic Wall Tiles", size: "25x37.5", thickness: "7.00", weight: "8.3", pcs: "8", sqm: "0.75", boxPallet: "128", palletCont: "24", boxCont: "3072", sqmCont: "2304.00", weightCont: "25897.60", container: "20ft" },
  { product: "Ceramic Wall Tiles", size: "30x30", thickness: "8.00", weight: "9.0", pcs: "8", sqm: "0.72", boxPallet: "128", palletCont: "24", boxCont: "3072", sqmCont: "2211.84", weightCont: "27978.00", container: "20ft" },
  { product: "Ceramic Wall Tiles", size: "30x45", thickness: "8.00", weight: "10.5", pcs: "6", sqm: "0.81", boxPallet: "96", palletCont: "24", boxCont: "2304", sqmCont: "1866.24", weightCont: "24542.00", container: "20ft" },
  { product: "Ceramic Wall Tiles", size: "30x60", thickness: "8.00", weight: "13.5", pcs: "5", sqm: "0.90", boxPallet: "96", palletCont: "21", boxCont: "2016", sqmCont: "1814.40", weightCont: "27566.00", container: "20ft" },
  { product: "Ceramic Floor Tiles", size: "30x30", thickness: "7.00", weight: "13.0", pcs: "11", sqm: "0.99", boxPallet: "108", palletCont: "19", boxCont: "2052", sqmCont: "2031.48", weightCont: "27026.00", container: "20ft" },
  { product: "Ceramic Floor Tiles", size: "40x40", thickness: "8.00", weight: "15.0", pcs: "6", sqm: "0.96", boxPallet: "84", palletCont: "22", boxCont: "1848", sqmCont: "1774.08", weightCont: "27970.00", container: "20ft" },
];

const columns = [
  { key: "size", label: "Size (cm)" },
  { key: "thickness", label: "Thickness (mm)" },
  { key: "weight", label: "Wt/Box (kg)" },
  { key: "pcs", label: "Pcs/Box" },
  { key: "sqm", label: "SqM/Box" },
  { key: "boxPallet", label: "Box/Pallet" },
  { key: "palletCont", label: "Pallet/Cont." },
  { key: "boxCont", label: "Box/Cont." },
  { key: "sqmCont", label: "SqM/Cont." },
  { key: "weightCont", label: "Wt/Cont. (kg)" },
  { key: "container", label: "Container" },
];

// The three levels every table reads across.
const levels = [
  { Icon: FiBox, label: "Box", note: "Thickness, weight, pieces and coverage per box" },
  { Icon: FiLayers, label: "Pallet", note: "Boxes stacked on each pallet" },
  { Icon: FiTruck, label: "Container", note: "Pallets, boxes, coverage and weight per container" },
];

const PackingInfo = () => {
  const grouped = useMemo(() => {
    const map = new Map();
    rows.forEach((r) => {
      if (!map.has(r.product)) map.set(r.product, []);
      map.get(r.product).push(r);
    });
    return Array.from(map.entries());
  }, []);

  const containers = useMemo(() => Array.from(new Set(rows.map((r) => r.container))), []);

  return (
    <main>
      <PageHero
        image={heroImg}
        eyebrow="Logistics"
        title="Packing"
        italicTitle="details."
        description="Box, pallet, and container specifications across our standard tile formats — for accurate freight planning."
        height="medium"
      />

      {/* 01 — Overview */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
            <SectionHeading
              className="lg:col-span-8"
              index="01"
              eyebrow="Specification Tables"
              title={
                <>
                  Container loading <em className="display-italic text-primary">at a glance.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 flex lg:justify-end">
              <dl className="grid grid-cols-3 gap-6 sm:gap-10 w-full lg:w-auto">
                <div>
                  <dd className="display text-4xl md:text-5xl leading-none">
                    <Counter value={String(grouped.length)} duration={1.4} />
                  </dd>
                  <dt className="mt-3 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">Product lines</dt>
                </div>
                <div>
                  <dd className="display text-4xl md:text-5xl leading-none">
                    <Counter value={String(rows.length)} duration={1.4} />
                  </dd>
                  <dt className="mt-3 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">Formats</dt>
                </div>
                <div>
                  <dd className="display text-4xl md:text-5xl leading-none !text-primary">{containers.join(" / ")}</dd>
                  <dt className="mt-3 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">Container</dt>
                </div>
              </dl>
            </Reveal>
          </div>

          <Stagger className="grid md:grid-cols-3 border-t border-l border-sand-200">
            {levels.map(({ Icon, label, note }, i) => (
              <StaggerItem
                key={label}
                className="group relative flex items-start gap-5 p-6 md:p-8 border-b border-r border-sand-200 bg-white/60 hover:bg-white transition-colors duration-500"
              >
                <span className="flex items-center justify-center w-12 h-12 shrink-0 border border-sand-300 transition-all duration-700 ease-editorial group-hover:border-primary group-hover:rotate-45">
                  <Icon className="w-5 h-5 text-ink transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-primary" />
                </span>
                <div>
                  <span className="mono text-[10px] tracking-[0.2em] uppercase text-primary">Level {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display text-[24px] leading-tight mt-1 mb-1.5">{label}</h3>
                  <p className="text-[13.5px] text-sand-600 leading-[1.7]">{note}</p>
                </div>
                {i < levels.length - 1 && (
                  <FiArrowRight className="hidden md:block absolute right-5 top-8 w-4 h-4 text-sand-400" />
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 02 — Tables */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="By Product"
            size="display-md"
            className="mb-12 md:mb-16"
            title={
              <>
                Every format, <em className="display-italic text-primary">every figure.</em>
              </>
            }
          />

          <div className="flex flex-col gap-14 md:gap-20">
            {grouped.map(([product, productRows], idx) => (
              <div key={product}>
                <Reveal className="flex items-end justify-between gap-4 mb-4">
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="mono text-[11px] tracking-[0.2em] text-primary shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display text-[26px] md:text-[34px] leading-tight">{product}</h3>
                  </div>
                  <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500 shrink-0 pb-1.5">
                    {productRows.length} {productRows.length === 1 ? "format" : "formats"}
                  </span>
                </Reveal>
                <LineDraw className="bg-ink/40" />

                <div className="overflow-x-auto bg-white border border-t-0 border-sand-200">
                  <table className="w-full min-w-[1040px] border-collapse">
                    <thead>
                      <tr className="border-b border-sand-200">
                        {columns.map((c, ci) => (
                          <th
                            key={c.key}
                            className={`mono font-normal text-[10px] tracking-[0.16em] uppercase text-sand-600 px-4 py-4 text-left whitespace-nowrap ${
                              ci === 0 ? "sticky left-0 z-[1] bg-white border-r border-sand-200" : ""
                            }`}
                          >
                            {c.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <Stagger as="tbody" stagger={0.07} amount={0.1}>
                      {productRows.map((r, i) => (
                        <StaggerItem
                          as="tr"
                          y={14}
                          key={i}
                          className="group border-b border-sand-200 last:border-b-0 transition-colors duration-300 hover:bg-paper"
                        >
                          {columns.map((c, ci) => (
                            <td
                              key={c.key}
                              className={`px-4 py-4 whitespace-nowrap ${
                                ci === 0
                                  ? "sticky left-0 z-[1] bg-white group-hover:bg-paper transition-colors duration-300 border-r border-sand-200"
                                  : ""
                              }`}
                            >
                              {ci === 0 ? (
                                <span className="flex items-center gap-2.5">
                                  <span className="block h-px w-0 bg-primary transition-all duration-500 ease-editorial group-hover:w-4" />
                                  <span className="mono text-[13.5px] font-medium text-ink group-hover:text-primary transition-colors duration-300">
                                    {r[c.key]}
                                  </span>
                                </span>
                              ) : c.key === "container" ? (
                                <span className="mono text-[11px] tracking-[0.12em] uppercase border border-sand-300 px-2.5 py-1 text-ink/80">
                                  {r[c.key]}
                                </span>
                              ) : (
                                <span className="mono text-[13px] text-ink/80" style={{ fontVariantNumeric: "tabular-nums" }}>
                                  {r[c.key]}
                                </span>
                              )}
                            </td>
                          ))}
                        </StaggerItem>
                      ))}
                    </Stagger>
                  </table>
                </div>
                <p className="lg:hidden mt-3 flex items-center gap-2 mono text-[10px] tracking-[0.16em] uppercase text-sand-500">
                  <FiGrid className="w-3 h-3" /> Swipe sideways for all columns
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="bg-paper relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="shell relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <Reveal className="lg:col-span-8">
              <div className="flex items-center gap-4 mb-6">
                <span className="block h-px w-10 bg-primary" />
                <span className="eyebrow">Please note</span>
              </div>
              <p className="display text-[24px] sm:text-[28px] md:text-[36px] leading-[1.25]">
                Specifications are indicative and may vary by production run. For precise loading
                calculations against a specific PO, contact our export desk — we&apos;ll prepare a
                container plan{" "}
                <em className="display-italic text-primary">tailored to your shipment.</em>
              </p>
            </Reveal>
            <Reveal delay={0.15} className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-8">
              <Link to="/contact" className="btn-primary">
                Contact Export Desk
              </Link>
              <Link to="/tiles-calculator" className="btn-link">
                Tiles calculator
                <FiArrowUpRight className="arrow w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PackingInfo;
