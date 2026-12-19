/* eslint-disable react/prop-types */
import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiDownload, FiEye, FiArrowUpRight, FiPlus, FiCheck } from "react-icons/fi";
import banner from "../assets/catelogue-bg.webp";
import Category from "./Category";
import { useGetAllCatalogue } from "../hooks/Catalogue/CatalogueHook";
import PageHero from "../PageHero";
import SkeletonLoader from "../SkeletonLoader";
import { cldCard, cldHero } from "../utils/cloudinary";
import {
  EASE,
  ImageReveal,
  Magnetic,
  Marquee,
  Reveal,
  SectionHeading,
  Spotlight,
  Stagger,
  StaggerItem,
} from "../motion";

const SKELETON_COUNT = 8;

const insidePoints = [
  {
    index: "01",
    title: "Curated Designs",
    desc: "Every active SKU photographed in context — colour, finish, scale shown the way a designer would specify it.",
  },
  {
    index: "02",
    title: "Technical Specifications",
    desc: "Dimensions, thickness, surface, suitable applications, and water absorption for each format.",
  },
  {
    index: "03",
    title: "Installation Guidance",
    desc: "Pattern recommendations, joint widths, expansion notes, and movement advice — the way we install on our floor.",
  },
  {
    index: "04",
    title: "Care & Maintenance",
    desc: "Cleaning protocols, sealant guidance, and wear expectations across residential and commercial use.",
  },
];

const faqs = [
  {
    q: "Is the catalogue free to download?",
    a: "Always. All PDFs on this page are free, no signup required. Click a cover to view, or use the download icon to save a copy.",
  },
  {
    q: "How often is the catalogue updated?",
    a: "We refresh active editions quarterly with new finishes and formats, and publish a major revision annually. The cover year reflects the most recent revision.",
  },
  {
    q: "Can I request a printed copy?",
    a: "Yes. We ship printed catalogues to architects, designers, and serious buyers worldwide. Request via the form below or our Contact page — please include your shipping address.",
  },
  {
    q: "Do you have catalogues in other languages?",
    a: "English editions are available now. Arabic, Spanish, and French translations of our flagship volumes are in production — please ask about availability for your market.",
  },
  {
    q: "Are prices listed inside the catalogue?",
    a: "No. Pricing depends on quantity, format, finish, and destination port. Send us your specifications via the Contact page for an indicative quote within one business day.",
  },
  {
    q: "Can I get a customised catalogue under my brand?",
    a: "Yes — private-label catalogues are available for partners running their own showrooms or distribution. See our Customization page for the full scope.",
  },
];

const subName = (c) => c?.cataloguesubcategory?.cataloguesubcategory || "";
const catName = (c) => c?.cataloguecategory?.cataloguecategory || "";

