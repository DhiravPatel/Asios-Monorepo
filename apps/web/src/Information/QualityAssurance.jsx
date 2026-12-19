import { FiArrowDown, FiClipboard, FiDownload, FiEye, FiSearch, FiShield, FiTruck } from "react-icons/fi";
import sampleMatching from "../assets/photos/marble-vein.webp";
import productInspection from "../assets/qc.webp";
import preShipment from "../assets/preShipment.jpg";
import sampleReport from "../assets/SampleReportIMG.jpg";
import heroImg from "../assets/Tiles1.webp";
import loading from "../assets/loading.png";
import PageHero from "../PageHero";
import { ImageReveal, LineDraw, Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

// `contain` marks reference images whose labels must stay fully visible.
const stages = [
  {
    image: sampleMatching,
    Icon: FiSearch,
    eyebrow: "Stage 01",
    title: "Pre-Production Inspection",
    body:
      "It's a matter of trust. Asios inspects raw materials and components before final production begins, against the specifications you provided. After samples are confirmed, we verify the factory has ordered the correct materials, components, and accessories — and randomly inspect partially produced batches for technical, dimensional, and surface-quality defects.",
    bullets: [
      "Technical standards & physical properties",
      "Surface flatness, thickness, and edge straightness",
      "Water absorption & breaking strength",
      "Stain, thermal, and abrasion resistance",
      "Packaging and pallet specifications",
    ],
  },
  {
    image: productInspection,
    Icon: FiClipboard,
    eyebrow: "Stage 02",
    title: "During-Production Inspection",
    body:
      "Ideal for shipments of substantial quantities, continuous production lines, and projects with strict on-time requirements. Carried out at 12–15% completion, we inspect the production batch, identify deviations, advise on corrective measures, and re-check defects flagged earlier — confirming they have been rectified before scale-up.",
  },
  {
    image: preShipment,
    contain: true,
    ratio: "aspect-[569/357]",
    caption: "Pre-shipment checks",
    Icon: FiShield,
    eyebrow: "Stage 03",
    title: "Pre-Shipment Inspection",
    body:
      "Final random inspection begins only after production is complete and packed. Through statistical sampling set by industry standards, we verify product safety, quantity, workmanship, function, colour, size, and packing — confirming consistency and compliance with all country, industry, or contractual requirements.",
  },
  {
    image: loading,
    contain: true,
    ratio: "aspect-[3375/2781]",
    caption: "Container loading record",
    Icon: FiTruck,
    eyebrow: "Stage 04",
    title: "Loading Supervision",
    body:
      "An Asios representative monitors the loading process, verifies product quantity, and ensures correct handling of cargo and quality. Upon completion, containers are sealed with Asios tape as proof of compliance — significantly reducing the risk of importing cargo.",
  },
];

const stageId = (i) => `qa-stage-${i + 1}`;

const QualityAssurance = () => {
  const handleDownload = (driveLink) => {
    const fileIdMatch = driveLink.match(/[-\w]{25,}/);
    if (!fileIdMatch) return;
    const fileId = fileIdMatch[0];
    const url = `https://drive.google.com/uc?export=download&id=${fileId}`;
    const link = document.createElement("a");
    link.href = url;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sampleLink =
    "https://drive.google.com/file/d/1si5KQ6FUDnDFRc6T349qVGRt34g8W5yI/view?usp=drive_link";

  const jumpTo = (i) => {
    const el = document.getElementById(stageId(i));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <PageHero
        image={heroImg}
        eyebrow="Quality Assurance"
        title="Inspected at every"
        italicTitle="stage."
        description="Four checkpoints — from raw material to sealed container — to make sure what arrives is what we promised."
      />

      {/* 01 — Approach */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-14 md:mb-20">
            <SectionHeading
              className="lg:col-span-6"
              index="01"
              eyebrow="Our Approach"
              title={
                <>
                  A standard <em className="display-italic text-primary">we own.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-6 lg:pl-10 lede">
              Most issues with imported tiles are caught too late — at the warehouse, on the
              installation floor, or worse. We catch them earlier. Our four-stage inspection
              process places trained eyes at every transition where defects compound, so the
              container that ships is the container you signed off.
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-sand-200">
            {stages.map(({ Icon, eyebrow, title }, i) => (
              <StaggerItem key={title} className="h-full">
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  className="group relative w-full h-full text-left p-6 md:p-8 border-b border-r border-sand-200 bg-white/60 hover:bg-ink transition-colors duration-700 ease-editorial"
                >
                  <div className="flex items-start justify-between mb-10 md:mb-14">
                    <span className="flex items-center justify-center w-12 h-12 border border-sand-300 transition-all duration-700 ease-editorial group-hover:border-ember group-hover:rotate-45">
                      <Icon className="w-5 h-5 text-ink transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-ember" />
                    </span>
                    <span className="mono text-[11px] tracking-[0.2em] text-sand-500 group-hover:text-ember transition-colors duration-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="mono text-[10px] tracking-[0.2em] uppercase text-primary group-hover:text-ember transition-colors duration-500">
                    {eyebrow}
                  </span>
                  <h3 className="display text-[22px] md:text-[24px] leading-tight mt-2 transition-colors duration-500 group-hover:!text-white">
                    {title}
                  </h3>
                  <FiArrowDown className="mt-6 w-4 h-4 text-sand-400 transition-all duration-500 ease-editorial group-hover:text-ember group-hover:translate-y-1" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 02 — Stages */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="The Four Checkpoints"
            size="display-md"
            className="mb-14 md:mb-24"
            title={
              <>
                From raw material to <em className="display-italic text-primary">sealed container.</em>
              </>
            }
          />

          <div className="flex flex-col gap-20 md:gap-32">
            {stages.map((stage, i) => {
              const reverse = i % 2 === 1;
              return (
                <article
                  key={stage.title}
                  id={stageId(i)}
                  className="scroll-mt-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                    {stage.contain ? (
                      <figure className="ticks bg-white border border-sand-200 shadow-soft p-4 sm:p-6 md:p-8">
                        <ImageReveal
                          src={stage.image}
                          alt={stage.title}
                          direction={reverse ? "left" : "right"}
                          className={`w-full bg-white ${stage.ratio}`}
                          imgClassName="!object-contain"
                        />
                        <figcaption className="mt-4 pt-4 border-t border-sand-200 flex items-center justify-between gap-4 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">
                          <span>{stage.caption}</span>
                          <span className="text-primary">Fig. {String(i + 1).padStart(2, "0")}</span>
                        </figcaption>
                      </figure>
                    ) : (
                      <div className="ticks">
                        <ImageReveal
                          src={stage.image}
                          alt={stage.title}
                          direction={reverse ? "left" : "right"}
                          parallax={28}
                          className="w-full aspect-[4/3] bg-sand-200"
                        />
                      </div>
                    )}
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                    <Reveal y={14} className="flex items-center gap-4 mb-6">
                      <span className="display text-[64px] md:text-[88px] leading-[0.8] text-outline-dark">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="block h-px w-10 bg-primary" />
                      <span className="eyebrow">{stage.eyebrow}</span>
                    </Reveal>
                    <Reveal as="h3" delay={0.08} className="display text-3xl md:text-4xl lg:text-[46px] leading-[1.06] mb-6">
                      {stage.title}
                    </Reveal>
                    <Reveal delay={0.16} className="lede">
                      {stage.body}
                    </Reveal>
                    {stage.bullets && (
                      <Stagger as="ul" className="mt-8 grid sm:grid-cols-2 gap-x-8" stagger={0.06}>
                        {stage.bullets.map((b) => (
                          <StaggerItem
                            as="li"
                            y={14}
                            key={b}
                            className="flex items-start gap-3 py-3 border-t border-sand-300 text-[13.5px] text-sand-700 leading-[1.6]"
                          >
                            <span className="w-1.5 h-1.5 mt-[7px] bg-primary rotate-45 shrink-0" />
                            <span>{b}</span>
                          </StaggerItem>
                        ))}
                      </Stagger>
                    )}
                  </div>

                  {i < stages.length - 1 && (
                    <div className="lg:col-span-12 lg:order-3 -mb-10 md:-mb-16 pt-10 md:pt-16">
                      <LineDraw className="bg-sand-300" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — Sample report */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="shell relative">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                index="03"
                eyebrow="Reference Document"
                size="display-md"
                title={
                  <>
                    A sample of our <em className="display-italic text-primary">QC report.</em>
                  </>
                }
              />
              <Reveal delay={0.2} className="mt-7 lede max-w-xl">
                Every shipment ships with documentation. Download a sample to see the level of
                detail you can expect — measurement records, defect classification, and
                photographic evidence.
              </Reveal>
              <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-8">
                <button
                  type="button"
                  onClick={() => handleDownload(sampleLink)}
                  className="btn-primary"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  Download Sample
                </button>
                <button
                  type="button"
                  onClick={() => window.open(sampleLink, "_blank")}
                  className="btn-link"
                >
                  Preview <FiEye className="w-4 h-4" />
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <Reveal className="relative w-full max-w-[440px]">
                <span className="absolute inset-0 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 border border-primary/40" />
                <figure className="relative bg-white border border-sand-200 p-3 sm:p-4 shadow-lift">
                  <ImageReveal
                    src={sampleReport}
                    alt="Sample quality report"
                    direction="up"
                    className="w-full aspect-[2481/3509] bg-white"
                    imgClassName="!object-contain"
                  />
                  <figcaption className="mt-3 pt-3 border-t border-sand-200 flex items-center justify-between gap-4 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">
                    <span>Sample quality report</span>
                    <span className="text-primary">Page 01</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default QualityAssurance;
