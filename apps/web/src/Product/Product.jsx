import { useContext } from "react";
import productCover from "../assets/product.webp";
import { AppContext } from "../AppContext";
import PageHero from "../PageHero";
import { cldCard } from "../utils/cloudinary";
import { Marquee, Reveal, SectionHeading } from "../motion";
import {
  CardSkeletons,
  CatalogueCTA,
  CatalogueCard,
  EmptyState,
  GRID_CLASS,
} from "./CatalogueKit";

const SKELETON_COUNT = 8;

const Product = () => {
  const { categories, categoriesReady } = useContext(AppContext);
  const items = categories || [];
  const isLoading = !categoriesReady && items.length === 0;

  return (
    <main>
      <PageHero
        image={productCover}
        eyebrow="The Catalogue"
        title="Surfaces curated"
        italicTitle="for every space."
        description="Explore our complete collection — porcelain tiles, quartz slabs, sanitaryware, decorative panels, and more."
      />

      {/* Category ticker */}
      {items.length > 0 && (
        <div className="bg-ink text-white border-b border-white/10 py-4 overflow-hidden">
          <Marquee duration={40} gap="2.5rem">
            {items.map((item) => (
              <span
                key={item._id}
                className="flex items-center gap-10 mono text-[11px] tracking-[0.22em] uppercase text-white/70 whitespace-nowrap"
              >
                {item.category}
                <span className="w-1.5 h-1.5 bg-ember rotate-45" aria-hidden="true" />
              </span>
            ))}
          </Marquee>
        </div>
      )}

      <section className="section relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] tile-grid opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="shell relative">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-20">
            <SectionHeading
              index="01"
              eyebrow="Collections"
              title={
                <>
                  Browse by <em className="display-italic text-primary">category.</em>
                </>
              }
            />
            <Reveal delay={0.2} className="flex items-end gap-3 shrink-0">
              {isLoading ? (
                <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500">
                  Loading collections
                </span>
              ) : (
                <>
                  <span className="display text-5xl md:text-7xl leading-[0.85] text-primary">
                    {String(items.length).padStart(2, "0")}
                  </span>
                  <span className="mono text-[11px] tracking-[0.2em] uppercase text-sand-500 pb-1">
                    {items.length === 1 ? "category" : "categories"}
                  </span>
                </>
              )}
            </Reveal>
          </div>

          <div className={GRID_CLASS}>
            {isLoading ? (
              <CardSkeletons count={SKELETON_COUNT} />
            ) : items.length > 0 ? (
              items.map((item, i) => (
                <CatalogueCard
                  key={item._id}
                  to={`/main-product/${item._id}`}
                  image={cldCard(item.image)}
                  title={item.category}
                  label="Collection"
                  cta="Explore collection"
                  index={i}
                />
              ))
            ) : (
              <EmptyState>No collections available.</EmptyState>
            )}
          </div>
        </div>
      </section>

      <CatalogueCTA index="02" />
    </main>
  );
};

export default Product;
