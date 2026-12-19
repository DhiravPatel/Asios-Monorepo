/* eslint-disable react/prop-types */
import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiX } from "react-icons/fi";
import { useGetAllCatalogueCategory } from "../hooks/Catalogue/CatalogueCategoryHook";
import { useGetAllCatalogueSubCategory } from "../hooks/Catalogue/CatalogueSubCategoryHook";
import { EASE } from "../motion";

// Collection filter for the catalogue library.
// A row of collection tabs (sliding indicator) opens that collection's
// sub-categories as toggle pills. Selections persist across tabs and are
// reported upwards as a list of sub-category ids.
const Category = ({ onSelectSubcategory }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState([]);

  const { data: catalogueCategoryData } = useGetAllCatalogueCategory();
  const { data: catalogueSubCategoryData } = useGetAllCatalogueSubCategory();

  const catalogueCategories = useMemo(() => {
    return (catalogueCategoryData || []).map((category) => ({
      ...category,
      submenu: (catalogueSubCategoryData || [])
        .filter((sub) => {
          const parentId = sub.cataloguecategory?._id || sub.cataloguecategory;
          return String(parentId) === String(category._id);
        })
        .map((sub) => ({ _id: sub._id, name: sub.cataloguesubcategory })),
    }));
  }, [catalogueCategoryData, catalogueSubCategoryData]);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCheckboxChange = (subId) => {
    setSelectedSubcategoryIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
  };

  useEffect(() => {
    onSelectSubcategory(selectedSubcategoryIds);
  }, [selectedSubcategoryIds, onSelectSubcategory]);

  const clearAll = () => setSelectedSubcategoryIds([]);

  const showAll = () => {
    setOpenIndex(null);
    clearAll();
  };

  const open = openIndex !== null ? catalogueCategories[openIndex] : null;
  const allActive = openIndex === null && selectedSubcategoryIds.length === 0;

  const tabClass = (active) =>
    `relative shrink-0 inline-flex items-center gap-2.5 px-5 md:px-6 h-12 mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-500 ${
      active ? "text-white" : "text-ink/70 hover:text-ink"
    }`;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-4">
          <span className="mono text-[11px] tracking-[0.2em] text-primary">[ Filter ]</span>
          <span className="eyebrow">Collections</span>
        </div>
        <AnimatePresence>
          {selectedSubcategoryIds.length > 0 && (
            <motion.button
              type="button"
              onClick={clearAll}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="inline-flex items-center gap-2 mono text-[11px] tracking-[0.18em] uppercase text-primary hover:text-primary-dark transition-colors"
            >
              <FiX className="w-3.5 h-3.5" />
              Clear ({selectedSubcategoryIds.length})
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Collection tabs */}
      <div className="-mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="inline-flex items-center gap-1 p-1 border border-ink/15 bg-white/60 min-w-max">
          <button type="button" onClick={showAll} aria-pressed={allActive} className={tabClass(allActive)}>
            {allActive && (
              <motion.span
                layoutId="catalogue-tab"
                className="absolute inset-0 bg-ink"
                transition={{ duration: 0.6, ease: EASE }}
              />
            )}
            <span className="relative">All</span>
          </button>

          {catalogueCategories.length === 0 && (
            <span className="px-5 h-12 inline-flex items-center text-[13px] text-sand-500">Loading filters…</span>
          )}

          {catalogueCategories.map((item, index) => {
            const isOpen = openIndex === index;
            const count = item.submenu.filter((s) => selectedSubcategoryIds.includes(s._id)).length;
            return (
              <button
                key={item._id}
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                className={tabClass(isOpen)}
              >
                {isOpen && (
                  <motion.span
                    layoutId="catalogue-tab"
                    className="absolute inset-0 bg-ink"
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                )}
                <span className="relative whitespace-nowrap">{item.cataloguecategory}</span>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="relative inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] tracking-normal"
                  >
                    {count}
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-category pills for the open collection */}
      <AnimatePresence initial={false} mode="wait">
        {open && (
          <motion.div
            key={open._id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="pt-5 flex flex-wrap gap-2.5">
              {open.submenu.length === 0 ? (
                <li className="text-[13px] text-sand-500">No subcategories</li>
              ) : (
                open.submenu.map((sub, i) => {
                  const checked = selectedSubcategoryIds.includes(sub._id);
                  return (
                    <motion.li
                      key={sub._id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.08 + i * 0.05, ease: EASE }}
                    >
                      <label
                        className={`group inline-flex items-center gap-2.5 h-11 pl-4 pr-5 rounded-full border cursor-pointer select-none transition-colors duration-500 ease-editorial focus-within:ring-2 focus-within:ring-primary/40 ${
                          checked
                            ? "bg-primary border-primary text-white"
                            : "bg-transparent border-ink/20 text-ink/80 hover:border-ink hover:text-ink"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => handleCheckboxChange(sub._id)}
                        />
                        <span
                          className={`inline-flex items-center justify-center w-4 h-4 rounded-full border transition-colors duration-300 ${
                            checked ? "border-white bg-white text-primary" : "border-ink/30 group-hover:border-ink"
                          }`}
                        >
                          <FiCheck
                            className={`w-2.5 h-2.5 transition-transform duration-300 ${checked ? "scale-100" : "scale-0"}`}
                            strokeWidth={3.5}
                          />
                        </span>
                        <span className="text-[13.5px] font-medium">{sub.name}</span>
                      </label>
                    </motion.li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Category;