const Catelogue = () => {
  const { data: allCatalogues, loading } = useGetAllCatalogue();
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);

  const featured = useMemo(
    () => (allCatalogues && allCatalogues.length > 0 ? allCatalogues[0] : null),
    [allCatalogues]
  );

  // Stable callback: <Category> reports the selected sub-category ids.
  const fetchCataloguesBySubcategory = useCallback((ids) => setSelectedSubcategoryIds(ids), []);

  const catalogues = useMemo(() => {
    if (!allCatalogues) return [];
    if (selectedSubcategoryIds.length === 0) return allCatalogues;
    return allCatalogues.filter((c) => {
      const subId = c.cataloguesubcategory?._id || c.cataloguesubcategory;
      return selectedSubcategoryIds.includes(String(subId));
    });
  }, [allCatalogues, selectedSubcategoryIds]);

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

  const handleView = (link) => window.open(link, "_blank");

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? -1 : i);

  return (
    <main className="bg-paper">
      <PageHero
        image={banner}
        eyebrow="E-Catalogue"
        title="The Asios"
        italicTitle="library."
        description="Detailed product brochures organised by collection. Free to download, free to share, updated quarterly."
        height="medium"
      />

      {/* Running band of the titles on the shelf */}
      {allCatalogues && allCatalogues.length > 0 && (
        <div className="bg-ink border-t border-white/10 py-5 overflow-hidden">
          <Marquee duration={46} gap="2.75rem">
            {allCatalogues.map((c, i) => (
              <span key={c._id || i} className="flex items-center gap-11 shrink-0">
                <span className="display text-[22px] md:text-[26px] !text-white/85 whitespace-nowrap capitalize">
                  {c.name}
                </span>
                <span className="w-1.5 h-1.5 bg-ember rotate-45 shrink-0" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      )}

      {/* FEATURED — latest edition spread */}
      {featured && (
        <section className="section bg-paper relative overflow-hidden">
          <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
          <div className="relative shell">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              {/* Cover */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <button
                  type="button"
                  onClick={() => handleView(featured.link)}
                  aria-label={`View ${featured.name}`}
                  data-cursor="View"
                  className="group relative block w-full max-w-[560px] mx-auto text-left"
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute -bottom-5 -left-5 w-2/5 h-2/5 bg-primary hidden md:block"
                    initial={{ opacity: 0, x: 24, y: -24 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
                  />
                  <div className="ticks">
                    <ImageReveal
                      src={cldHero(featured.image)}
                      alt={featured.name}
                      parallax={20}
                      className="aspect-[4/5] bg-bone"
                      imgClassName="transition-transform duration-[1500ms] ease-editorial group-hover:scale-[1.05]"
                    >
                      <span className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-700" />
                      <span className="absolute left-5 bottom-5 inline-flex items-center gap-2 bg-white text-ink mono text-[10px] tracking-[0.2em] uppercase px-4 py-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-editorial">
                        <FiEye className="w-3.5 h-3.5" /> Open PDF
                      </span>
                    </ImageReveal>
                  </div>
                </button>
              </div>

              {/* Copy */}
              <div className="lg:col-span-6 order-1 lg:order-2">
                <SectionHeading
                  index="01"
                  eyebrow="Spotlight"
                  size="display-md"
                  title={<span className="capitalize">{featured.name}</span>}
                />

                <Reveal delay={0.15} className="flex flex-wrap items-center gap-3 mt-7">
                  <span className="inline-flex items-center mono text-[10px] tracking-[0.2em] uppercase text-white bg-primary px-3 py-2">
                    Latest Edition
                  </span>
                  <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500">
                    Vol. 01 · 2026 Edition
                  </span>
                </Reveal>

                <Reveal delay={0.2} className="lede mt-7 max-w-xl">
                  Our most recent volume — every active SKU photographed, specified, and laid out
                  in the way a designer would actually use it. Updated quarterly with new finishes
                  and formats as they arrive on our floor.
                </Reveal>

                <Stagger as="ul" className="mt-8 border-t border-ink/10" stagger={0.1} delay={0.2}>
                  {[
                    "High-resolution PDF · ready for print or screen",
                    "Free to download · no signup required",
                    "Printed copy available on request",
                  ].map((line) => (
                    <StaggerItem
                      as="li"
                      key={line}
                      y={16}
                      className="flex items-center gap-4 py-4 border-b border-ink/10 text-[14px] text-sand-700"
                    >
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-primary/40 text-primary shrink-0">
                        <FiCheck className="w-3 h-3" />
                      </span>
                      {line}
                    </StaggerItem>
                  ))}
                </Stagger>

                <Reveal delay={0.3} className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-10">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => handleDownload(featured.link)}
                      className="btn-primary btn-primary--red"
                    >
                      <FiDownload className="w-3.5 h-3.5" />
                      Download PDF
                    </button>
                  </Magnetic>
                  <button type="button" onClick={() => handleView(featured.link)} className="btn-link">
                    Preview Online
                    <FiEye className="arrow w-4 h-4" />
                  </button>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* WHAT'S INSIDE */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -left-20 w-[560px] h-[460px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
            <SectionHeading
              light
              className="lg:col-span-8"
              index="02"
              eyebrow="What's Inside"
              title={
                <>
                  More than <em className="display-italic text-ember">just photos.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 lede lede-light">
              Each Asios catalogue is structured the way a specifier reads — design first,
              technical detail next, installation and care after.
            </Reveal>
          </div>

          <Stagger className="grid lg:grid-cols-4 md:grid-cols-2 border-t border-l border-white/10" stagger={0.09}>
            {insidePoints.map((p) => (
              <StaggerItem key={p.index}>
                <Spotlight className="group h-full p-8 md:p-10 border-b border-r border-white/10 min-h-[300px] flex flex-col">
                  <span className="relative display text-[64px] leading-none text-outline-light transition-colors duration-700 group-hover:text-ember">
                    {p.index}
                  </span>
                  <h3 className="relative display !text-white text-[26px] md:text-[28px] leading-tight mt-10 mb-3">
                    {p.title}
                  </h3>
                  <p className="relative text-[14.5px] text-white/60 leading-[1.8] group-hover:text-white/80 transition-colors duration-500">
                    {p.desc}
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

      {/* CATALOGUE GRID */}
      <section className="section bg-paper">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
            <SectionHeading
              className="lg:col-span-8"
              index="03"
              eyebrow="All Editions"
              title={
                <>
                  <span className="tabular-nums">{catalogues.length}</span>{" "}
                  {catalogues.length === 1 ? "title" : "titles"}{" "}
                  <em className="display-italic text-primary">available.</em>
                </>
              }
            />
            <Reveal
              delay={0.2}
              className="lg:col-span-4 lg:text-right mono text-[11px] tracking-[0.2em] uppercase text-sand-500"
            >
              Updated 2026
            </Reveal>
          </div>

          <Reveal className="pb-8 mb-10 md:mb-12 border-b border-ink/10">
            <Category onSelectSubcategory={fetchCataloguesBySubcategory} />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-12 md:gap-y-14">
            {loading ? (
              Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <div key={`skeleton-${i}`}>
                  <div className="aspect-[3/4]">
                    <SkeletonLoader width="100%" height="100%" borderRadius="0" />
                  </div>
                  <div className="mt-5">
                    <SkeletonLoader width="35%" height="10px" />
                  </div>
                  <div className="mt-3">
                    <SkeletonLoader width="70%" height="20px" />
                  </div>
                </div>
              ))
            ) : catalogues.length > 0 ? (
              <AnimatePresence mode="popLayout" initial={false}>
                {catalogues.map((item, i) => (
                  <motion.article
                    key={item._id || item.id || i}
                    layout
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.85,
                      delay: (i % 4) * 0.07,
                      ease: EASE,
                      layout: { duration: 0.6, ease: EASE },
                    }}
                    className="group flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => handleView(item.link)}
                      aria-label={`View ${item.name} catalogue`}
                      data-cursor="View"
                      className="media relative block aspect-[3/4] w-full cursor-pointer text-left"
                    >
                      <img src={cldCard(item.image)} alt={item.name} loading="lazy" decoding="async" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      <span className="absolute left-4 right-4 bottom-4 flex items-center justify-between text-white mono text-[10px] tracking-[0.2em] uppercase translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-editorial">
                        Open PDF
                        <FiArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        {(subName(item) || catName(item)) && (
                          <span className="block mono text-[10px] tracking-[0.2em] uppercase text-sand-500 mb-2 truncate">
                            {String(i + 1).padStart(2, "0")} — {catName(item) || subName(item)}
                          </span>
                        )}
                        <h3 className="display text-[22px] md:text-[24px] leading-tight capitalize transition-colors duration-500 group-hover:text-primary">
                          {item.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleView(item.link)}
                          aria-label={`View ${item.name}`}
                          className="btn-round !w-10 !h-10"
                        >
                          <FiEye className="w-[15px] h-[15px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload(item.link)}
                          aria-label={`Download ${item.name}`}
                          className="btn-round !w-10 !h-10 hover:!bg-primary hover:!border-primary"
                        >
                          <FiDownload className="w-[15px] h-[15px]" />
                        </button>
                      </div>
                    </div>
                    <span className="mt-5 block h-px w-full bg-ink/10 relative overflow-hidden">
                      <span className="absolute inset-0 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-editorial" />
                    </span>
                  </motion.article>
                ))}
              </AnimatePresence>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="col-span-full text-center py-24 border border-dashed border-ink/20"
              >
                <p className="display text-2xl mb-2">Nothing on this shelf.</p>
                <p className="text-sand-500 text-[15px]">No catalogues match the selected filter.</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* PRINT EDITION CTA */}
      <section className="section surface-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 tile-grid-light opacity-50" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
          <div className="absolute -top-32 left-1/4 w-[640px] h-[360px] bg-primary/20 rounded-full blur-[150px]" />
          <div className="absolute -bottom-40 -right-20 w-[520px] h-[380px] bg-primary/15 rounded-full blur-[150px]" />
        </div>

        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                light
                index="04"
                eyebrow="Print Edition"
                size="display-xl"
                title={
                  <>
                    Prefer it in <em className="display-italic text-ember">your hands?</em>
                  </>
                }
              />
              <Reveal delay={0.2} className="lede lede-light max-w-xl mt-8">
                We ship printed catalogues to architects, designers, and specifiers anywhere in
                the world. Heavy paper, sewn binding — the kind of thing that sits on a sample
                table without curling.
              </Reveal>
              <Reveal delay={0.28} className="text-[14px] text-white/50 leading-[1.85] max-w-xl mt-4">
                Free for established partners. Indicative shipping cost for first-time requests,
                refundable against the first commercial order.
              </Reveal>
            </div>

            <Reveal delay={0.3} className="lg:col-span-4 flex flex-col gap-7 items-start lg:items-end">
              <Magnetic>
                <Link to="/contact" className="btn-primary btn-primary--invert">
                  Request a Printed Copy
                </Link>
              </Magnetic>
              <Link to="/sample-request" className="btn-link btn-link--light">
                Request a Sample
                <FiArrowUpRight className="arrow w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-bone">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  index="05"
                  eyebrow="Questions"
                  size="display-md"
                  title={
                    <>
                      Things people <br />
                      <em className="display-italic text-primary">ask us.</em>
                    </>
                  }
                >
                  The honest answers to the questions that come up before someone downloads.
                  Anything missing? Write to us.
                </SectionHeading>
                <Reveal delay={0.3} className="mt-8">
                  <Link to="/contact" className="btn-link">
                    Ask a Different Question
                    <FiArrowUpRight className="arrow w-4 h-4" />
                  </Link>
                </Reveal>
              </div>
            </div>

            <Stagger className="lg:col-span-8 border-t border-ink/15" stagger={0.07}>
              {faqs.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <StaggerItem key={item.q} y={20} className="border-b border-ink/15">
                    <button
                      type="button"
                      onClick={() => toggleFaq(i)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start gap-5 md:gap-8 py-7 group"
                    >
                      <span
                        className={`mono text-[11px] tracking-[0.2em] pt-2 shrink-0 transition-colors duration-500 ${
                          isOpen ? "text-primary" : "text-sand-400"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`display flex-1 text-[21px] md:text-[26px] leading-tight transition-colors duration-500 group-hover:text-primary ${
                          isOpen ? "!text-primary" : ""
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`shrink-0 w-10 h-10 rounded-full inline-flex items-center justify-center border transition-all duration-500 ease-editorial ${
                          isOpen
                            ? "bg-primary border-primary text-white rotate-[135deg]"
                            : "border-ink/25 text-ink group-hover:bg-ink group-hover:border-ink group-hover:text-white"
                        }`}
                      >
                        <FiPlus className="w-4 h-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="text-[15px] text-sand-600 leading-[1.85] pb-8 pl-[38px] md:pl-[52px] pr-12 md:pr-16 max-w-3xl">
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

export default Catelogue;
