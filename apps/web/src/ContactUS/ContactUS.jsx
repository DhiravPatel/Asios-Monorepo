import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import heroImg from "../assets/product.webp";
import { useSendInquiryEmail, useAddInquiry } from "../hooks/Inquiry/InquiryHook";
import PageHero from "../PageHero";
import { EASE, Magnetic, Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";

const MAP_LINK = "https://maps.app.goo.gl/prVMzFBLSudXRiLd9";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/asiosglobal?mibextid=ZbWKwL", Icon: FaFacebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/asios-global/", Icon: FaLinkedin },
  { label: "YouTube", href: "https://www.youtube.com/@asiosglobal?si=u7CNidRQInNnPMWS", Icon: FaYoutube },
];


const IconBox = ({ Icon }) => (
  <span className="relative flex items-center justify-center w-12 h-12 shrink-0 border border-ink/20 transition-all duration-700 ease-editorial group-hover:border-primary group-hover:rotate-45">
    <Icon className="w-[18px] h-[18px] text-primary transition-transform duration-700 ease-editorial group-hover:-rotate-45" />
  </span>
);

const ContactUS = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { mutate: sendEmail, loading: sendingEmail } = useSendInquiryEmail();
  const { mutate: addInquiry, loading: addingInquiry } = useAddInquiry();
  const loading = sendingEmail || addingInquiry;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    let anyOk = false;
    try {
      const result = await sendEmail(formData);
      if (result?.success) anyOk = true;
    } catch {
      // swallow; we still try to persist below
    }
    try {
      await addInquiry(formData);
      anyOk = true;
    } catch {
      // handled below
    }

    if (anyOk) {
      setSuccess("Thank you — your inquiry has been received. We'll be in touch shortly.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      setError("We couldn't submit your inquiry. Please try again or email us directly.");
    }
  };

  return (
    <main className="bg-paper overflow-x-clip">
      <PageHero
        image={heroImg}
        height="medium"
        eyebrow="Contact"
        title="Let's begin a"
        italicTitle="conversation."
        description="Whether you're sourcing for a single project or building a long-term supply relationship — write to us. Our export desk responds within one business day."
      >
        <a
          href="mailto:info@asios.in"
          className="group inline-flex items-center gap-3 mono text-[11px] tracking-[0.2em] uppercase text-white/75 hover:text-white transition-colors duration-500"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-ember animate-ping opacity-70" />
            <span className="relative w-2 h-2 rounded-full bg-ember" />
          </span>
          info@asios.in
          <FiArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </PageHero>

      {/* [01] Details + form */}
      <section className="section bg-paper relative">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Details */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Reach Us Directly"
                size="display-md"
                title={
                  <>
                    Speak to the <br />
                    <em className="display-italic text-primary">Asios team.</em>
                  </>
                }
              />

              <Stagger className="mt-10 border-t border-ink/15" stagger={0.1}>
                <StaggerItem y={22} className="group py-6 md:py-7 border-b border-ink/15 flex items-start gap-5">
                  <IconBox Icon={FiPhone} />
                  <div className="flex-1 min-w-0">
                    <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Phone</span>
                    <div className="mt-2 flex flex-col gap-1.5">
                      <a
                        href="tel:9409000751"
                        className="display text-[22px] md:text-[26px] leading-tight hover:text-primary transition-colors duration-500"
                      >
                        +91 9409000751{" "}
                        <span className="mono text-[10.5px] tracking-[0.18em] uppercase text-sand-500 align-middle">
                          (Export)
                        </span>
                      </a>
                      <a
                        href="tel:9327624243"
                        className="display text-[22px] md:text-[26px] leading-tight hover:text-primary transition-colors duration-500"
                      >
                        +91 9327624243{" "}
                        <span className="mono text-[10.5px] tracking-[0.18em] uppercase text-sand-500 align-middle">
                          (Domestic)
                        </span>
                      </a>
                    </div>
                  </div>
                </StaggerItem>

                <StaggerItem y={22} className="group py-6 md:py-7 border-b border-ink/15 flex items-start gap-5">
                  <IconBox Icon={FiMail} />
                  <div className="flex-1 min-w-0">
                    <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Email</span>
                    <a
                      href="mailto:info@asios.in"
                      className="mt-2 block display text-[22px] md:text-[26px] leading-tight hover:text-primary transition-colors duration-500"
                    >
                      info@asios.in
                    </a>
                  </div>
                </StaggerItem>

                <StaggerItem y={22} className="group py-6 md:py-7 border-b border-ink/15 flex items-start gap-5">
                  <IconBox Icon={FiMapPin} />
                  <div className="flex-1 min-w-0">
                    <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Address</span>
                    <a
                      href={MAP_LINK}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block text-[15px] text-ink leading-[1.75] hover:text-primary transition-colors duration-500"
                    >
                      Latest Ceramic Zone, 1st Floor,
                      <br />
                      B/H Ishan Ceramic Zone 8-A, National Highway,
                      <br />
                      Morbi, Gujarat 363642
                    </a>
                  </div>
                </StaggerItem>

                <StaggerItem y={22} className="group py-6 md:py-7 border-b border-ink/15 flex items-start gap-5">
                  <IconBox Icon={FiClock} />
                  <div className="flex-1 min-w-0">
                    <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Office Hours</span>
                    <p className="mt-2 text-[15px] text-ink leading-[1.75]">
                      Monday – Saturday · 9:30 AM – 6:30 PM IST
                      <br />
                      <span className="text-sand-600">Closed on public holidays</span>
                    </p>
                  </div>
                </StaggerItem>
              </Stagger>

              {/* Social */}
              <Reveal delay={0.2} className="mt-9 flex items-center gap-5">
                <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Follow</span>
                <span className="block h-px w-8 bg-ink/25" />
                <div className="flex items-center gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <Magnetic key={label} strength={0.4}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="w-11 h-11 inline-flex items-center justify-center border border-ink/20 text-ink hover:bg-ink hover:text-white hover:border-ink transition-colors duration-500"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <Reveal delay={0.15} className="lg:col-span-7">
              <div className="ticks surface-dark relative p-7 sm:p-10 lg:p-14 shadow-lift">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 tile-grid-light opacity-50" />
                  <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/25 rounded-full blur-[120px]" />
                </div>

                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="mono text-[11px] tracking-[0.2em] text-ember">[ 02 ]</span>
                    <span className="block h-px w-12 bg-white/40" />
                    <span className="eyebrow eyebrow-light">Send a Message</span>
                  </div>
                  <h2 className="display display-md !text-white mb-10">
                    Tell us about your <em className="display-italic text-ember">project.</em>
                  </h2>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                    <label className="field md:col-span-1">
                      <span className="field__label">Your Name</span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="field__input"
                        placeholder="Full name"
                      />
                    </label>

                    <label className="field md:col-span-1">
                      <span className="field__label">Email</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="field__input"
                        placeholder="you@company.com"
                      />
                    </label>

                    <label className="field md:col-span-2">
                      <span className="field__label">Phone</span>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="field__input"
                        placeholder="Including country code"
                      />
                    </label>

                    <label className="field md:col-span-2">
                      <span className="field__label">Message</span>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="field__input !resize-none"
                        placeholder="Tell us about your sourcing needs, project, or quantities…"
                      />
                    </label>

                    <AnimatePresence initial={false}>
                      {error && (
                        <motion.div
                          key="error"
                          role="alert"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="md:col-span-2 flex items-start gap-3 text-[13.5px] text-ember border border-ember/40 bg-ember/10 px-4 py-3"
                        >
                          <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{error}</span>
                        </motion.div>
                      )}
                      {success && (
                        <motion.div
                          key="success"
                          role="status"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="md:col-span-2 flex items-start gap-3 text-[13.5px] text-emerald-300 border border-emerald-400/40 bg-emerald-400/10 px-4 py-3"
                        >
                          <FiCheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{success}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="md:col-span-2 mt-2 pt-7 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
                      <p className="text-[12.5px] text-white/50 leading-[1.7] max-w-sm">
                        By submitting, you agree to be contacted by Asios Global about your inquiry. We never share
                        your details.
                      </p>
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary btn-primary--invert disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? "Sending…" : "Submit Inquiry"}
                        {!loading && <FiArrowUpRight className="w-4 h-4" />}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Quick alt links */}
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Or</span>
                <Link to="/catalogue" className="btn-link">
                  Browse E-Catalogue <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
                <Link to="/sample-request" className="btn-link">
                  Request a Sample <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* [03] Map */}
      <section className="section bg-bone relative overflow-hidden">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
            <SectionHeading
              className="lg:col-span-8"
              index="03"
              eyebrow="Visit"
              title={
                <>
                  Find us in <em className="display-italic text-primary">Morbi.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="lg:col-span-4 flex lg:justify-end">
              <a href={MAP_LINK} target="_blank" rel="noreferrer" className="btn-link">
                Open in Google Maps <FiArrowUpRight className="arrow w-4 h-4" />
              </a>
            </Reveal>
          </div>

          <Reveal className="group relative">
            <div className="ticks">
              <div className="relative overflow-hidden border border-ink/15 bg-sand-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.68446797024!2d70.86953249999999!3d22.814152800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39598df7d1a60d67%3A0x24006f9a055d9da2!2sASIOS%20GLOBAL!5e0!3m2!1sen!2sin!4v1734805253388!5m2!1sen!2sin"
                  className="block w-full h-[420px] md:h-[560px] grayscale-[0.85] contrast-[1.05] transition-[filter] duration-1000 ease-editorial group-hover:grayscale-0"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Asios Global location"
                />
              </div>
            </div>

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
              className="relative md:absolute md:left-8 md:bottom-8 block bg-ink text-white p-7 md:p-8 md:max-w-[360px] shadow-lift mt-4 md:mt-0"
            >
              <span className="absolute left-0 top-0 h-full w-[3px] bg-primary" />
              <span className="flex items-center gap-3 mono text-[10.5px] tracking-[0.2em] uppercase text-white/60">
                <FiMapPin className="w-3.5 h-3.5 text-ember" /> Address
              </span>
              <span className="mt-4 block text-[14.5px] text-white/85 leading-[1.75]">
                Latest Ceramic Zone, 1st Floor,
                <br />
                B/H Ishan Ceramic Zone 8-A, National Highway,
                <br />
                Morbi, Gujarat 363642
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default ContactUS;
