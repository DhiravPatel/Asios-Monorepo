// Shared helpers for the journal pages.
export const slugify = (str = "") =>
  String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const stripHtml = (html = "") =>
  String(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const formatDate = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" });
};

// Minutes to read at ~220 words a minute.
export const readingTime = (html = "") => {
  const words = stripHtml(html).trim().split(/\s+/).filter(Boolean).length;
  return words ? Math.max(1, Math.round(words / 220)) : 0;
};

// Normalise an API post into the shape the cards and the detail page use.
export const toPost = (post, index = 0) => {
  const created = post.$createdAt || post.createdAt;
  return {
    id: post.$id || post._id || index + 1,
    date: formatDate(created),
    title: post.title,
    description: stripHtml(post.content).substring(0, 160).trim() + "…",
    imageUrl: post.imageUrl,
    content: post.content,
    $createdAt: created,
  };
};
