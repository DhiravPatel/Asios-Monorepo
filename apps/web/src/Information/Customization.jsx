import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGrid, FiPenTool, FiTag, FiTruck } from "react-icons/fi";
import customization from "../assets/customization.png";
import customizationcover from "../assets/customizationcover.webp";
import studioImg from "../assets/product.webp";
import PageHero from "../PageHero";
import { ImageReveal, Reveal, SectionHeading, Spotlight, Stagger, StaggerItem } from "../motion";

const services = [
  {
    index: "01",
    Icon: FiPenTool,
    title: "Design Consultation",
    desc: "Our in-house team advises on schemes, layouts, and bespoke installations — helping you choose finishes that match the creative direction of the project.",
  },
  {
    index: "02",
    Icon: FiGrid,
    title: "Pattern & Format",
    desc: "Custom sizes, layouts, and pattern work for projects that demand a signature surface — beyond what's on the catalogue page.",
  },
  {
    index: "03",
    Icon: FiTag,
    title: "Private Label",
    desc: "Ship our quality under your brand. Packaging, marking, and documentation prepared to your specification.",
  },
  {
    index: "04",
    Icon: FiTruck,
    title: "End-to-End Order Handling",
    desc: "From order placement and manufacturing oversight to inspection and direct shipment — to your warehouse or fulfilment centre.",
  },
];

const Customization = () => {
  return (
    <main>
      <PageHero
        image={customizationcover}
        eyebrow="Bespoke"
        title="Customised to"
        italicTitle="your specification."
        description="From design tweaks to full private-label production — Asios partners with brands and specifiers who need more than off-the-shelf."
      />

      {/* 01 — Intro */}
      <section className="section bg-paper relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                index="01"
                eyebrow="Customised Products"
                title={
                  <>
                    Inspiration is <em className="display-italic text-primary">everywhere.</em>
                  </>
                }
              />
              <div className="mt-10 md:mt-14 ticks">
                <ImageReveal
                  src={studioImg}
                  alt="Interior finished in Asios surfaces"
                  direction="right"
                  parallax={28}
                  className="w-full aspect-[4/3] bg-sand-200"
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:pl-10 lg:pt-16">
              <Reveal className="lede mb-6">
                Asios offers advice and ideas for decorating every part of your home — indoors and
                outdoors. Our design and development team is driven by curiosity, and our
                catalogues exist to help you find the floor or wall covering best suited to your
                taste, with the latest design direction firmly in mind.
              </Reveal>
              <Reveal delay={0.1} className="lede">
                With considerable expertise, we transform what captures our imagination into truly
                unique tiles and ceramic products. Our in-house design team offers expert advice on
                schemes, layouts, and bespoke installations — so the right product can always meet
                your creative vision.
              </Reveal>
              <Reveal delay={0.2} className="mt-10 pt-6 border-t border-sand-300 flex gap-5">
                <span className="mono text-[10px] tracking-[0.2em] uppercase text-primary shrink-0 pt-1">Copyright</span>
                <p className="text-[13px] text-sand-600 leading-[1.75] italic">
                  Designs created in-house remain Asios &amp; brand-partner copyright. Designs
                  supplied by clients retain client copyright; the tile design elements developed in
                  production are exclusive to that order.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Capabilities */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="shell relative">
          <SectionHeading
            light
            index="02"
            eyebrow="What We Customise"
            className="mb-12 md:mb-16 max-w-4xl"
            title={
              <>
                Four ways we tailor <em className="display-italic text-ember">to your brief.</em>
              </>
            }
          />

          <Stagger className="grid md:grid-cols-2 border-t border-l border-white/10" stagger={0.08}>
            {services.map(({ index, Icon, title, desc }) => (
              <StaggerItem key={index} className="h-full">
                <Spotlight className="group h-full p-7 md:p-10 lg:p-12 border-b border-r border-white/10 flex flex-col">
                  <div className="relative flex items-start justify-between mb-10 md:mb-14">
                    <span className="flex items-center justify-center w-14 h-14 border border-white/20 transition-all duration-700 ease-editorial group-hover:border-ember group-hover:rotate-45">
                      <Icon className="w-6 h-6 text-white transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-ember" />
                    </span>
                    <span className="mono text-[11px] tracking-[0.2em] text-white/35 group-hover:text-ember transition-colors duration-500">
                      {index}
                    </span>
                  </div>
                  <h3 className="relative display !text-white text-[26px] md:text-[32px] leading-tight mb-3">{title}</h3>
                  <p className="relative text-[14.5px] text-white/60 leading-[1.8] max-w-xl group-hover:text-white/80 transition-colors duration-500">
                    {desc}
                  </p>
                  <span className="relative mt-auto pt-8 block">
                    <span className="block h-px w-8 bg-white/25 group-hover:w-full group-hover:bg-ember transition-all duration-700 ease-editorial" />
                  </span>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 03 — Private label */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <figure className="ticks bg-white border border-sand-200 shadow-soft p-4 sm:p-6 md:p-8">
                <ImageReveal
                  src={customization}
                  alt="Private label production"
                  direction="right"
                  className="w-full aspect-[1144/530] bg-white"
                  imgClassName="!object-contain"
                />
                <figcaption className="mt-4 pt-4 border-t border-sand-200 flex items-center justify-between gap-4 mono text-[10px] tracking-[0.18em] uppercase text-sand-500">
                  <span>Private label production</span>
                  <span className="text-primary">Fig. 01</span>
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                index="03"
                eyebrow="Private Label"
                size="display-md"
                title={
                  <>
                    Your brand on our <em className="display-italic text-primary">quality.</em>
                  </>
                }
              />
              <Reveal delay={0.15} className="mt-8 lede mb-5">
                Not sure where to start? Visit our design collection online — or arrange an
                in-depth visit to our corporate office in India. As a leading tiles exporter, we
                advise and inspire professionals and consumers on current interior trends and
                latest products from Asios and our brand partners across the globe.
              </Reveal>
              <Reveal delay={0.22} className="lede">
                Want a professional team to handle the entire process — placing the order, manufacturing
                oversight, inspection, and direct shipping from India, Italy, Spain, or China to
                your doorstep or fulfilment centre? Get in touch and we&apos;ll walk through the
                details.
              </Reveal>
              <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-8">
                <Link to="/contact" className="btn-primary">
                  Discuss a Project
                </Link>
                <Link to="/sample-request" className="btn-link">
                  Request Samples
                  <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Customization;
