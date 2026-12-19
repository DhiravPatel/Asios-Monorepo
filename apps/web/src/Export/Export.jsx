import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiLayers,
  FiLifeBuoy,
  FiPlus,
  FiSearch,
  FiTruck,
} from "react-icons/fi";
import heroImg from "../assets/export.webp";
import introImg from "../assets/4.webp";
import stoneImg from "../assets/photos/marble-vein.webp";
import PageHero from "../PageHero";
import {
  Counter,
  EASE,
  ImageReveal,
  LineDraw,
  Magnetic,
  Marquee,
  Parallax,
  Reveal,
  SectionHeading,
  SplitText,
  Spotlight,
  Stagger,
  StaggerItem,
} from "../motion";
import RouteGlobe from "./RouteGlobe";

const capabilities = [
  {
    index: "01",
    Icon: FiLayers,
    title: "Sourcing & Coordination",
    desc: "Direct manufacturer relationships across Morbi mean material parity, transparent costing, and accountability at every stage of production.",
  },
  {
    index: "02",
    Icon: FiSearch,
    title: "Quality Inspection",
    desc: "Pre-production, in-line, and pre-shipment checks. We catch deviations before they reach the container, not after the customs clearance.",
  },
  {
    index: "03",
    Icon: FiTruck,
    title: "Logistics & Documentation",
    desc: "Container loading supervision, customs paperwork, and shipping line coordination — handled by a desk that responds in your timezone.",
  },
  {
    index: "04",
    Icon: FiLifeBuoy,
    title: "After-Sale Support",
    desc: "From sample replacement to claims handling, we stay on the line until the project closes. Long-term partnerships, not transactional shipments.",
  },
];

const journey = [
  {
    index: "01",
    title: "Inquiry",
    desc: "Share specs — quantity, format, finish, destination port. We log and assign within four hours.",
  },
  {
    index: "02",
    title: "Quote",
    desc: "Indicative quote with estimated lead time and freight, delivered within one business day.",
  },
  {
    index: "03",
    title: "Sample",
    desc: "Physical samples couriered to your office for hands-on colour, finish, and dimensional validation.",
  },
  {
    index: "04",
    title: "Order",
    desc: "Pro-forma invoice signed, advance secured, production schedule locked into our floor calendar.",
  },
  {
    index: "05",
    title: "Production & QC",
    desc: "Pre-production, during-production, and pre-shipment inspections — with photographic evidence at each gate.",
  },
  {
    index: "06",
    title: "Documentation & Sail",
    desc: "Full export paperwork, container loading supervised in person, vessel booked. We track until your gate.",
  },
];

const markets = [
  {
    region: "Middle East",
    countries: "UAE · Saudi Arabia · Qatar · Oman · Kuwait · Bahrain",
    transit: "8 – 16 days",
    note: "Our largest export corridor by volume. Weekly sailings ex-Mundra.",
  },
  {
    region: "Africa",
    countries: "Kenya · Nigeria · Tanzania · Egypt · Morocco · Ghana",
    transit: "18 – 35 days",
    note: "Door-to-port specialists. We handle inland trucking via partner agents.",
  },
  {
    region: "Southeast Asia",
    countries: "Singapore · Vietnam · Malaysia · Indonesia · Philippines",
    transit: "7 – 15 days",
    note: "Short-haul precision. Container availability is rarely the constraint.",
  },
  {
    region: "Americas",
    countries: "USA · Canada · Mexico · Brazil · Chile",
    transit: "30 – 42 days",
    note: "FCL only. We optimise pallet plans for long-haul handling.",
  },
  {
    region: "Europe",
    countries: "UK · Germany · France · Spain · Russia · Poland",
    transit: "25 – 32 days",
    note: "CE-compliant documentation prepared in advance of every consignment.",
  },
];

const countryRows = [
  markets.slice(0, 3).flatMap((m) => m.countries.split(" · ")),
  markets.slice(3).flatMap((m) => m.countries.split(" · ")).concat(markets.map((m) => m.region)),
];

const documents = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading (Original / Telex)",
  "Certificate of Origin",
  "FORM A / E-FORM (where applicable)",
  "COA / Test Report",
  "Insurance Certificate (CIF terms)",
  "Phytosanitary Certificate",
  "Fumigation Certificate",
];

