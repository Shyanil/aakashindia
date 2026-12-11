import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ChevronLeft } from "@/components/icons";
import { site } from "@/lib/content";
import { blogHref, blogPage, blogPosts, getAdjacentPosts, getPostBySlug } from "@/lib/blog";
import "../blog/blog.css";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `/${post.slug}/`;
  return {
    title: post.seoTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seoTitle,
      description: post.description,
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime,
      images: [
        {
          url: post.image.src,
          width: post.image.width,
          height: post.image.height,
        },
      ],
    },
  };
}

export default async function BlogPostPage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(post.slug);
  const url = `${site.url}/${post.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: `${site.url}${post.image.src}`,
      datePublished: post.publishedTime,
      dateModified: post.modifiedTime,
      author: { "@type": "Organization", name: site.name, url: `${site.url}/` },
      publisher: { "@type": "Organization", name: site.name, url: `${site.url}/` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <>
      <Header current="/blog/" />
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
            <h1>{post.title}</h1>
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Homepage</Link>
                </li>
                <li>
                  <ArrowRight /> <Link href="/blog/">Blog</Link>
                </li>
                <li aria-current="page">
                  <ArrowRight /> {post.title}
                </li>
              </ol>
            </nav>
          </div>
        </section>

        <section className="container" aria-label={post.title}>
          <div className="blog-single">
            <article className="blog-article">
              <div className="blog-article-thumb">
                <Image
                  src={post.image.src}
                  width={post.image.width}
                  height={post.image.height}
                  alt={post.image.alt}
                  sizes="(max-width: 767px) 100vw, 680px"
                  quality={92}
                  preload
                />
              </div>
              <div className="blog-article-body">
                <ul className="blog-cats" aria-label="Categories">
                  {post.categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={blogHref(1, { category: c.slug })}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
                <p className="blog-meta">
                  By <strong>{site.name}</strong>, <time dateTime={post.dateIso}>{post.date}</time>
                </p>

                <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

                {post.tags.length > 0 && (
                  <ul className="blog-tags" aria-label="Tags">
                    {post.tags.map((t) => (
                      <li key={t.slug} className="blog-tag">
                        #{t.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>

            {(previous || next) && (
              <nav className="blog-post-nav" aria-label="Post navigation">
                {previous && (
                  <Link href={`/${previous.slug}/`}>
                    <span className="blog-post-nav-label">
                      <ChevronLeft /> Previous Post
                    </span>
                    <span className="blog-post-nav-title">{previous.title}</span>
                  </Link>
                )}
                {next && (
                  <Link href={`/${next.slug}/`} className="blog-post-nav-next">
                    <span className="blog-post-nav-label">
                      Next Post <ArrowRight />
                    </span>
                    <span className="blog-post-nav-title">{next.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer />
      {jsonLd.map((d) => (
        <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
