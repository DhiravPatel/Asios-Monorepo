/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import fallbackImage from "../assets/photos/marble-vein.webp";
import { cldCard, cldHero } from "../utils/cloudinary";
import { readingTime, slugify } from "./blogUtils";

// Journal card. `variant="feature"` is the wide lead story; the default is the
// portrait grid card. `light` is for use on dark surfaces.
const BlogCard = ({ post, variant = "card", index, light = false }) => {
  const navigate = useNavigate();
  const feature = variant === "feature";
  const minutes = readingTime(post.content);

  const handleClick = () => {
    const slug = slugify(post.title);
    navigate(`/blog/${slug}`, { state: { post } });
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const image = (
    <div className={`media relative ${feature ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" : "aspect-[4/5]"}`}>
      <img
        src={(feature ? cldHero(post.imageUrl) : cldCard(post.imageUrl)) || fallbackImage}
        alt={post.title}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          if (e.currentTarget.dataset.fallback) return;
          e.currentTarget.dataset.fallback = "1";
          e.currentTarget.src = fallbackImage;
        }}
      />
      <span className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-700" />
      {index != null && (
        <span className="absolute top-4 left-4 mono text-[10px] tracking-[0.2em] text-white bg-ink/70 backdrop-blur-sm px-2.5 py-1.5">
          {String(index).padStart(2, "0")}
        </span>
      )}
      <span className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white text-ink flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 ease-editorial">
        <FiArrowUpRight className="w-4 h-4" />
      </span>
    </div>
  );

  const meta = (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 mono text-[10.5px] tracking-[0.2em] uppercase ${
        light ? "text-white/55" : "text-sand-500"
      }`}
    >
      <span className={`block w-6 h-px ${light ? "bg-ember" : "bg-primary"} transition-all duration-700 ease-editorial group-hover:w-10`} />
      {post.date && <span>{post.date}</span>}
      {minutes > 0 && (
        <>
          {post.date && <span aria-hidden="true">·</span>}
          <span>{minutes} min read</span>
        </>
      )}
    </div>
  );

  const cta = (
    <span
      className={`inline-flex items-center gap-2.5 mono text-[11px] tracking-[0.2em] uppercase ${
        light ? "text-white" : "text-ink"
      }`}
    >
      <span className="relative">
        Read story
        <span className={`absolute left-0 -bottom-1.5 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-editorial ${light ? "bg-ember" : "bg-primary"}`} />
      </span>
      <FiArrowUpRight
        className={`w-3.5 h-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-1 group-hover:-translate-y-1 ${
          light ? "text-ember" : "text-primary"
        }`}
      />
    </span>
  );

  const hoverTitle = light ? "group-hover:text-ember" : "group-hover:text-primary";

  if (feature) {
    return (
      <article
        role="link"
        tabIndex={0}
        data-cursor="Read"
        onClick={handleClick}
        onKeyDown={onKeyDown}
        className="group cursor-pointer grid lg:grid-cols-12 bg-white border border-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <div className="lg:col-span-7">{image}</div>
        <div className="lg:col-span-5 flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center mono text-[10px] tracking-[0.2em] uppercase text-white bg-primary px-3 py-2">
              Latest
            </span>
            {meta}
          </div>
          <div>
            <h2 className={`display text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.05] transition-colors duration-500 ${hoverTitle}`}>
              {post.title}
            </h2>
            <p className="mt-6 text-[15px] text-sand-600 leading-[1.85] line-clamp-4">{post.description}</p>
          </div>
          {cta}
        </div>
      </article>
    );
  }

  return (
    <article
      role="link"
      tabIndex={0}
      data-cursor="Read"
      onClick={handleClick}
      onKeyDown={onKeyDown}
      className="group cursor-pointer flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      {image}
      <div className="mt-6">{meta}</div>
      <h3
        className={`display text-[24px] md:text-[28px] leading-[1.15] mt-4 transition-colors duration-500 ${hoverTitle} ${
          light ? "!text-white group-hover:!text-ember" : ""
        }`}
      >
        {post.title}
      </h3>
      <p className={`mt-3 text-[14.5px] leading-[1.8] line-clamp-3 ${light ? "text-white/60" : "text-sand-600"}`}>
        {post.description}
      </p>
      <div className="mt-auto pt-6">{cta}</div>
    </article>
  );
};

export default BlogCard;
