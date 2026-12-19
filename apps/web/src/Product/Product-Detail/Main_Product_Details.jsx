import { useContext, useMemo } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../../AppContext";
import Breadcrumb from "../../Breadcrumb";
import { cldCard } from "../../utils/cloudinary";
import {
  CardSkeletons,
  CatalogueCTA,
  CatalogueCard,
  CatalogueIntro,
  EmptyState,
  GRID_CLASS,
} from "../CatalogueKit";

const SKELETON_COUNT = 8;

const Main_Product_details = () => {
  const { categoryId } = useParams();
  const { categories, subcategories, subcategoriesReady } = useContext(AppContext);

  const category = useMemo(
    () => (categories || []).find((c) => c._id === categoryId),
    [categories, categoryId]
  );

  const filteredSubcategories = useMemo(
    () =>
      (subcategories || []).filter((sub) => {
        const subCatId = sub.category?._id || sub.category;
        return String(subCatId) === String(categoryId);
      }),
    [subcategories, categoryId]
  );

  const categoryName = category?.category || "Loading…";
  const isLoading = !subcategoriesReady && filteredSubcategories.length === 0;

  return (
    <main>
      <Breadcrumb
        items={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/product" },
          { label: categoryName },
        ]}
      />

      <CatalogueIntro
        index="01"
        eyebrow="Collection"
        title={categoryName}
        count={filteredSubcategories.length}
        countLabel="series"
        loading={isLoading}
      />

      <section className="pt-10 md:pt-14 pb-20 md:pb-28">
        <div className="shell">
          <div className={GRID_CLASS}>
            {isLoading ? (
              <CardSkeletons count={SKELETON_COUNT} />
            ) : filteredSubcategories.length > 0 ? (
              filteredSubcategories.map((sub, i) => (
                <CatalogueCard
                  key={sub._id}
                  to={`/product/${categoryId}/${sub._id}`}
                  image={cldCard(sub.image)}
                  title={sub.subcategory}
                  label="Series"
                  cta="View series"
                  index={i}
                />
              ))
            ) : (
              <EmptyState>No series available for this collection.</EmptyState>
            )}
          </div>
        </div>
      </section>

      <CatalogueCTA index="02" />
    </main>
  );
};

export default Main_Product_details;
