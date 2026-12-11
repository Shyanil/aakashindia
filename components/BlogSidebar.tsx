import Link from "next/link";
import { blogHref, getAllCategories, getRecentPosts } from "@/lib/blog";

export default function BlogSidebar({
  activeQuery = "",
  activeCategory,
}: {
  activeQuery?: string;
  activeCategory?: string;
}) {
  const recent = getRecentPosts(5);
  const categories = getAllCategories();

  return (
    <aside className="blog-sidebar" aria-label="Blog sidebar">
      <section className="blog-widget">
        <h2 className="blog-widget-title">Search</h2>
        <form className="blog-search" action="/blog/" method="get" role="search">
          <label className="sr-only" htmlFor="blog-search-input">
            Search blog posts
          </label>
          <input
            id="blog-search-input"
            type="search"
            name="q"
            defaultValue={activeQuery}
            placeholder="Search articles..."
          />
          <button type="submit" className="btn btn-gold">
            Search
          </button>
        </form>
      </section>

      <section className="blog-widget">
        <h2 className="blog-widget-title">Recent Posts</h2>
        <ul className="blog-recent">
          {recent.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}/`}>{p.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="blog-widget">
        <h2 className="blog-widget-title">Categories</h2>
        <ul className="blog-cat-list">
          <li>
            <Link href="/blog/" aria-current={!activeCategory ? "true" : undefined}>
              <span>All Articles</span>
              <span>28</span>
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={blogHref(1, { category: c.slug })}
                aria-current={activeCategory === c.slug ? "true" : undefined}
              >
                <span>{c.name}</span>
                <span>{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