const tradeTerms = [
  { code: "EXW", name: "Ex Works", note: "Pickup from our Morbi factory floor." },
  { code: "FOB", name: "Free On Board", note: "Loaded onboard at Mundra / Pipavav / JNPT." },
  { code: "CFR", name: "Cost & Freight", note: "Freight included to your port of discharge." },
  { code: "CIF", name: "Cost · Insurance · Freight", note: "Freight + cargo insurance to destination." },
  { code: "DAP", name: "Delivered At Place", note: "Door delivery via partner agent network." },
];

const faqs = [
  {
    q: "What is your minimum order quantity?",
    a: "One full 20ft container per SKU is our standard MOQ for export. For trial or sample orders, we can consolidate up to four SKUs per container. Quantities below that are best handled via our private-label partners.",
  },
  {
    q: "How long does production take?",
    a: "Standard formats ship in 25 – 35 days from PI confirmation. Custom finishes, branded packaging, or non-stock formats add 7 – 14 days. We lock the schedule the day your advance is received.",
  },
  {
    q: "Which Indian ports do you ship from?",
    a: "Primarily Mundra (Gujarat), Pipavav (Gujarat), and JNPT (Mumbai). Mundra is closest to our Morbi factory and our default for Middle East and Africa lanes. JNPT for transatlantic and European routes.",
  },
  {
    q: "What payment terms do you accept?",
    a: "TT with 30% advance and 70% against the scanned Bill of Lading. For established partners, irrevocable LC at sight is also acceptable. Open account is reviewed case-by-case after the third successful order.",
  },
  {
    q: "Can I customise packaging with my brand?",
    a: "Yes. We handle private label, custom box artwork, branded pallet wrap, and bespoke marking — see our Customization page for the full scope. Minimum quantities apply on artwork-specific runs.",
  },
  {
    q: "Do you supply samples before an order?",
    a: "Always. Hand-board samples and full-tile samples are available on most ranges. Sample courier costs are recoverable against your first commercial order. Initiate via the Sample Request page.",
  },
];

const figures = [
  { value: "50+", label: "Export markets" },
  { value: "5", label: "Trade corridors" },
  { value: "6", label: "Stages, inquiry to delivery" },
  { value: "1", label: "Business day to quote" },
];

const Diamond = ({ className = "bg-primary" }) => (
  <span aria-hidden="true" className={`inline-block w-1.5 h-1.5 rotate-45 shrink-0 ${className}`} />
);

