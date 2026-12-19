import { Marquee } from "../motion";
import img7 from "../assets/about/img7.webp";
import img8 from "../assets/about/img8.webp";
import tiles1 from "../assets/Tiles1.webp";
import tiles2 from "../assets/Tiles2.webp";
import pvc from "../assets/pvc1.webp";
import ceiling from "../assets/celing-panel.webp";
import product from "../assets/product.webp";

const rowA = [img7, tiles1, pvc, img8];
const rowB = [tiles2, ceiling, product, img7];

const Frame = ({ src, tall }) => (
  <div
    className={`group relative shrink-0 overflow-hidden bg-coal ${
      tall ? "w-[200px] md:w-[300px] aspect-[3/4]" : "w-[260px] md:w-[420px] aspect-[4/3]"
    }`}
  >
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.06]"
    />
  </div>
);

// Two image bands travelling in opposite directions.
const ImgSlider = () => {
  return (
    <div className="flex flex-col gap-3 md:gap-5" aria-hidden="true">
      <Marquee duration={60} gap="1.25rem" className="items-end">
        {rowA.map((src, i) => (
          <Frame key={i} src={src} tall={i % 2 === 0} />
        ))}
      </Marquee>
      <Marquee duration={70} reverse gap="1.25rem" className="items-start">
        {rowB.map((src, i) => (
          <Frame key={i} src={src} tall={i % 2 === 1} />
        ))}
      </Marquee>
    </div>
  );
};

export default ImgSlider;
