import { useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiChevronDown, FiMail, FiPhone } from "react-icons/fi";
import logo from "../src/assets/asios_logo.svg";
import { AppContext } from "./AppContext";
import { cldCard } from "./utils/cloudinary";
import { EASE, EXPO } from "./motion";

const informationLinks = [
  { to: "/tiles-calculator", label: "Tiles Calculator", note: "Estimate boxes for any room" },
  { to: "/packing-details", label: "Packing Details", note: "Box, pallet and container loads" },
  { to: "/quality-assurance", label: "Quality Assurance", note: "Inspection at every stage" },
  { to: "/sample-request", label: "Sample Request", note: "Touch the surface first" },
  { to: "/customization", label: "Customization", note: "Your brand, your specification" },
  { to: "/blog", label: "Blog", note: "Notes from the factory floor" },
];

const NavX = ({ to, label, end, chevron, open, as = "link", onClick }) => {
  const inner = (
    <>
      <span className="nav-x__label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      {chevron && (
        <FiChevronDown
          className={`w-3 h-3 transition-transform duration-500 ease-editorial ${open ? "rotate-180" : ""}`}
        />
      )}
    </>
  );
  if (as === "button") {
    return (
      <button type="button" className={`nav-x ${open ? "is-active" : ""}`} aria-expanded={open} onClick={onClick}>
        {inner}
      </button>
    );
  }
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `nav-x ${isActive || open ? "is-active" : ""}`}>
      {inner}
    </NavLink>
  );
};

