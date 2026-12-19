import { useContext, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useGetProductsBySubCategoryId } from "../../hooks/Product/ProductHook";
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

const Product_details = () => {
  const { categoryId, subcategoryId } = useParams();
  const { data: products, loading } = useGetProductsBySubCategoryId(subcategoryId);
  const { categoryById, subcategoryById } = useContext(AppContext);

  const category = categoryById?.get(categoryId);
  const subcategory = subcategoryById?.get(subcategoryId);
  const categoryName =
    category?.category || products?.[0]?.category?.category || "";
  const subcategoryName =
    subcategory?.subcategory || products?.[0]?.subcategory?.subcategory || "";

  const isFramedCategory = useMemo(() => {
    if (!products || products.length === 0) return false;
    const p = products[0];
    const catName = p.category?.category;
    const subName = p.subcategory?.subcategory;
    return (
      (catName === "Tiles" &&
        subName !== "Wooden Strip Tiles" &&
        subName !== "Subway Tiles" &&
        subName !== "Elevation Wall Tiles") ||
      (catName === "Decorative Wall & Ceiling Panel" &&
        subName === "Soffit Ceiling Panel") ||
      catName === "Quartz Slab" ||
      (catName === "Other Products" && subName !== "ROOFING SHEET")
    );
  }, [products]);

  const isLoading = loading || (!products?.length && loading);
  const total = products?.length || 0;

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
          { label: subcategoryName || "Series" },
        ]}
      />

      <CatalogueIntro
        index="01"
        eyebrow={categoryName || "Series"}
        title={subcategoryName || "Loading…"}
        count={total}
        countLabel={total === 1 ? "product" : "products"}
        loading={isLoading}
      />

      <section className="pt-10 md:pt-14 pb-20 md:pb-28">
        <div className="shell">
          <div className={GRID_CLASS}>
            {isLoading ? (
              <CardSkeletons count={SKELETON_COUNT} aspect="aspect-square" />
            ) : products && products.length > 0 ? (
              products.map((product, i) => (
                <CatalogueCard
                  key={product._id}
                  to={`/product-detail/${product._id}`}
                  state={{ product }}
                  image={cldCard(product.image)}
                  title={product.productName}
                  label={subcategoryName || "Product"}
                  cta="View specifications"
                  aspect="aspect-square"
                  framed={isFramedCategory}
                  contain={!isFramedCategory}
                  index={i}
                />
              ))
            ) : (
              <EmptyState>No products available for this series.</EmptyState>
            )}
          </div>
        </div>
      </section>

      <CatalogueCTA index="02" />
    </main>
  );
};

export default Product_details;
