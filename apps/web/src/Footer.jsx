import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiArrowUp, FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { motion } from "framer-motion";
import logo from "../src/assets/asios_logo.svg";
import { AppContext } from "./AppContext";
import { EASE, Reveal, SplitText, Stagger, StaggerItem } from "./motion";

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/product", label: "Products" },
  { to: "/catalogue", label: "E-Catalogue" },
  { to: "/export", label: "Export" },
  { to: "/contact", label: "Contact" },
];

const informationLinks = [
  { to: "/tiles-calculator", label: "Tiles Calculator" },
  { to: "/packing-details", label: "Packing Details" },
  { to: "/quality-assurance", label: "Quality Assurance" },
  { to: "/sample-request", label: "Sample Request" },
  { to: "/customization", label: "Customization" },
  { to: "/blog", label: "Blog" },
];

const socials = [
  { href: "https://www.facebook.com/asiosglobal?mibextid=ZbWKwL", label: "Facebook", Icon: FaFacebookF },
  { href: "https://www.linkedin.com/company/asios-global/", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://www.youtube.com/@asiosglobal?si=u7CNidRQInNnPMWS", label: "YouTube", Icon: FaYoutube },
];

const ctaActions = [
  { to: "/contact", index: "01", label: "Get a quote", note: "Send your specifications to the export desk." },
  { to: "/sample-request", index: "02", label: "Request a sample", note: "See and feel the surface before you order." },
  { to: "/catalogue", index: "03", label: "Browse e-catalogue", note: "Every collection, ready to view or download." },
];

const FooterLink = ({ to, children }) => (
  <Link to={to} className="group inline-flex items-center gap-2 text-[14px] text-white/65 hover:text-white transition-colors">
    <span className="block h-px w-0 bg-ember group-hover:w-4 transition-all duration-500 ease-editorial" />
    <span className="capitalize">{children}</span>
  </Link>
);

const Column = ({ title, children }) => (
  <StaggerItem>
    <span className="eyebrow eyebrow-light !text-white/45 mb-5">{title}</span>
    <ul className="flex flex-col gap-2.5">{children}</ul>
  </StaggerItem>
);

const Footer = () => {
  const { footerData } = useContext(AppContext);
  const categories = footerData || [];
  // Product detail pages carry their own inquiry band, so skip the closing CTA there.
  const { pathname } = useLocation();
  const showCta = !pathname.startsWith("/product-detail/");
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 tile-grid-light pointer-events-none opacity-70" />
      <div className="absolute bottom-0 left-1/4 w-[620px] h-[320px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Closing call to action */}
      {showCta && (
        <div className="relative bg-[#ddd5c5] text-ink border-t border-ink/10">
          <div className="absolute inset-0 tile-grid pointer-events-none opacity-70" />
          <div className="relative shell py-14 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-5">
              <Reveal y={14} className="flex items-center gap-4 mb-6">
                <span className="block h-px w-12 bg-primary" />
                <span className="eyebrow !text-ink/70">Start a conversation</span>
              </Reveal>
              <SplitText as="h2" className="display !text-ink display-md">
                Let&apos;s specify <em className="display-italic !text-primary">your next surface.</em>
              </SplitText>
              <Reveal delay={0.2} className="mt-5">
                <p className="text-[14.5px] leading-[1.8] text-ink/70 max-w-md">
                  Tell us the format, finish and destination port — our export desk replies within one
                  business day.
                </p>
              </Reveal>
            </div>

            <Stagger className="lg:col-span-7 grid sm:grid-cols-3 border border-ink/20 divide-y sm:divide-y-0 sm:divide-x divide-ink/20">
              {ctaActions.map(({ to, index, label, note }) => (
                <StaggerItem key={to}>
                  <Link
                    to={to}
                    className="group relative flex flex-col justify-between gap-10 h-full p-6 md:p-7 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-ink origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-editorial" />
                    <span className="relative flex items-center justify-between">
                      <span className="mono text-[11px] tracking-[0.2em] text-primary group-hover:text-ember transition-colors duration-500">
                        {index}
                      </span>
                      <FiArrowUpRight className="w-5 h-5 text-ink/60 group-hover:text-white group-hover:rotate-45 transition-all duration-500 ease-editorial" />
                    </span>
                    <span className="relative">
                      <span className="block display !text-ink group-hover:!text-white transition-colors duration-500 text-[24px] leading-[1.1]">{label}</span>
                      <span className="block mt-2 text-[13px] leading-[1.6] text-ink/65 group-hover:text-white/80 transition-colors duration-500">
                        {note}
                      </span>
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
        </div>
      )}

      {/* Link grid */}
      <div className="relative shell py-14 md:py-16">
        <Stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-x-8 gap-y-12">
          <StaggerItem className="col-span-2 md:col-span-3 lg:col-span-4">
            <Link to="/" className="inline-block">
              <img src={logo} alt="Asios Global" className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-6 text-[14.5px] leading-[1.8] text-white/60 max-w-sm">
              Crafted surfaces from Morbi, India — exported to 50+ markets across five continents.
            </p>
            <div className="flex items-center gap-2.5 mt-7">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group relative w-11 h-11 inline-flex items-center justify-center border border-white/20 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-editorial" />
                  <Icon className="relative w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </StaggerItem>

          <div className="lg:col-span-2">
            <Column title="Explore">
              {exploreLinks.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>{l.label}</FooterLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title="Information">
              {informationLinks.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>{l.label}</FooterLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title="Collections">
              {categories.length > 0 ? (
                categories.slice(0, 6).map((item) => (
                  <li key={item._id}>
                    <FooterLink to={`/main-product/${item._id}`}>{item.category}</FooterLink>
                  </li>
                ))
              ) : (
                <li className="text-[14px] text-white/35">Loading…</li>
              )}
            </Column>
          </div>

          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <StaggerItem>
              <span className="eyebrow eyebrow-light !text-white/45 mb-5">Reach us</span>
              <div className="flex flex-col gap-4 text-[14px] text-white/65">
                <a
                  href="https://www.google.com/maps/place/ASIOS+GLOBAL/@22.8141528,70.8669576,17z"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors leading-relaxed"
                >
                  <FiMapPin className="w-4 h-4 mt-1 shrink-0 text-ember" />
                  <span>Latest Ceramic Zone, B/H Ishan Ceramic Zone 8-A, Morbi, Gujarat 363642</span>
                </a>
                <a href="mailto:info@asios.in" className="flex items-center gap-3 hover:text-white transition-colors">
                  <FiMail className="w-4 h-4 shrink-0 text-ember" />
                  info@asios.in
                </a>
                <div className="flex items-start gap-3">
                  <FiPhone className="w-4 h-4 mt-1 shrink-0 text-ember" />
                  <div className="flex flex-col gap-1.5">
                    <a href="tel:9409000751" className="whitespace-nowrap hover:text-white transition-colors">
                      +91 9409000751 <span className="text-white/35">/ Export</span>
                    </a>
                    <a href="tel:9327624243" className="whitespace-nowrap hover:text-white transition-colors">
                      +91 9327624243 <span className="text-white/35">/ Domestic</span>
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </div>
        </Stagger>
      </div>

      {/* Bottom strip */}
      <div className="relative shell py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row md:items-center gap-1.5 md:gap-6">
          <span className="text-[12px] text-white/50">
            © {new Date().getFullYear()} Asios Global. All rights reserved.
          </span>
          <span className="mono text-[10px] tracking-[0.2em] uppercase text-white/35">
            Crafted in Morbi · Shipped worldwide
          </span>
        </div>
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="group inline-flex items-center gap-3 mono text-[10.5px] tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
        >
          Back to top
          <span className="relative w-9 h-9 inline-flex items-center justify-center border border-white/25 overflow-hidden">
            <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-editorial" />
            <FiArrowUp className="relative w-3.5 h-3.5" />
          </span>
        </motion.button>
      </div>
      {/* Full-width wordmark, cropped by the page edge */}
      <div
        className="relative overflow-hidden select-none pointer-events-none h-[13.5vw] lg:h-[16.8vw] border-t border-white/10"
        aria-hidden="true"
      >
        <motion.div
          className="flex justify-center whitespace-nowrap display leading-[0.8] text-[17.5vw] lg:text-[21.8vw] tracking-[-0.045em] pt-[1.6vw] lg:pt-[2vw]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.045 } } }}
        >
          {"Asios Global".split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block !text-white/[0.24]"
              variants={{
                hidden: { y: "70%", opacity: 0 },
                visible: { y: "0%", opacity: 1, transition: { duration: 1.1, ease: EASE } },
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/0 via-ink/40 to-ink" />
      </div>
    </footer>
  );
};

export default Footer;
