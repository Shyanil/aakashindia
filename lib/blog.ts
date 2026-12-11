// Blog helpers, pagination, and metadata for /blog/ and single post routes (/<slug>/).

import type { Img } from "./content";
import { blogPosts, type BlogPost, type BlogTerm } from "./blog-data";

export type { BlogPost, BlogTerm };
export { blogPosts };

export const BLOG_PER_PAGE = 10;

export const blogPage = {
  title: "Blog - Aakash India",
  description:
    "Explore insights, home-buying guides, RERA tips, Vastu advice, and real estate updates in Jamshedpur from Aakash India.",
  path: "/blog/",
  heading: "Blog",
  banner: {
    src: "/images/aakash-india/2024-02-blog.webp",
    width: 1920,
    height: 1280,
    alt: "",
  } satisfies Img,
};

export function blogHref(page = 1, filters?: { q?: string; category?: string }): string {
  const base = page > 1 ? `/blog/page/${page}/` : "/blog/";
  const params = new URLSearchParams();
  if (filters?.category) params.set("category", filters.category);
  if (filters?.q) params.set("q", filters.q);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function parseBlogFilters(sp: Record<string, string | string[] | undefined>): { q?: string; category?: string } {
  const pick = (k: string) => {
    const v = sp[k];
    const s = Array.isArray(v) ? v[0] : v;
    return s?.trim() || undefined;
  };
  return { q: pick("q"), category: pick("category") };
}

export function filterBlogPosts(filters: { q?: string; category?: string }): BlogPost[] {
  const q = filters.q?.toLowerCase();
  const cat = filters.category?.toLowerCase();
  return blogPosts.filter((p) => {
    if (cat && !p.categories.some((c) => c.slug.toLowerCase() === cat)) return false;
    if (q) {
      const haystack = `${p.title} ${p.excerpt} ${p.categories.map((c) => c.name).join(" ")}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function totalBlogPages(count = blogPosts.length): number {
  return Math.max(1, Math.ceil(count / BLOG_PER_PAGE));
}

export function extraBlogPages(): string[] {
  const pages: string[] = [];
  for (let i = 2; i <= totalBlogPages(); i++) pages.push(String(i));
  return pages;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string): { previous?: BlogPost; next?: BlogPost } {
  const idx = blogPosts.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  // Posts are newest-first: older post is "Previous Post" (idx + 1), newer post is "Next Post" (idx - 1), matching WordPress.
  return {
    previous: blogPosts[idx + 1],
    next: blogPosts[idx - 1],
  };
}

export function getRecentPosts(limit = 5): BlogPost[] {
  return blogPosts.slice(0, limit);
}

export function getAllCategories(): { slug: string; name: string; count: number }[] {
  const map = new Map<string, { slug: string; name: string; count: number }>();
  for (const p of blogPosts) {
    for (const c of p.categories) {
      const existing = map.get(c.slug);
      if (existing) existing.count++;
      else map.set(c.slug, { slug: c.slug, name: c.name, count: 1 });
    }
  }
  return [...map.values()];
}
