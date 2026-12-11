import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogSidebar from "@/components/BlogSidebar";
import { ArrowRight, ChevronLeft, ChevronRight } from "@/components/icons";
import { site } from "@/lib/content";
import {
  BLOG_PER_PAGE,
  blogHref,
  blogPage,
  filterBlogPosts,
  parseBlogFilters,
  totalBlogPages,
} from "@/lib/blog";
import "./blog.css";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export function blogArchiveMetadata(page: number) {
  const title = page > 1 ? `Blog - Page ${page} - Aakash India` : blogPage.title;
  const url = blogHref(page);
  return {
    title,
    description: blogPage.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      url,
      title,
      description: blogPage.description,
      images: [{ url: blogPage.banner.src, width: blogPage.banner.width, height: blogPage.banner.height }],
    },
  };
}

const jsonLd = (page: number) => [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page > 1 ? `Blog - Page ${page} - Aakash India` : blogPage.title,
    description: blogPage.description,
    url: `${site.url}${blogHref(page)}`,
    isPartOf: { "@type": "WebSite", name: site.name, url: `${site.url}/` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: blogPage.heading, item: `${site.url}/blog/` },
    ],
  },
];

export function BlogArchiveShell({ searchParams, page }: { searchParams: SearchParams; page: number }) {
  return (
    <>
      <Header current={blogPage.path} />
      <main id="top">
        <section className="page-banner">
          <Image
            className="page-banner-img"
            src={blogPage.banner.src}
            alt=""
            fill
            sizes="100vw"
            quality={60}
            preload
          />
          <div className="page-banner-inner container">
            <h1>{blogPage.heading}</h1>
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Homepage</Link>
                </li>
                <li aria-current="page">
                  <ArrowRight /> {blogPage.heading}
                </li>
              </ol>
            </nav>
          </div>
        </section>

        <section className="container" aria-label="Blog articles">
          <Suspense fallback={<ArchiveContent filters={{}} page={page} />}>
            <ArchiveResults searchParams={searchParams} page={page} />
          </Suspense>
        </section>
      </main>
      <Footer />
      {jsonLd(page).map((d) => (
        <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}

async function ArchiveResults({ searchParams, page }: { searchParams: SearchParams; page: number }) {
  const sp = await searchParams;
  return <ArchiveContent filters={parseBlogFilters(sp)} page={page} />;
}

function ArchiveContent({ filters, page }: { filters: { q?: string; category?: string }; page: number }) {
  const matches = filterBlogPosts(filters);
  const pages = totalBlogPages(matches.length);
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * BLOG_PER_PAGE;
  const shown = matches.slice(start, start + BLOG_PER_PAGE);
  const hasFilter = Boolean(filters.q || filters.category);

  return (
    <div className="blog-shell">
      <div className="blog-main">
        {(hasFilter || matches.length > 0) && (
          <div className="blog-status" role="status">
            <span>
              {matches.length === 0
                ? "No articles matched your search."
                : `Showing ${start + 1}–${start + shown.length} of ${matches.length} articles`}
            </span>
            {hasFilter && (
              <Link className="blog-clear" href="/blog/">
                View all articles
              </Link>
            )}
          </div>
        )}

        {shown.length > 0 ? (
          <ul className="blog-list">
            {shown.map((p, i) => (
              <li key={p.slug}>
                <article className="blog-card">
                  <Link href={`/${p.slug}/`} className="blog-card-img" tabIndex={-1} aria-hidden="true">
                    <Image
                      src={p.image.src}
                      width={p.image.width}
                      height={p.image.height}
                      alt={p.image.alt}
                      sizes="(max-width: 639px) 100vw, 260px"
                      quality={92}
                      loading={i < 2 ? "eager" : "lazy"}
                    />
                  </Link>
                  <div className="blog-card-body">
                    <ul className="blog-cats" aria-label="Categories">
                      {p.categories.map((c) => (
                        <li key={c.slug}>
                          <Link href={blogHref(1, { category: c.slug })}>{c.name}</Link>
                        </li>
                      ))}
                    </ul>
                    <h2 className="blog-card-title">
                      <Link href={`/${p.slug}/`}>{p.title}</Link>
                    </h2>
                    <p className="blog-meta">
                      By <strong>{site.name}</strong>, <time dateTime={p.dateIso}>{p.date}</time>
                    </p>
                    <p className="blog-excerpt">{p.excerpt}</p>
                    <Link className="blog-readmore" href={`/${p.slug}/`}>
                      Read More <ArrowRight />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="blog-empty">
            <p>No blog posts match your filter.</p>
            <Link className="btn btn-gold" href="/blog/">
              Back to all articles
            </Link>
          </div>
        )}

        {pages > 1 && (
          <nav className="blog-pagination" aria-label="Blog pagination">
            {currentPage > 1 && (
              <Link className="blog-page" href={blogHref(currentPage - 1, filters)} aria-label="Previous page">
                <ChevronLeft />
              </Link>
            )}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                className="blog-page"
                href={blogHref(n, filters)}
                aria-current={n === currentPage ? "page" : undefined}
              >
                {n}
              </Link>
            ))}
            {currentPage < pages && (
              <Link className="blog-page" href={blogHref(currentPage + 1, filters)} aria-label="Next page">
                <ChevronRight />
              </Link>
            )}
          </nav>
        )}
      </div>

      <BlogSidebar activeQuery={filters.q ?? ""} activeCategory={filters.category} />
    </div>
  );
}
