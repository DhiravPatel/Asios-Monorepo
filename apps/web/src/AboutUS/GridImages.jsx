import { ImageReveal, Parallax } from "../motion";
import img1 from "../assets/about/img1.webp";
import img2 from "../assets/about/img2.webp";
import img3 from "../assets/about/img3.webp";
import img4 from "../assets/about/img4.webp";
import img5 from "../assets/about/img5.webp";
import img6 from "../assets/about/img6.webp";

// Two offset columns that drift against each other as the page scrolls.
const columns = [
  {
    offset: 36,
    className: "pt-10 md:pt-20",
    tiles: [
      { src: img3, ratio: "aspect-[3/4]", direction: "up" },
      { src: img1, ratio: "aspect-[4/5]", direction: "right" },
      { src: img5, ratio: "aspect-square", direction: "up" },
    ],
  },
  {
    offset: -36,
    className: "",
    tiles: [
      { src: img2, ratio: "aspect-square", direction: "down" },
      { src: img4, ratio: "aspect-[3/4]", direction: "left" },
      { src: img6, ratio: "aspect-[4/5]", direction: "up" },
    ],
  },
];

const GridImages = () => {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-5">
      {columns.map((col, c) => (
        <Parallax key={c} offset={col.offset} className={`flex flex-col gap-3 md:gap-5 ${col.className}`}>
          {col.tiles.map((t, i) => (
            <div key={i} className="group" data-cursor="View">
              <ImageReveal
                src={t.src}
                alt="Asios surfaces in a finished interior"
                direction={t.direction}
                delay={i * 0.08}
                className={`${t.ratio} bg-sand-200`}
                imgClassName="transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.06]"
              />
            </div>
          ))}
        </Parallax>
      ))}
    </div>
  );
};

export default GridImages;
