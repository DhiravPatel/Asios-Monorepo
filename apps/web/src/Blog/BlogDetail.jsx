/* eslint-disable react/prop-types */
import { useMemo, useRef } from "react";
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Breadcrumb from "../Breadcrumb";
import BlogCard from "./BlogCard";
import { useGetAllBlogs } from "../hooks/Blog/BlogHook";
import { cldHero } from "../utils/cloudinary";
import {
  EASE,
  ImageReveal,
  Reveal,
  SectionHeading,
  SplitText,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "../motion";
import { formatDate, readingTime, slugify, stripHtml, toPost } from "./blogUtils";

const Shell = ({ children }) => (
  <main className="bg-paper">
    <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Journal", to: "/blog" }]} />
    <div className="min-h-[60vh] flex items-center justify-center text-center px-6">{children}</div>
  </main>
);

// Reading column with a sticky progress rail. Owns its own scroll tracking so
// the ref is always mounted alongside the hook.
const ArticleBody = ({ content }) => {
  const articleRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start 0.6", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const percent = useTransform(
    progress,
    (v) => `${String(Math.round(Math.min(1, Math.max(0, v)) * 100)).padStart(2, "0")}%`
  );

  return (
    <div className="shell py-14 md:py-24">
      <div className="grid lg:grid-cols-12 gap-10">
        <aside className="hidden lg:block lg:col-span-2">
          <div className="sticky top-36 flex flex-col gap-4">
            <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Reading</span>
            <motion.span className="display text-[40px] leading-none tabular-nums">{percent}</motion.span>
            <span className="relative block w-px h-40 bg-ink/15 overflow-hidden">
              <motion.span className="absolute inset-0 bg-primary origin-top" style={{ scaleY: progress }} />
            </span>
          </div>
        </aside>

        <article ref={articleRef} className="relative lg:col-span-8 min-w-0">
          <Reveal y={28} amount={0.02} className="max-w-[760px] mx-auto">
            <div className="prose-blog break-words">
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>

            <div className="mt-16 pt-10 border-t border-ink/15 flex flex-wrap items-center justify-between gap-6">
              <Link to="/blog" className="btn-link">
                <FiArrowLeft className="w-4 h-4" /> All Posts
              </Link>
              <Link to="/contact" className="btn-link">
                Get in Touch <FiArrowUpRight className="arrow w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </article>
      </div>
    </div>
  );
};