const Export = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeMarket, setActiveMarket] = useState(0);
  const toggleFaq = (i) => setOpenFaq(openFaq === i ? -1 : i);

  return (
    <main className="overflow-x-clip">
      <PageHero
        image={heroImg}
        eyebrow="Global Reach"
        title="Crafted in Morbi,"
        italicTitle="shipped worldwide."
        description="Premium building materials delivered to fifty-plus markets with the precision your project deserves."
      />

      {/* [01] Intro */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <ImageReveal
                src={introImg}
                alt="Dark marble bathroom finished in Asios porcelain"
                parallax={40}
                direction="right"
                className="w-full h-[400px] sm:h-[480px] lg:h-[640px]"
              />
              <Parallax offset={30} className="absolute -bottom-10 right-4 lg:-right-10 z-10 hidden sm:block">
                <ImageReveal
                  src={stoneImg}
                  alt=""
                  direction="up"
                  delay={0.3}
                  className="w-40 h-52 lg:w-52 lg:h-64 shadow-lift border-[6px] border-paper"
                />
              </Parallax>
              <Reveal delay={0.4} className="absolute top-5 left-5 z-10">
                <span className="inline-flex items-center gap-3 bg-ink/85 backdrop-blur px-4 py-2.5 mono text-[10px] tracking-[0.22em] uppercase text-white">
                  <Diamond className="bg-ember" /> Morbi, Gujarat
                </span>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:pl-8 pt-8 lg:pt-0">
              <SectionHeading
                index="01"
                eyebrow="Premium Export"
                title={
                  <>
                    Building material, <br />
                    <em className="display-italic text-primary">delivered globally.</em>
                  </>
                }
              />
              <Reveal delay={0.15} className="mt-8">
                <p className="lede mb-5">
                  At Asios Global, we specialise in delivering high-quality building materials to every corner of
                  the world. Our extensive product range — porcelain tiles, sanitary ware, wall and ceiling panels
                  — caters to diverse needs across global markets.
                </p>
                <p className="lede mb-10">
                  A robust logistics network and global supply chain enable reliable export to international
                  destinations. For residential, commercial, or industrial spaces — our materials combine style,
                  durability, and cost-effectiveness.
                </p>
              </Reveal>
              <Reveal delay={0.25} className="flex flex-wrap items-center gap-8">
                <Magnetic>
                  <Link to="/contact" className="btn-primary">
                    Start a Conversation <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </Magnetic>
                <Link to="/catalogue" className="btn-link">
                  Browse Catalogue <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Figures */}
          <Stagger className="mt-20 md:mt-28 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/10" stagger={0.1}>
            {figures.map((f) => (
              <StaggerItem key={f.label} className="group border-b border-r border-ink/10 p-6 md:p-9 bg-paper/70">
                <span className="display text-5xl md:text-7xl leading-none block transition-colors duration-500 group-hover:text-primary">
                  <Counter value={f.value} />
                </span>
                <span className="mt-5 flex items-center gap-3 mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-sand-600">
                  <Diamond /> {f.label}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Country marquee */}
        <div className="relative mt-20 md:mt-28 border-y border-ink/10 py-6 flex flex-col gap-4" aria-hidden="true">
          {countryRows.map((row, r) => (
            <Marquee key={r} duration={r === 0 ? 46 : 54} reverse={r === 1} gap="2.5rem">
              {row.map((c) => (
                <span
                  key={c}
                  className={`inline-flex items-center gap-10 ${
                    r === 0
                      ? "display text-3xl md:text-5xl text-ink"
                      : "mono text-[12px] tracking-[0.22em] uppercase text-sand-600"
                  }`}
                >
                  {c}
                  <Diamond />
                </span>
              ))}
            </Marquee>
          ))}
        </div>
      </section>

      {/* [02] Capabilities */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -left-20 w-[560px] h-[460px] bg-primary/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
            <SectionHeading
              light
              className="lg:col-span-8"
              index="02"
              eyebrow="Capabilities"
              title={
                <>
                  What sets <br />
                  <em className="display-italic text-ember">Asios apart.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede lede-light">
              Four pillars define how we move material from our floor to yours — without surprises.
            </Reveal>
          </div>

          <Stagger className="grid md:grid-cols-2 border-t border-l border-white/10" stagger={0.1}>
            {capabilities.map(({ index, Icon, title, desc }) => (
              <StaggerItem key={index}>
                <Spotlight className="group h-full p-8 md:p-10 lg:p-12 border-b border-r border-white/10 flex flex-col">
                  <div className="relative flex items-start justify-between mb-10 md:mb-14">
                    <span className="relative flex items-center justify-center w-14 h-14 border border-white/20 transition-all duration-700 ease-editorial group-hover:border-ember group-hover:rotate-45">
                      <Icon className="w-6 h-6 text-white transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-ember" />
                    </span>
                    <span className="mono text-[11px] tracking-[0.2em] text-white/35 group-hover:text-ember transition-colors duration-500">
                      {index} / 04
                    </span>
                  </div>
                  <h3 className="relative display !text-white text-[28px] md:text-[36px] mb-4 leading-tight">{title}</h3>
                  <p className="relative text-[14.5px] md:text-[15px] text-white/60 leading-[1.8] max-w-lg group-hover:text-white/80 transition-colors duration-500">
                    {desc}
                  </p>
                  <span className="relative mt-auto pt-10 block">
                    <span className="block h-px w-8 bg-white/25 group-hover:w-full group-hover:bg-ember transition-all duration-700 ease-editorial" />
                  </span>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* [03] Export Journey */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
            <SectionHeading
              className="lg:col-span-8"
              index="03"
              eyebrow="Export Journey"
              title={
                <>
                  From inquiry <br />
                  <em className="display-italic text-primary">to delivery.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede">
              How an order moves through Asios — six deliberate stages, each with a clear responsible owner and a
              documented hand-off.
            </Reveal>
          </div>

          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 md:gap-y-16" stagger={0.09}>
            {journey.map((step, i) => (
              <StaggerItem key={step.index} className="group relative">
                <div className="relative flex items-center mb-8">
                  <span className="relative z-10 w-3 h-3 rotate-45 bg-primary shrink-0 transition-transform duration-700 ease-editorial group-hover:rotate-[225deg] group-hover:scale-125" />
                  <span className="flex-1 ml-3">
                    <LineDraw className="bg-ink/25" delay={0.2 + i * 0.08} />
                  </span>
                  <span className="ml-3 mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">
                    Stage {step.index}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="display text-outline-dark block text-[72px] md:text-[84px] leading-[0.85] mb-5 transition-all duration-700 ease-editorial group-hover:!text-primary group-hover:[-webkit-text-stroke:0px]"
                >
                  {step.index}
                </span>
                <h3 className="display text-[28px] md:text-[34px] leading-tight mb-3 transition-colors duration-500 group-hover:text-primary">
                  {step.title}
                </h3>
                <p className="text-[14.5px] md:text-[15px] text-sand-600 leading-[1.85] max-w-md">{step.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* [04] Markets */}
      <section className="section surface-dark relative">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-20 items-end">
            <SectionHeading
              light
              className="lg:col-span-8"
              index="04"
              eyebrow="Markets We Serve"
              title={
                <>
                  Five corridors, <br />
                  <em className="display-italic text-ember">fifty-plus markets.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede lede-light">
              Every corridor has its own freight rhythm and documentation logic. We&apos;ve shipped enough
              containers down each route to know where the time goes — and where to save it.
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <RouteGlobe
                active={activeMarket}
                onSelect={setActiveMarket}
                className="w-full max-w-[440px] lg:max-w-none mx-auto"
              />
              <div className="mt-2 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-white/50">
                  Morbi → {markets[activeMarket].region}
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeMarket}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="inline-flex items-center gap-2.5 mono text-[11px] tracking-[0.18em] uppercase text-ember"
                  >
                    <FiClock className="w-3.5 h-3.5" /> {markets[activeMarket].transit}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <Stagger as="ul" className="lg:col-span-7 border-t border-white/15" stagger={0.08}>
              {markets.map((m, i) => {
                const on = i === activeMarket;
                return (
                  <StaggerItem as="li" key={m.region}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveMarket(i)}
                      onFocus={() => setActiveMarket(i)}
                      onClick={() => setActiveMarket(i)}
                      aria-pressed={on}
                      className="group relative w-full text-left border-b border-white/15 py-7 md:py-9 pl-0 pr-2 overflow-hidden"
                    >
                      <span
                        className={`absolute inset-y-0 left-0 w-full origin-left bg-white/[0.04] transition-transform duration-700 ease-editorial ${
                          on ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                      <span
                        className={`absolute left-0 top-0 h-full w-[3px] bg-ember origin-top transition-transform duration-700 ease-editorial ${
                          on ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <span
                        className={`relative grid grid-cols-12 gap-x-4 gap-y-3 items-baseline transition-transform duration-700 ease-editorial ${
                          on ? "translate-x-5 md:translate-x-7" : ""
                        }`}
                      >
                        <span
                          className={`col-span-2 md:col-span-1 mono text-[11px] tracking-[0.2em] transition-colors duration-500 ${
                            on ? "text-ember" : "text-white/40"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`col-span-10 md:col-span-7 display text-[34px] md:text-[52px] leading-none transition-colors duration-500 ${
                            on ? "!text-white" : "!text-white/55"
                          }`}
                        >
                          {m.region}
                        </span>
                        <span className="col-span-10 col-start-3 md:col-start-auto md:col-span-4 md:text-right mono text-[10.5px] tracking-[0.2em] uppercase text-white/55 pr-6 md:pr-8">
                          {m.transit}
                        </span>
                        <span className="col-span-10 col-start-3 md:col-start-2 md:col-span-10 text-[13.5px] md:text-[14px] text-white/70 leading-[1.7] pr-6">
                          {m.countries}
                        </span>
                        <span className="col-span-10 col-start-3 md:col-start-2 md:col-span-10 text-[13.5px] text-white/45 italic leading-[1.7] pr-6">
                          {m.note}
                        </span>
                      </span>
                    </button>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* [05] Documentation & Trade terms */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                index="05"
                eyebrow="Documentation Handled"
                title={
                  <>
                    Paperwork that <br />
                    <em className="display-italic text-primary">moves first.</em>
                  </>
                }
              >
                Documents are prepared in parallel with production, not after. Drafts are shared for your review at
                least 72 hours before vessel cut-off — never at the last minute.
              </SectionHeading>

              <Stagger as="ul" className="mt-12 grid sm:grid-cols-2 gap-x-10 border-t border-ink/10" stagger={0.05}>
                {documents.map((d, i) => (
                  <StaggerItem
                    as="li"
                    key={d}
                    y={18}
                    className="group flex items-center gap-4 py-4 border-b border-ink/10 text-[14.5px] text-sand-800"
                  >
                    <span className="mono text-[10.5px] tracking-[0.18em] text-sand-400 w-6 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-[1.5] flex-1 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                      {d}
                    </span>
                    <span className="w-6 h-6 inline-flex items-center justify-center border border-primary/40 text-primary shrink-0 transition-colors duration-500 group-hover:bg-primary group-hover:text-white">
                      <FiCheck className="w-3 h-3" />
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="ticks surface-dark h-full p-8 md:p-10 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="block h-px w-10 bg-white/40" />
                  <span className="eyebrow eyebrow-light">Trade Terms</span>
                </div>
                <h3 className="display !text-white text-[30px] md:text-[38px] leading-[1.05] mb-8">
                  Incoterms we <em className="display-italic text-ember">work under.</em>
                </h3>

                <div className="flex flex-col border-t border-white/15">
                  {tradeTerms.map((t) => (
                    <div key={t.code} className="group py-5 border-b border-white/15 last:border-b-0 last:pb-0">
                      <div className="flex items-baseline gap-4">
                        <span className="display !text-ember text-2xl tracking-wider min-w-[56px] transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                          {t.code}
                        </span>
                        <span className="text-[14px] text-white font-medium">{t.name}</span>
                      </div>
                      <p className="mt-1.5 text-[13px] text-white/55 leading-[1.6] pl-[72px]">{t.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-[520px] h-[420px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative shell">
          <Reveal y={14} className="flex items-center gap-4 mb-8">
            <span className="block h-px w-12 bg-ember" />
            <span className="eyebrow eyebrow-light">Begin a Conversation</span>
          </Reveal>
          <SplitText as="h2" className="display display-xl !text-white max-w-6xl">
            Send your <em className="display-italic text-ember">specifications.</em> <br />
            We&apos;ll handle the rest.
          </SplitText>

          <div className="mt-12 md:mt-16 pt-8 border-t border-white/15 grid lg:grid-cols-12 gap-8 items-center">
            <Reveal delay={0.15} className="lg:col-span-6 lede lede-light">
              One business day. That&apos;s our standard for quoting any inquiry — formats, finishes, quantities,
              destination port. No bottlenecks.
            </Reveal>
            <Reveal delay={0.25} className="lg:col-span-6 flex flex-col gap-6 lg:items-end">
              <div className="flex flex-wrap items-center gap-6 md:gap-8 lg:justify-end">
                <Magnetic>
                  <Link to="/contact" className="btn-primary btn-primary--invert">
                    Start an Inquiry <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </Magnetic>
                <Link to="/sample-request" className="btn-link btn-link--light">
                  Request Samples <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center gap-3 mono text-[10.5px] tracking-[0.22em] uppercase text-white/45">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-ember animate-ping opacity-70" />
                  <span className="relative w-2 h-2 rounded-full bg-ember" />
                </span>
                <span>Replies in &lt; 24h · IST hours</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* [06] FAQ */}
      <section className="section bg-bone relative">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <SectionHeading
                index="06"
                eyebrow="Buyer FAQ"
                size="display-md"
                title={
                  <>
                    The questions <br />
                    <em className="display-italic text-primary">we hear most.</em>
                  </>
                }
              >
                Honest answers to the inquiries that arrive before the first PO. Anything missing? Write to us —
                we&apos;ll add it here.
              </SectionHeading>
              <Reveal delay={0.3} className="mt-8">
                <Link to="/contact" className="btn-link">
                  Ask a Different Question <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>

            <Stagger className="lg:col-span-8 border-t border-ink/15" stagger={0.07}>
              {faqs.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <StaggerItem key={item.q} y={22} className="border-b border-ink/15">
                    <button
                      type="button"
                      onClick={() => toggleFaq(i)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start gap-5 md:gap-8 py-6 md:py-8 group"
                    >
                      <span
                        className={`mono text-[11px] tracking-[0.2em] mt-2 md:mt-3 transition-colors duration-500 ${
                          isOpen ? "text-primary" : "text-sand-400"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 display text-[22px] md:text-[30px] leading-tight transition-colors duration-500 group-hover:text-primary ${
                          isOpen ? "!text-primary" : ""
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`shrink-0 w-10 h-10 inline-flex items-center justify-center border transition-all duration-500 ease-editorial mt-0.5 ${
                          isOpen
                            ? "bg-ink border-ink text-white"
                            : "border-ink/25 text-ink group-hover:bg-ink group-hover:border-ink group-hover:text-white"
                        }`}
                      >
                        <FiPlus className={`w-4 h-4 transition-transform duration-500 ease-editorial ${isOpen ? "rotate-45" : ""}`} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="a"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="text-[14.5px] md:text-[15.5px] text-sand-600 leading-[1.85] pb-8 pl-[42px] md:pl-[58px] pr-4 md:pr-16 max-w-3xl">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Export;
