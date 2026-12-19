import { useMemo } from "react";
import BlogCard from "./BlogCard";
import { useGetAllBlogs } from "../hooks/Blog/BlogHook";
import SkeletonLoader from "../SkeletonLoader";
import PageHero from "../PageHero";
import banner from "../assets/Tiles1.webp";
import { EASE, Reveal, SectionHeading, motion } from "../motion";
import { toPost } from "./blogUtils";

const SKELETON_COUNT = 6;

const Blog = () => {
  const { data: rawPosts, loading, error } = useGetAllBlogs();

  const blogPosts = useMemo(() => (rawPosts || []).map(toPost), [rawPosts]);
  const [lead, ...rest] = blogPosts;

  return (
    <main className="bg-paper">
      <PageHero
        image={banner}
        eyebrow="Journal"
        title="Notes from the"
        italicTitle="Asios journal."
        description="Industry updates, product stories, and field notes. A curated read for designers, specifiers, and anyone curious about what makes a surface endure."
        height="medium"
      />

      <section className="section relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[520px] tile-grid opacity-60 pointer-events-none" />
        <div className="relative shell">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
            <SectionHeading
              className="lg:col-span-8"
              index="01"
              eyebrow="Latest Stories"
              title={
                <>
                  Field notes, <em className="display-italic text-primary">freshly filed.</em>
                </>
              }
            />
            {!loading && !error && blogPosts.length > 0 && (
              <Reveal
                delay={0.2}
                className="lg:col-span-4 lg:text-right mono text-[11px] tracking-[0.2em] uppercase text-sand-500"
              >
                {String(blogPosts.length).padStart(2, "0")} {blogPosts.length === 1 ? "story" : "stories"}
              </Reveal>
            )}
          </div>

          {loading ? (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <div key={`skeleton-${i}`}>
                  <div className="aspect-[4/5]">
                    <SkeletonLoader width="100%" height="100%" borderRadius="0" />
                  </div>
                  <div className="mt-6">
                    <SkeletonLoader width="40%" height="11px" />
                  </div>
                  <div className="mt-4">
                    <SkeletonLoader width="90%" height="24px" />
                  </div>
                  <div className="mt-3">
                    <SkeletonLoader width="70%" height="14px" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-center py-24 border border-dashed border-ink/20"
            >
              <p className="text-primary text-[15px]">
                {error?.message || "Failed to load posts. Please try again."}
              </p>
            </motion.div>
          ) : blogPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-center py-24 border border-dashed border-ink/20"
            >
              <p className="text-sand-500 text-[15px]">No posts published yet.</p>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 1, ease: EASE }}
              >
                <BlogCard post={lead} variant="feature" />
              </motion.div>

              {rest.length > 0 && (
                <div className="mt-16 md:mt-24 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.9, delay: (i % 3) * 0.09, ease: EASE }}
                    >
                      <BlogCard post={post} index={i + 2} />
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default Blog;
