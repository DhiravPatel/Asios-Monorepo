import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import ImgsViewer from "react-images-viewer";
import { FiArrowUpRight, FiDownload, FiZoomIn, FiArrowLeft } from "react-icons/fi";
import InquiryModal from "./InquiryModal";
import SkeletonLoader from "../../SkeletonLoader";
import Breadcrumb from "../../Breadcrumb";
import { useGetProductById } from "../../hooks/Product/ProductHook";
import { cldHero } from "../../utils/cloudinary";
import {
  EASE,
  EXPO,
  Magnetic,
  Reveal,
  SplitText,
  motion,
  useReducedMotion,
} from "../../motion";

const SPEC_LABELS = {
  size: "Size",
  thickness: "Thickness",
  surface: "Surface",
  model: "Model",
  grade: "Grade",
  packing: "Packing",
  weight: "Weight",
  application: "Application",
  type: "Type",
  color: "Colour",
};

const Second_product_details = () => {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { _id } = useParams();
  const location = useLocation();
  // The list page passes a trimmed product without `details`. Use it for an instant
  // first paint, but always fetch the full record for the specifications.
  const productFromState = location.state?.product;
  const { data: fetchedProduct, error: fetchError } = useGetProductById(_id);
  const fullProduct = fetchedProduct?._id === _id ? fetchedProduct : null;
  const product = fullProduct || productFromState;
  const specsReady = Boolean(fullProduct || fetchError);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewerIsOpen, setViewerIsOpen] = useState(false);

  const productDetails = useMemo(() => {
    if (!product?.details) return {};
    if (typeof product.details === "string") {
      try {
        return JSON.parse(product.details);
      } catch {
        return {};
      }
    }
    return product.details;
  }, [product]);

  const categoryName = product?.category?.category || "";
  const subcategoryName = product?.subcategory?.subcategory || "";
  const categoryId = product?.category?._id;
  const subcategoryId = product?.subcategory?._id;

  const isFramedImage = useMemo(() => {
    if (!product) return false;
    return (
      (categoryName === "Tiles" &&
        subcategoryName !== "Wooden Strip Tiles" &&
        subcategoryName !== "Subway Tiles" &&
        subcategoryName !== "Elevation Wall Tiles") ||
      (categoryName === "Decorative Wall & Ceiling Panel" &&
        subcategoryName === "Soffit Ceiling Panel") ||
      categoryName === "Quartz Slab" ||
      categoryName === "Other Products"
    );
  }, [product, categoryName, subcategoryName]);

  const specs = useMemo(
    () =>
      Object.entries(SPEC_LABELS)
        .map(([key, label]) => ({ key, label, value: productDetails[key] }))
        .filter((s) => s.value),
    [productDetails]
  );

  const seriesPath =
    categoryId && subcategoryId ? `/product/${categoryId}/${subcategoryId}` : undefined;

  return (
    <main>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/product" },
          {
            label: categoryName || "Collection",
            to: categoryId ? `/main-product/${categoryId}` : undefined,
          },
          {
            label: subcategoryName || "Series",
            to: seriesPath,
          },
          { label: product?.productName || "Product" },
        ]}
      />

      <section className="relative bg-paper pt-8 md:pt-12 pb-20 md:pb-28">
        <div
          className="absolute inset-x-0 top-0 h-[520px] tile-grid opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div className="shell relative">
          <Reveal y={10} amount={0} className="mb-8 md:mb-12">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group inline-flex items-center gap-3 mono text-[11px] tracking-[0.2em] uppercase text-sand-600 hover:text-primary transition-colors duration-500"
            >
              <span className="w-9 h-9 inline-flex items-center justify-center border border-ink/20 group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 ease-editorial">
                <FiArrowLeft className="w-3.5 h-3.5 transition-transform duration-500 ease-editorial group-hover:-translate-x-0.5" />
              </span>
              Back
            </button>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-24 items-start">
            {/* Image */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              {product ? (
                <div className="group w-full max-w-[640px] mx-auto lg:mx-0">
                  <div className="ticks">
                    <motion.div
                      data-cursor="Zoom"
                      className={`relative aspect-square w-full overflow-hidden bg-bone cursor-zoom-in ${
                        isFramedImage ? "border border-ink/10" : ""
                      }`}
                      onClick={() => setViewerIsOpen(true)}
                      initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
                      transition={{ duration: 1.3, delay: 0.15, ease: EXPO }}
                    >
                      <span className="block w-full h-full transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.04]">
                        <motion.img
                          src={cldHero(product.image)}
                          alt={product.productName}
                          decoding="async"
                          className={`w-full h-full ${
                            isFramedImage ? "object-cover" : "object-contain p-6"
                          }`}
                          initial={reduce ? false : { scale: 1.22 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 1.9, delay: 0.15, ease: EASE }}
                        />
                      </span>
                      <span className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-soft opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-editorial">
                        <FiZoomIn className="w-4 h-4" />
                      </span>
                    </motion.div>
                  </div>
                  <Reveal
                    y={10}
                    delay={0.6}
                    amount={0}
                    className="mt-4 flex items-center justify-between gap-4 mono text-[10px] tracking-[0.2em] uppercase text-sand-500"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="w-1.5 h-1.5 bg-primary rotate-45 shrink-0" aria-hidden="true" />
                      <span className="truncate">{subcategoryName || categoryName || "Product"}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewerIsOpen(true)}
                      className="mono text-[10px] inline-flex items-center gap-2 shrink-0 uppercase tracking-[0.2em] hover:text-primary transition-colors duration-300"
                    >
                      <FiZoomIn className="w-3.5 h-3.5" /> Enlarge
                    </button>
                  </Reveal>
                </div>
              ) : (
                <div className="aspect-square max-w-[640px] mx-auto lg:mx-0">
                  <SkeletonLoader width="100%" height="100%" />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="lg:col-span-6 lg:sticky lg:top-28 min-w-0">
              <Reveal y={14} amount={0} delay={0.1} className="flex items-center gap-4 mb-6">
                <span className="h-px w-10 bg-primary shrink-0" />
                <span className="eyebrow capitalize">
                  {categoryName || "—"}
                  {subcategoryName ? ` · ${subcategoryName}` : ""}
                </span>
              </Reveal>

              <SplitText
                key={product ? product.productName : "loading"}
                as="h1"
                immediate
                delay={0.2}
                className="display display-lg break-words"
              >
                {product ? product.productName : "Loading…"}
              </SplitText>

              <div className="mt-8 md:mt-10 mb-3 flex items-center justify-between gap-4">
                <span className="mono text-[11px] tracking-[0.2em] uppercase text-ink">
                  Specifications
                </span>
                {product && specsReady && specs.length > 0 && (
                  <span className="mono text-[11px] tracking-[0.2em] text-primary">
                    [ {String(specs.length).padStart(2, "0")} ]
                  </span>
                )}
              </div>

              {/* Spec table */}
              {product && specsReady ? (
                specs.length > 0 ? (
                  <dl className="border-t border-ink/80">
                    {specs.map((s, i) => (
                      <motion.div
                        key={s.key}
                        className="group/row relative flex items-baseline gap-4 py-4 pl-0 hover:pl-3 transition-[padding] duration-500 ease-editorial"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: EASE }}
                      >
                        <dt className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500 w-28 sm:w-36 shrink-0 group-hover/row:text-primary transition-colors duration-300">
                          {s.label}
                        </dt>
                        <dd className="text-[15px] text-ink leading-[1.6] flex-1 min-w-0 break-words">
                          {s.value}
                        </dd>
                        <motion.span
                          aria-hidden="true"
                          className="absolute left-0 right-0 bottom-0 h-px bg-ink/15 origin-left"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: EXPO }}
                        />
                      </motion.div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-[14px] text-sand-500 border-t border-ink/15 pt-5">
                    Specifications available on request.
                  </p>
                )
              ) : (
                <div className="flex flex-col gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonLoader key={i} width="100%" height="36px" />
                  ))}
                </div>
              )}

              {/* Actions */}
              {productDetails.link && (
                <Reveal y={18} delay={0.35} amount={0} className="mt-10">
                  <button
                    type="button"
                    onClick={() => window.open(productDetails.link, "_blank")}
                    className="btn-primary btn-primary--ghost"
                  >
                    View Brochure <FiDownload className="w-4 h-4" />
                  </button>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="section bg-bone border-t border-ink/10 relative overflow-hidden">
        <div
          className="absolute inset-0 tile-grid opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -left-32 w-[480px] h-[480px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"
          aria-hidden="true"
        />
        <div className="shell relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-3xl min-w-0">
              <Reveal y={14} className="flex items-center gap-4 mb-6">
                <span className="mono text-[11px] tracking-[0.2em] text-primary">[ 02 ]</span>
                <span className="h-px w-10 bg-ink/25" />
                <span className="eyebrow">Product inquiry</span>
              </Reveal>
              <SplitText
                key={product ? product.productName : "loading"}
                as="h2"
                className="display display-lg break-words"
              >
                Interested in <br />
                <em className="display-italic text-primary">
                  {product ? `${product.productName}?` : "this product?"}
                </em>
              </SplitText>
              <Reveal delay={0.2} className="mt-6 max-w-xl">
                <p className="lede">
                  Send us an inquiry for this product and our team will get back to you.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="btn-primary"
                >
                  Product Inquiry <FiArrowUpRight className="w-4 h-4" />
                </button>
              </Magnetic>
              {seriesPath && (
                <Link to={seriesPath} className="btn-link">
                  More in {subcategoryName || "this series"}{" "}
                  <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <InquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productName={product ? product.productName : ""}
      />

      {product && (
        <ImgsViewer
          imgs={[{ src: product.image }]}
          currImg={0}
          isOpen={viewerIsOpen}
          onClose={() => setViewerIsOpen(false)}
        />
      )}
    </main>
  );
};

export default Second_product_details;
