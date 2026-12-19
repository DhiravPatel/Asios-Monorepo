import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiClock,
  FiCopy,
  FiDroplet,
  FiLayers,
  FiMaximize,
  FiTag,
} from "react-icons/fi";
import sampleCover2 from "../assets/samplecover2.webp";
import surfaceImg from "../assets/photos/marble-white.webp";
import { useSendInquiryEmail, useAddInquiry } from "../hooks/Inquiry/InquiryHook";
import PageHero from "../PageHero";
import { ImageReveal, Reveal, SectionHeading, Stagger, StaggerItem, motion } from "../motion";

// The three sample formats named in the service description.
const formats = [
  { Icon: FiCopy, label: "Wallets" },
  { Icon: FiLayers, label: "Hand boards" },
  { Icon: FiMaximize, label: "Full-size pieces" },
];

const notes = [
  { Icon: FiTag, text: "Some products are 'Special Order' items and may not be available as samples." },
  { Icon: FiDroplet, text: "Samples give a general impression. Colour and pattern can vary between batches and at scale." },
  { Icon: FiClock, text: "Requesting samples is not an order. Please allow up to 14 days for delivery." },
];

const SampleRequest = () => {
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
      /* fall through to the second channel */
    }
    try {
      await addInquiry(formData);
      anyOk = true;
    } catch {
      /* handled below */
    }
    if (anyOk) {
      setSuccess("Thank you — your sample request has been received. We'll be in touch shortly.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      setError("We couldn't submit your request. Please try again or email us directly.");
    }
  };

  return (
    <main>
      <PageHero
        image={sampleCover2}
        eyebrow="Samples"
        title="Touch the surface,"
        italicTitle="not the screen."
        description="Order physical samples to evaluate colour, finish, and texture before you commit to a full project."
        height="medium"
      />

      <section className="section bg-paper relative">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Service info */}
            <div className="lg:col-span-6">
              <SectionHeading
                index="01"
                eyebrow="Sample Service"
                size="display-md"
                title={
                  <>
                    See it before you <em className="display-italic text-primary">specify it.</em>
                  </>
                }
              />
              <Reveal delay={0.15} className="mt-8 lede">
                We understand it can be difficult to read colour and finish from a screen. To help
                you make the right choice, we offer a sample service across most of our product
                ranges — wallets, hand boards, and full-size pieces are available to architects,
                designers, and specifiers.
              </Reveal>

              <Stagger className="mt-9 grid grid-cols-3 border-t border-l border-sand-200">
                {formats.map(({ Icon, label }) => (
                  <StaggerItem
                    key={label}
                    className="group flex flex-col gap-5 p-4 sm:p-6 border-b border-r border-sand-200 bg-white/60 hover:bg-white transition-colors duration-500"
                  >
                    <span className="flex items-center justify-center w-11 h-11 border border-sand-300 transition-all duration-700 ease-editorial group-hover:border-primary group-hover:rotate-45">
                      <Icon className="w-[18px] h-[18px] text-ink transition-all duration-700 ease-editorial group-hover:-rotate-45 group-hover:text-primary" />
                    </span>
                    <span className="display text-[17px] sm:text-[21px] leading-tight">{label}</span>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal delay={0.1} className="mt-9 lede">
                Our catalogues include the technical detail required for full specification:
                conformance charts, slip resistance values, colour notation, and Light Reflectance
                referencing.
              </Reveal>

              <div className="mt-10 ticks">
                <ImageReveal
                  src={surfaceImg}
                  alt=""
                  direction="right"
                  parallax={24}
                  className="w-full aspect-[16/8] bg-sand-200"
                />
              </div>

              {/* Important notes */}
              <div className="mt-12">
                <Reveal y={14} className="flex items-center gap-4 mb-2">
                  <span className="block h-px w-10 bg-primary" />
                  <span className="eyebrow">Please Note</span>
                </Reveal>
                <Stagger as="ul" stagger={0.08}>
                  {notes.map(({ Icon, text }, i) => (
                    <StaggerItem
                      as="li"
                      y={16}
                      key={i}
                      className="flex items-start gap-5 py-5 border-b border-sand-200 text-[14px] text-sand-700 leading-[1.75]"
                    >
                      <Icon className="w-[18px] h-[18px] mt-1 text-primary shrink-0" />
                      <span>{text}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>

            {/* Form */}
            <Reveal delay={0.12} className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="surface-dark relative overflow-hidden p-6 sm:p-8 md:p-10 lg:p-12 shadow-lift">
                <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="mono text-[11px] tracking-[0.2em] text-ember">[ 02 ]</span>
                    <span className="block h-px w-10 bg-white/40" />
                    <span className="eyebrow eyebrow-light">Request Form</span>
                  </div>
                  <h2 className="display !text-white text-3xl md:text-4xl lg:text-[44px] leading-[1.06] mb-10">
                    Tell us what to <em className="display-italic text-ember">send.</em>
                  </h2>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                    <label className="field">
                      <span className="field__label">Your Name</span>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        className="field__input"
                        placeholder="Full name"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">Email</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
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
                        autoComplete="tel"
                        className="field__input"
                        placeholder="Including country code"
                      />
                    </label>
                    <label className="field md:col-span-2">
                      <span className="field__label">Sample Details</span>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="field__input !resize-none"
                        placeholder="Which collections, finishes, or sizes? Include shipping address."
                      />
                    </label>

                    <AnimatePresence initial={false}>
                      {error && (
                        <motion.div
                          key="error"
                          role="alert"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="md:col-span-2 flex items-start gap-3 text-[13.5px] leading-[1.6] text-ember border border-ember/40 bg-ember/10 px-4 py-3"
                        >
                          <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{error}</span>
                        </motion.div>
                      )}
                      {success && (
                        <motion.div
                          key="success"
                          role="status"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="md:col-span-2 flex items-start gap-3 text-[13.5px] leading-[1.6] text-[#a8dcc0] border border-[#a8dcc0]/40 bg-[#a8dcc0]/10 px-4 py-3"
                        >
                          <FiCheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                          <span>{success}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="md:col-span-2 mt-1 flex flex-wrap items-center gap-x-8 gap-y-4">
                      <button type="submit" disabled={loading} className="btn-primary btn-primary--red">
                        {loading ? "Sending…" : "Submit Request"}
                      </button>
                      <span className="mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                        All fields required
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SampleRequest;
