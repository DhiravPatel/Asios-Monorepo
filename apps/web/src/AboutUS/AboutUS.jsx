import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiEye, FiFeather, FiShield, FiTarget } from "react-icons/fi";
import {
  Counter,
  ImageReveal,
  LineDraw,
  Magnetic,
  Parallax,
  Reveal,
  ScrollWords,
  SectionHeading,
  Spotlight,
  Stagger,
  StaggerItem,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "../motion";
import PageHero from "../PageHero";
import aboutus from "../assets/about.webp";
import aboutimg from "../assets/about/about_img.webp";
import detail from "../assets/about/img8.webp";
import GlobalFootprint from "./GlobalFootprint";
import Cerification from "./Cerification";
import GridImages from "./GridImages";
import ImgSlider from "./Img_slider";

const commitments = [
  {
    index: "01",
    title: "Vision",
    Icon: FiEye,
    desc: "To become the most trusted supplier of ceramic products globally — building lasting relationships with clients and expanding our reach as a single, deliberate team.",
  },
  {
    index: "02",
    title: "Mission",
    Icon: FiTarget,
    desc: "To deliver the finest quality ceramics at competitive prices, paired with service that earns referral and repeat business as a matter of course.",
  },
  {
    index: "03",
    title: "Values",
    Icon: FiShield,
    desc: "Excellence in every detail, integrity in every dealing. We hold ourselves to the highest standards, and we are answerable to them — always.",
  },
  {
    index: "04",
    title: "Philosophy",
    Icon: FiFeather,
    desc: "Quietly exceed expectation. Each tile, each shipment, each conversation should leave the client with a sense of having been understood.",
  },
];

const milestones = [
  {
    year: "2017",
    chapter: "Chapter 01",
    title: "Foundations of Excellence",
    desc: "Asios laid the cornerstone for a journey dedicated to tile craftsmanship — a vision built on precision and the redefinition of space.",
    keyword: "Founded",
  },
  {
    year: "2020",
    chapter: "Chapter 02",
    title: "Innovation Unleashed",
    desc: "We expanded our range to incorporate cutting-edge designs, materials, and technology — earning the trust of a growing clientele despite global headwinds.",
    keyword: "Expanded",
  },
  {
    year: "2021",
    chapter: "Chapter 03",
    title: "Design Diversity",
    desc: "A celebrated year of design diversity. We introduced styles and patterns to suit varied tastes, becoming a curated destination for discerning specifiers.",
    keyword: "Diversified",
  },
  {
    year: "2023",
    chapter: "Chapter 04",
    title: "Pinnacles of Success",
    desc: "Asios reached new heights — synonymous with top-tier surface solutions, enriching homes and commercial spaces across the globe.",
    keyword: "Recognised",
  },
  {
    year: "Today",
    chapter: "Chapter 05",
    title: "Onward, Outward",
    desc: "Fifty-plus markets, more than a thousand designs in active production, and a roadmap that grows with every partner who chooses us.",
    keyword: "Scaling",
  },
];

const stats = [
  { value: "8+", label: "Years of Craft", note: "Since the cornerstone in 2017" },
  { value: "50+", label: "Export Markets", note: "Across five continents" },
  { value: "1,200+", label: "Active Designs", note: "Curated across collections" },
  { value: "27,500+", label: "Tonnes Shipped", note: "Annual freight tonnage" },
];

const principles = [
  {
    index: "01",
    title: "We don't ship what we wouldn't lay in our own homes.",
    note: "Quality is the only currency that compounds over a long client relationship.",
  },
  {
    index: "02",
    title: "We answer every inquiry within one business day.",
    note: "Speed is the cheapest form of respect we can offer.",
  },
  {
    index: "03",
    title: "We document every container with photo evidence.",
    note: "Transparency removes ambiguity; ambiguity is where claims start.",
  },
  {
    index: "04",
    title: "We sign nothing until samples are approved.",
    note: "Surfaces are decided in the hand, never on the screen.",
  },
  {
    index: "05",
    title: "We treat partnership longer than transactions.",
    note: "If the third order isn't easier than the first, we've failed.",
  },
];

const AboutUS = () => {
  const reduce = useReducedMotion();
  const journeyRef = useRef(null);
  // The red rail fills as the timeline crosses the viewport.
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 0.75", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

  return (
    <main className="overflow-x-clip">
      <PageHero
        image={aboutus}
        eyebrow="Who We Are"
        title="A legacy of"
        italicTitle="craft."
        description="From Morbi — the ceramic capital of India — Asios Global has built a reputation for delivering surfaces that endure. This is our story."
      />

      {/* 01 — The Company */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="absolute inset-0 tile-grid opacity-50 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
            <div className="lg:col-span-6 relative pb-10 pr-8 md:pb-16 md:pr-16">
              <div className="ticks">
                <ImageReveal
                  src={aboutimg}
                  alt="Asios Global office"
                  parallax={28}
                  className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] bg-sand-200"
                />
              </div>
              <Parallax offset={-34} className="absolute bottom-0 right-0 w-[42%] md:w-[38%]">
                <ImageReveal
                  src={detail}
                  alt="Asios surface detail"
                  direction="left"
                  delay={0.25}
                  className="aspect-[3/4] bg-sand-200 border-[6px] md:border-[10px] border-paper"
                />
              </Parallax>
              <Reveal
                delay={0.5}
                y={20}
                className="absolute -left-2 md:-left-6 top-8 md:top-12 bg-primary text-white px-5 py-4 md:px-7 md:py-5"
              >
                <span className="block display !text-white text-3xl md:text-[40px] leading-none">Morbi</span>
                <span className="block mono text-[10px] tracking-[0.22em] uppercase mt-2 text-white/80">
                  Gujarat · India
                </span>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                index="01"
                eyebrow="The Company"
                title={
                  <>
                    A legacy in the <em className="display-italic text-primary">export industry.</em>
                  </>
                }
              />
              <Reveal delay={0.15} className="mt-8 lede">
                Based in Morbi City since 2021, Asios Global has rapidly established itself as a leading export
                company in the building material industry. Specialising in porcelain tiles, bath ware, and
                decorative panels, we have built a reputation for delivering high-quality goods to clients
                worldwide.
              </Reveal>
              <Reveal delay={0.25} className="mt-5 text-[15px] md:text-[16px] text-sand-600 leading-[1.85]">
                Our extensive product range pairs innovative designs with durable materials — meeting the demands
                of modern architecture and considered interior design across residential and commercial markets.
              </Reveal>
              <Reveal delay={0.35} className="mt-10 flex flex-wrap items-center gap-8">
                <Magnetic>
                  <Link to="/product" className="btn-primary">
                    Explore Products
                  </Link>
                </Magnetic>
                <Link to="/catalogue" className="btn-link">
                  View E-Catalogue
                  <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Pull-quote */}
          <div className="mt-24 lg:mt-36 max-w-5xl mx-auto text-center">
            <LineDraw className="bg-primary !w-16 mx-auto mb-10" />
            <ScrollWords
              className="display display-lg"
              text="Elevate every detail. Discover the exquisite *stone,* *tiles,* *and* *bathware* collection."
            />
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="surface-dark grain relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="relative shell py-16 md:py-24">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10" stagger={0.1}>
            {stats.map((s, i) => (
              <StaggerItem key={s.label} className="h-full">
                <Spotlight className="group h-full px-5 py-8 md:px-9 md:py-12 border-b border-r border-white/10">
                  <span className="relative block mono text-[11px] tracking-[0.2em] text-white/35 mb-8 md:mb-12 group-hover:text-ember transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative display !text-white text-[40px] sm:text-5xl lg:text-[64px] leading-none mb-5">
                    <Counter value={s.value} />
                  </div>
                  <div className="relative eyebrow eyebrow-light !text-[10px]">{s.label}</div>
                  <div className="relative mt-2 text-[13px] text-white/50 leading-[1.6]">{s.note}</div>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 02 — Commitments + image mosaic */}
      <section className="section bg-bone relative">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  index="02"
                  eyebrow="Our Commitment"
                  title={
                    <>
                      Built on <em className="display-italic text-primary">excellence.</em>
                    </>
                  }
                />

                <Stagger className="mt-12 border-t border-ink/15" stagger={0.1}>
                  {commitments.map(({ index, title, desc, Icon }) => (
                    <StaggerItem
                      key={title}
                      className="group relative border-b border-ink/15 py-7 md:py-8 flex gap-5 md:gap-7"
                    >
                      <span className="absolute left-0 top-[-1px] h-px w-0 bg-primary transition-all duration-700 ease-editorial group-hover:w-full" />
                      <span className="shrink-0 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 border border-ink/20 transition-all duration-700 ease-editorial group-hover:border-primary group-hover:rotate-45">
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-ink transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-primary" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                          <h3 className="display text-[26px] md:text-[30px] leading-tight">{title}</h3>
                          <span className="mono text-[11px] tracking-[0.2em] text-sand-400 group-hover:text-primary transition-colors duration-500">
                            {index}
                          </span>
                        </div>
                        <p className="text-[14.5px] text-sand-600 leading-[1.8]">{desc}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <GridImages />
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Milestones */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-[560px] h-[560px] bg-primary/15 rounded-full blur-[160px] pointer-events-none" />

        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
            <SectionHeading
              light
              className="lg:col-span-8"
              index="03"
              eyebrow="Our Journey"
              title={
                <>
                  Milestones that <em className="display-italic text-ember">shaped us.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede lede-light">
              Five chapters in our story so far. Scroll to read each one.
            </Reveal>
          </div>

          <div ref={journeyRef} className="relative">
            {/* rail */}
            <div className="absolute top-0 bottom-0 left-[9px] lg:left-[33.333%] w-px bg-white/12">
              <motion.div className="absolute inset-0 bg-ember origin-top" style={{ scaleY: reduce ? 1 : fill }} />
            </div>

            {milestones.map((m, i) => (
              <Reveal
                key={m.year}
                amount={0.35}
                className="group relative grid lg:grid-cols-12 gap-x-8 gap-y-5 pl-10 lg:pl-0 py-10 md:py-14 border-t border-white/10 last:border-b"
              >
                {/* node */}
                <span className="absolute left-0 lg:left-[33.333%] lg:-translate-x-[9px] top-12 md:top-16 flex items-center justify-center w-[19px] h-[19px] bg-ink border border-ember rotate-45">
                  <span className="w-[7px] h-[7px] bg-ember transition-transform duration-500 ease-editorial group-hover:scale-[2.4]" />
                </span>

                <div className="lg:col-span-4 lg:pr-10">
                  <span className="block display text-[64px] sm:text-[72px] lg:text-[88px] leading-[0.85] text-outline-light transition-all duration-700 ease-editorial group-hover:!text-ember group-hover:[-webkit-text-stroke:0px]">
                    {m.year}
                  </span>
                </div>

                <div className="lg:col-span-8 lg:pl-16">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5">
                    <span className="mono text-[11px] tracking-[0.2em] uppercase text-ember">{m.chapter}</span>
                    <span className="block h-px w-8 bg-white/30" />
                    <span className="eyebrow eyebrow-light !text-[10px]">{m.keyword}</span>
                    <span className="hidden sm:inline ml-auto mono text-[11px] tracking-[0.2em] text-white/30">
                      {String(i + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="display !text-white text-[30px] md:text-[44px] leading-[1.08] mb-5 transition-transform duration-700 ease-editorial lg:group-hover:translate-x-3">
                    {m.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] text-white/65 leading-[1.85] max-w-2xl">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="relative mt-20 md:mt-28" y={40}>
          <ImgSlider />
        </Reveal>
      </section>

      {/* 04 — The Asios Way */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
            <SectionHeading
              className="lg:col-span-8"
              index="04"
              eyebrow="The Asios Way"
              title={
                <>
                  Five rules we <em className="display-italic text-primary">don&apos;t break.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede">
              The internal language we keep coming back to — when a quote is hard to make, when a deadline is
              tight, when something goes wrong on the line.
            </Reveal>
          </div>

          <Stagger className="border-t border-ink/15" stagger={0.08}>
            {principles.map((p) => (
              <StaggerItem
                key={p.index}
                className="group relative grid grid-cols-12 gap-x-4 gap-y-4 md:gap-x-8 py-8 md:py-12 border-b border-ink/15 overflow-hidden"
              >
                <span className="absolute inset-0 bg-bone origin-bottom scale-y-0 transition-transform duration-700 ease-editorial group-hover:scale-y-100" />
                <div className="relative col-span-2 md:col-span-1 md:pl-4">
                  <span className="display text-2xl md:text-3xl text-sand-400 group-hover:text-primary transition-colors duration-500">
                    {p.index}
                  </span>
                </div>
                <div className="relative col-span-10 md:col-span-7">
                  <h3 className="display text-[24px] md:text-[34px] lg:text-[40px] leading-[1.12] transition-transform duration-700 ease-editorial md:group-hover:translate-x-3">
                    {p.title}
                  </h3>
                </div>
                <div className="relative col-span-10 col-start-3 md:col-start-auto md:col-span-4 md:pl-4 md:pr-4 flex items-end">
                  <p className="display-italic text-[16px] md:text-[17px] text-sand-600 leading-[1.6]">{p.note}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 05 — Founder's note */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="absolute -top-24 right-0 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  index="05"
                  eyebrow="A Note From"
                  title={
                    <>
                      The <em className="display-italic text-primary">leadership.</em>
                    </>
                  }
                >
                  Personal correspondence from the desk of the founding team — read in the spirit in which it was
                  written.
                </SectionHeading>
              </div>
            </div>

            <Reveal className="lg:col-span-8" y={48}>
              <div className="ticks">
                <div className="relative bg-paper p-8 md:p-12 lg:p-16 border border-ink/10 overflow-hidden">
                  <span
                    className="absolute -top-8 right-4 md:right-10 display text-[180px] md:text-[260px] text-primary/15 leading-none pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    &rdquo;
                  </span>

                  <div className="relative">
                    <ScrollWords
                      className="display text-[26px] md:text-[34px] lg:text-[40px] leading-[1.3] mb-10 text-ink"
                      text="Ceramics is a slow craft. The clay needs time, the kiln needs patience, and the buyer — the right buyer — needs the same *honesty* over and over."
                    />
                    <p className="text-[15px] md:text-[16px] text-sand-600 leading-[1.85] mb-5">
                      When we set up shop in Morbi, the calculation was simple: build a name a family would want to
                      inherit. Not the loudest in the catalogue, not the cheapest in the quote. The most
                      trustworthy. The one a designer specifies twice without checking the brief.
                    </p>
                    <p className="text-[15px] md:text-[16px] text-sand-600 leading-[1.85] mb-10">
                      Eight years on, the work is the same. Show up early. Inspect twice. Answer the email before
                      the kettle boils. Ship what we&apos;d lay in our own homes. Repeat. We&apos;re grateful
                      you&apos;re here — read the rest of the site, and write to us when you&apos;re ready.
                    </p>

                    <LineDraw className="bg-ink/15" />
                    <div className="flex items-center gap-5 pt-7">
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        <span className="absolute inset-0 rounded-full border border-dashed border-primary/50 animate-spin-slow" />
                        <span className="display text-2xl text-primary">A</span>
                      </div>
                      <div>
                        <div className="display text-2xl">The Asios Team</div>
                        <div className="mono text-[11px] tracking-[0.22em] uppercase text-sand-500 mt-1">
                          Morbi · Gujarat · India
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — Certifications */}
      <Cerification index="06" />

      {/* 07 — Global footprint */}
      <GlobalFootprint index="07" />
    </main>
  );
};

export default AboutUS;