const BlogDetail = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  // The card hands the post over in router state; on a direct visit or a
  // refresh we resolve it from the journal list by slug (or id) instead.
  const { data: rawPosts, loading: listLoading, error: listError } = useGetAllBlogs();
  const allPosts = useMemo(() => (rawPosts || []).map(toPost), [rawPosts]);

  const post = useMemo(() => {
    if (state?.post) return state.post;
    return allPosts.find((p) => slugify(p.title) === id || String(p.id) === id) || null;
  }, [state, allPosts, id]);

  const loading = !post && listLoading;
  const error = !post && listError ? listError.message || "Failed to load this post." : null;

  const more = useMemo(
    () => allPosts.filter((p) => !post || slugify(p.title) !== slugify(post.title)).slice(0, 3),
    [allPosts, post]
  );

  const formattedDate = formatDate(post?.$createdAt);
  const minutes = readingTime(post?.content);

  const metaTitle = post?.title
    ? `${post.title} | Asios Global Journal`
    : "Asios Global Journal";
  const metaDescription = post?.content
    ? stripHtml(post.content).substring(0, 160).trim()
    : "Notes from Asios Global — industry updates, product stories, and field notes.";
  const metaImage = post?.imageUrl || "/asios_logo.svg";
  const metaUrl = typeof window !== "undefined" ? `${window.location.origin}/blog/${id}` : "";

  if (loading) {
    return (
      <Shell>
        <div className="flex flex-col items-center gap-5">
          <div className="animate-spin rounded-full h-10 w-10 border border-sand-300 border-t-primary" />
          <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">Opening the journal</span>
        </div>
      </Shell>
    );
  }

  if (error) {
    return (
      <Shell>
        <div>
          <p className="display text-3xl mb-3">Something went wrong</p>
          <p className="text-sand-500 text-[14px] mb-6">{error}</p>
          <Link to="/blog" className="btn-link">
            Return to Journal <FiArrowUpRight className="arrow w-4 h-4" />
          </Link>
        </div>
      </Shell>
    );
  }

  if (!post) {
    return (
      <Shell>
        <div>
          <p className="display text-3xl mb-4">Post not found</p>
          <Link to="/blog" className="btn-link">
            Return to Journal <FiArrowUpRight className="arrow w-4 h-4" />
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <main className="bg-paper">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={metaImage} />
        <meta property="og:url" content={metaUrl} />
        <meta property="og:site_name" content="Asios Global" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={metaImage} />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Asios Global" />
        <link rel="canonical" href={metaUrl} />
      </Helmet>

      <Breadcrumb
        items={[{ label: "Home", to: "/" }, { label: "Journal", to: "/blog" }, { label: post.title }]}
      />

      {/* Title block — keyed so it replays when moving between stories */}
      <header key={`head-${post.title}`} className="relative overflow-hidden">
        <div className="absolute inset-0 tile-grid opacity-60 pointer-events-none" />
        <div className="relative shell pt-10 md:pt-16 pb-12 md:pb-16">
          <motion.button
            type="button"
            onClick={() => navigate(-1)}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="group inline-flex items-center gap-3 mono text-[11px] tracking-[0.2em] uppercase text-sand-600 hover:text-ink transition-colors mb-10 md:mb-14"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-ink/20 transition-all duration-500 ease-editorial group-hover:bg-ink group-hover:border-ink group-hover:text-white group-hover:-translate-x-1">
              <FiArrowLeft className="w-3.5 h-3.5" />
            </span>
            Back
          </motion.button>

          <motion.div
            className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-7"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            <span className="block h-px w-12 bg-primary" />
            <span className="eyebrow">Journal</span>
            {formattedDate && (
              <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">· {formattedDate}</span>
            )}
            {minutes > 0 && (
              <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-sand-500">· {minutes} min read</span>
            )}
          </motion.div>

          <SplitText
            as="h1"
            immediate
            delay={0.35}
            stagger={0.045}
            className="display text-[38px] sm:text-5xl md:text-5xl lg:text-[64px] leading-[1.02] max-w-[1100px]"
          >
            {post.title}
          </SplitText>
        </div>
      </header>

      {/* Cover */}
      {post.imageUrl && (
        <div className="shell">
          <ImageReveal
            key={post.imageUrl}
            src={cldHero(post.imageUrl)}
            alt={post.title}
            loading="eager"
            parallax={36}
            delay={0.35}
            className="w-full h-[300px] sm:h-[420px] md:h-[560px] lg:h-[660px] bg-bone"
          />
        </div>
      )}

      <ArticleBody key={`body-${post.title}`} content={post.content} />

      {/* Keep reading */}
      {more.length > 0 && (
        <section className="section surface-dark relative overflow-hidden">
          <div className="absolute inset-0 tile-grid-light opacity-60 pointer-events-none" />
          <div className="absolute -top-40 right-0 w-[560px] h-[420px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />
          <div className="relative shell">
            <div className="flex flex-wrap items-end justify-between gap-8 mb-12 md:mb-16">
              <SectionHeading
                light
                eyebrow="Journal"
                size="display-md"
                title={
                  <>
                    Keep <em className="display-italic text-ember">reading.</em>
                  </>
                }
              />
              <Reveal delay={0.2}>
                <Link to="/blog" className="btn-link btn-link--light">
                  All Posts <FiArrowUpRight className="arrow w-4 h-4" />
                </Link>
              </Reveal>
            </div>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.9, delay: i * 0.09, ease: EASE }}
                >
                  <BlogCard post={p} light />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default BlogDetail;
