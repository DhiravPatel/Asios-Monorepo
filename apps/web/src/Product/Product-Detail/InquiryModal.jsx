/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiCheckCircle, FiAlertCircle, FiArrowUpRight } from "react-icons/fi";
import {
  useSendProductInquiryEmail,
  useAddProductInquiry,
} from "../../hooks/Product/ProductInquiryHook";
import { EASE } from "../../motion";

const InquiryModal = ({ isOpen, onClose, productName }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const { mutate: sendEmail, loading: sendingEmail } = useSendProductInquiryEmail();
  const { mutate: addInquiry, loading: addingInquiry } = useAddProductInquiry();
  const loading = sendingEmail || addingInquiry;
  const panelRef = useRef(null);

  // move focus into the dialog when it opens
  useEffect(() => {
    if (isOpen) panelRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setSuccess(null);
    }
  }, [isOpen]);

  // lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // close on escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const payload = { product_name: productName, ...formData };
    let anyOk = false;
    let lastErrorMsg = null;

    try {
      await sendEmail(payload);
      anyOk = true;
    } catch (err) {
      lastErrorMsg = err?.response?.data?.message || "Failed to send email.";
    }
    try {
      const result = await addInquiry(payload);
      anyOk = true;
      if (result?.message) setSuccess(result.message);
    } catch (err) {
      lastErrorMsg = err?.response?.data?.message || "Something went wrong.";
    }

    if (anyOk) {
      setSuccess((prev) => prev || "Thank you — your inquiry has been received.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } else {
      setError(lastErrorMsg || "Failed to submit inquiry. Please try again.");
    }
  };

  const fields = [
    { name: "name", label: "Your Name", type: "text", placeholder: "Full name", wide: false },
    { name: "email", label: "Email", type: "email", placeholder: "you@company.com", wide: false },
    { name: "phone", label: "Phone", type: "tel", placeholder: "Including country code", wide: true },
  ];

  const rise = (i) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.25 + i * 0.07, ease: EASE },
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-title"
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:px-4 sm:py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-[3px]" onClick={onClose} />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="relative bg-paper w-full max-w-4xl max-h-[92vh] overflow-y-auto overscroll-contain shadow-lift outline-none grid md:grid-cols-[0.8fr_1.2fr]"
            initial={{ opacity: 0, y: 60, clipPath: "inset(12% 0% 0% 0%)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="group absolute top-3 right-3 md:top-4 md:right-4 w-10 h-10 inline-flex items-center justify-center text-white md:text-ink border border-white/25 md:border-ink/15 hover:bg-primary hover:border-primary hover:text-white transition-colors duration-300 z-10"
            >
              <FiX className="w-5 h-5 transition-transform duration-500 ease-editorial group-hover:rotate-90" />
            </button>

            {/* Title panel */}
            <div className="surface-dark relative overflow-hidden p-7 pr-16 md:p-10 flex flex-col justify-between gap-8">
              <div
                className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/30 rounded-full blur-[110px] pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative">
                <motion.div {...rise(0)} className="flex items-center gap-3 mb-5">
                  <span className="w-1.5 h-1.5 bg-ember rotate-45" aria-hidden="true" />
                  <span className="eyebrow">Product Inquiry</span>
                </motion.div>
                <motion.h2
                  {...rise(1)}
                  id="inquiry-title"
                  className="display text-3xl md:text-[42px] leading-[1.05] text-white"
                >
                  Request <em className="display-italic text-ember">a quote.</em>
                </motion.h2>
                {productName && (
                  <motion.p {...rise(2)} className="mt-5 md:mt-8 text-[13px] text-white/60">
                    About:{" "}
                    <span className="block mt-1 display text-xl md:text-2xl text-white break-words">
                      {productName}
                    </span>
                  </motion.p>
                )}
              </div>
              <motion.p
                {...rise(3)}
                className="relative hidden md:block mono text-[10.5px] tracking-[0.2em] uppercase text-white/55 border-t border-white/15 pt-5"
              >
                We respond within one business day.
              </motion.p>
            </div>

            {/* Form */}
            <div className="p-7 md:p-10">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-7">
                {fields.map((f, i) => (
                  <motion.label
                    key={f.name}
                    {...rise(i + 1)}
                    className={`field ${f.wide ? "md:col-span-2" : ""}`}
                  >
                    <span className="field__label">{f.label}</span>
                    <input
                      type={f.type}
                      name={f.name}
                      value={formData[f.name]}
                      onChange={handleChange}
                      required
                      className="field__input"
                      placeholder={f.placeholder}
                    />
                  </motion.label>
                ))}
                <motion.label {...rise(4)} className="field md:col-span-2">
                  <span className="field__label">Message</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="field__input !resize-none"
                    placeholder="Quantities, formats, target market…"
                  />
                </motion.label>

                <AnimatePresence initial={false}>
                  {error && (
                    <motion.div
                      key="error"
                      role="alert"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="md:col-span-2 flex items-start gap-2 text-[13.5px] text-primary border border-primary/30 bg-primary/5 px-4 py-3"
                    >
                      <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </motion.div>
                  )}
                  {success && (
                    <motion.div
                      key="success"
                      role="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="md:col-span-2 flex items-start gap-2 text-[13.5px] text-ink border border-ink/15 bg-bone px-4 py-3"
                    >
                      <FiCheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                      <span>{success}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  {...rise(5)}
                  className="md:col-span-2 mt-1 flex flex-wrap items-center justify-between gap-4"
                >
                  <p className="text-[12px] text-sand-500 max-w-sm md:hidden">
                    We respond within one business day.
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary md:ml-auto disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Submitting…" : "Submit Inquiry"}
                    {!loading && <FiArrowUpRight className="w-4 h-4" />}
                  </button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InquiryModal;