const Header = () => {
  const { footerData } = useContext(AppContext);
  const categories = footerData || [];
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const [menu, setMenu] = useState(null); // 'products' | 'info' | null
  const [activeCat, setActiveCat] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hasHero, setHasHero] = useState(location.pathname === "/");
  const lastY = useRef(0);
  const closeTimer = useRef(null);

  // Pages that open with a dark full-bleed hero mark it with [data-hero-dark];
  // the header then floats over it in white until the visitor scrolls.
  useLayoutEffect(() => {
    setHasHero(!!document.querySelector("[data-hero-dark]"));
    setMobileOpen(false);
    setMobileSection(null);
    setMenu(null);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide on the way down, return on the way up
      if (y > 420 && y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6 || y < 420) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMenu = (name) => {
    clearTimeout(closeTimer.current);
    setMenu(name);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  };

  const overlay = hasHero && !scrolled && !menu && !mobileOpen;
  const tone = overlay || mobileOpen ? "text-white" : "text-ink";
  const previewCat = categories[activeCat] || categories[0];

  return (
    <>
      <motion.header
        className={`fixed top-0 inset-x-0 z-50 ${overlay ? "is-overlay" : ""}`}
        initial={{ y: -120 }}
        animate={{ y: hidden && !menu && !mobileOpen ? "-100%" : 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        onMouseLeave={scheduleClose}
      >
        {/* Main bar */}
        <div
          className={`relative transition-[background-color,border-color,backdrop-filter] duration-500 ease-editorial border-b ${
            mobileOpen
              ? "bg-ink border-white/10"
              : overlay
              ? "bg-transparent border-white/15"
              : "bg-white border-ink/10"
          }`}
        >
          {/* legibility veil over photography */}
          <div
            className={`absolute inset-x-0 top-0 h-[160%] pointer-events-none bg-gradient-to-b from-black/55 to-transparent transition-opacity duration-500 ${
              overlay ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className={`relative shell flex items-center justify-between h-[68px] md:h-[78px] ${tone}`}>
            {/* Logo */}
            <Link to="/" aria-label="Asios Global — home" className="relative block shrink-0">
              <img
                src={logo}
                alt="Asios Global"
                className={`h-8 md:h-10 w-auto transition-[filter] duration-500 ${
                  overlay || mobileOpen ? "brightness-0 invert" : ""
                }`}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-11" aria-label="Primary">
              <NavX to="/" end label="Home" />
              <NavX to="/about" label="About" />
              <div onMouseEnter={() => openMenu("products")} onFocus={() => openMenu("products")}>
                <NavX to="/product" label="Products" chevron open={menu === "products"} />
              </div>
              <div onMouseEnter={() => openMenu("info")} onFocus={() => openMenu("info")}>
                <NavX
                  as="button"
                  label="Information"
                  chevron
                  open={menu === "info"}
                  onClick={() => setMenu((m) => (m === "info" ? null : "info"))}
                />
              </div>
              <div onMouseEnter={scheduleClose}>
                <NavX to="/export" label="Export" />
              </div>
              <NavX to="/catalogue" label="E-Catalogue" />
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className={`hidden sm:inline-flex btn-primary !py-3 !px-5 !text-[11px] ${
                  overlay ? "btn-primary--outline-light" : mobileOpen ? "btn-primary--red" : ""
                }`}
              >
                Get a Quote <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden relative w-11 h-11 -mr-2 flex items-center justify-center"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <span className="relative block w-6 h-3.5">
                  <span
                    className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-editorial ${
                      mobileOpen ? "top-1/2 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-px bg-current transition-all duration-500 ease-editorial ${
                      mobileOpen ? "top-1/2 w-full -rotate-45" : "bottom-0 w-2/3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Desktop mega panels */}
          <AnimatePresence>
            {menu && (
              <motion.div
                key={menu}
                className="hidden lg:block absolute inset-x-0 top-full bg-white border-b border-ink/10 shadow-lift overflow-hidden"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.35, ease: EASE } }}
                transition={{ duration: 0.65, ease: EXPO }}
                onMouseEnter={() => openMenu(menu)}
              >
                {menu === "products" ? (
                  <div className="shell py-10 grid grid-cols-12 gap-10">
                    <div className="col-span-7">
                      <span className="eyebrow mb-5">Collections</span>
                      <ul className="border-t border-ink/10">
                        {categories.length > 0 ? (
                          categories.map((item, i) => (
                            <motion.li
                              key={item._id}
                              initial={{ opacity: 0, y: 14 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.6, delay: 0.12 + i * 0.045, ease: EASE }}
                            >
                              <Link
                                to={`/main-product/${item._id}`}
                                onMouseEnter={() => setActiveCat(i)}
                                onFocus={() => setActiveCat(i)}
                                className="group flex items-center gap-5 py-3.5 border-b border-ink/10"
                              >
                                <span className="mono text-[10px] tracking-[0.18em] text-sand-400 group-hover:text-primary transition-colors">
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                                <span className="display text-[26px] xl:text-[30px] capitalize transition-all duration-500 ease-editorial group-hover:translate-x-2 group-hover:text-primary">
                                  {item.category}
                                </span>
                                <FiArrowUpRight className="ml-auto w-5 h-5 text-primary opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-editorial" />
                              </Link>
                            </motion.li>
                          ))
                        ) : (
                          <li className="py-4 text-[13px] text-sand-400">Loading collections…</li>
                        )}
                      </ul>
                      <Link to="/product" className="btn-link mt-7">
                        View all products <FiArrowUpRight className="arrow w-4 h-4" />
                      </Link>
                    </div>

                    <div className="col-span-5">
                      <div className="relative h-full min-h-[320px] overflow-hidden bg-sand-200">
                        <AnimatePresence mode="popLayout">
                          {previewCat && (
                            <motion.img
                              key={previewCat._id}
                              src={cldCard(previewCat.image)}
                              alt=""
                              className="absolute inset-0 w-full h-full object-cover"
                              initial={{ opacity: 0, scale: 1.12 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.9, ease: EASE }}
                            />
                          )}
                        </AnimatePresence>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute left-6 bottom-5 right-6 flex items-end justify-between text-white">
                          <span className="display !text-white text-2xl capitalize">{previewCat?.category}</span>
                          <span className="mono text-[10px] tracking-[0.2em] uppercase text-white/70">Asios Global</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="shell py-10 grid grid-cols-12 gap-10">
                    <div className="col-span-4">
                      <span className="eyebrow mb-5">Information</span>
                      <p className="display text-[34px] leading-[1.05] max-w-xs">
                        Everything a buyer asks <em className="display-italic text-primary">before the order.</em>
                      </p>
                    </div>
                    <ul className="col-span-8 grid grid-cols-2 gap-x-10 border-t border-ink/10">
                      {informationLinks.map((link, i) => (
                        <motion.li
                          key={link.to}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.1 + i * 0.045, ease: EASE }}
                        >
                          <Link to={link.to} className="group flex items-center gap-4 py-4 border-b border-ink/10">
                            <span>
                              <span className="block text-[15px] font-semibold text-ink group-hover:text-primary transition-colors">
                                {link.label}
                              </span>
                              <span className="block text-[12.5px] text-sand-500 mt-0.5">{link.note}</span>
                            </span>
                            <FiArrowUpRight className="ml-auto w-4 h-4 text-sand-400 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500 ease-editorial" />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile full-screen menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile"
              className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-68px)] md:h-[calc(100dvh-78px)] bg-ink text-white overflow-y-auto tile-grid-light"
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.45, ease: EASE } }}
              transition={{ duration: 0.75, ease: EXPO }}
            >
              <nav className="shell pt-6 pb-10 flex flex-col min-h-full" aria-label="Mobile">
                <ul className="flex flex-col">
                  {[
                    { to: "/", label: "Home" },
                    { to: "/about", label: "About" },
                    { key: "products", label: "Products" },
                    { key: "info", label: "Information" },
                    { to: "/export", label: "Export" },
                    { to: "/catalogue", label: "E-Catalogue" },
                    { to: "/contact", label: "Contact" },
                  ].map((item, i) => (
                    <motion.li
                      key={item.label}
                      className="border-b border-white/10"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.18 + i * 0.06, ease: EASE }}
                    >
                      {item.to ? (
                        <NavLink
                          to={item.to}
                          end={item.to === "/"}
                          className={({ isActive }) =>
                            `flex items-baseline gap-4 py-4 display !text-white text-[34px] ${
                              isActive ? "!text-ember italic" : ""
                            }`
                          }
                        >
                          <span className="mono text-[10px] tracking-[0.2em] text-white/40 not-italic">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </NavLink>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setMobileSection((s) => (s === item.key ? null : item.key))}
                            className="w-full flex items-baseline gap-4 py-4 display !text-white text-[34px] text-left"
                            aria-expanded={mobileSection === item.key}
                          >
                            <span className="mono text-[10px] tracking-[0.2em] text-white/40">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {item.label}
                            <FiChevronDown
                              className={`ml-auto self-center w-5 h-5 text-white/60 transition-transform duration-500 ${
                                mobileSection === item.key ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {mobileSection === item.key && (
                              <motion.ul
                                className="overflow-hidden pl-9"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: EASE }}
                              >
                                {item.key === "products" ? (
                                  <>
                                    {categories.map((c) => (
                                      <li key={c._id}>
                                        <Link
                                          to={`/main-product/${c._id}`}
                                          className="block py-2.5 text-[15px] text-white/75 capitalize"
                                        >
                                          {c.category}
                                        </Link>
                                      </li>
                                    ))}
                                    <li>
                                      <Link to="/product" className="block pt-2.5 pb-5 text-[13px] text-ember">
                                        View all products →
                                      </Link>
                                    </li>
                                  </>
                                ) : (
                                  informationLinks.map((l, idx) => (
                                    <li key={l.to}>
                                      <Link
                                        to={l.to}
                                        className={`block py-2.5 text-[15px] text-white/75 ${
                                          idx === informationLinks.length - 1 ? "pb-5" : ""
                                        }`}
                                      >
                                        {l.label}
                                      </Link>
                                    </li>
                                  ))
                                )}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  className="mt-auto pt-10 flex flex-col gap-3 text-[13px] text-white/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <a href="mailto:info@asios.in" className="inline-flex items-center gap-3">
                    <FiMail className="w-4 h-4 text-ember" /> info@asios.in
                  </a>
                  <a href="tel:9409000751" className="inline-flex items-center gap-3">
                    <FiPhone className="w-4 h-4 text-ember" /> +91 9409000751
                  </a>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Pages without a dark hero start below the fixed header */}
      {!hasHero && <div aria-hidden="true" className="h-[68px] md:h-[78px]" />}
    </>
  );
};

export default Header;
