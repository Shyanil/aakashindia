import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight } from "@/components/icons";
import { site } from "@/lib/content";
import { newsletters, newslettersPage } from "@/lib/newsletters";
import "./newsletters.css";

export const metadata: Metadata = {
  title: newslettersPage.title,
  description: newslettersPage.description,
  alternates: { canonical: newslettersPage.path },
  openGraph: {
    type: "article",
    url: newslettersPage.path,
    title: newslettersPage.title,
    description: newslettersPage.description,
    images: [
      {
        url: newslettersPage.ogImage.src,
        width: newslettersPage.ogImage.width,
        height: newslettersPage.ogImage.height,
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: newslettersPage.heading, item: `${site.url}${newslettersPage.path}` },
  ],
};

export default function NewslettersPage() {
  return (
    <>
      <Header current={newslettersPage.path} />
      <main id="top">
        {/* Page title bar */}
        <section className="page-banner">
          <Image className="page-banner-img" src={newslettersPage.banner.src} alt="" fill sizes="100vw" quality={60} preload />
          <div className="page-banner-inner container">
            <h1>{newslettersPage.heading}</h1>
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb">
                <li>
                  <Link href="/">Homepage</Link>
                </li>
                <li aria-current="page">
                  <ArrowRight /> {newslettersPage.heading}
                </li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Newsletters archive */}
        <section className="nl-section" aria-label="Newsletters">
          <div className="container">
            <ul className="nl-grid">
              {newsletters.map((item) => (
                <li key={item.title}>
                  <article className="nl-card">
                    <figure className="nl-card-figure">
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        <Image
                          src={item.image.src}
                          width={item.image.width}
                          height={item.image.height}
                          alt={item.image.alt}
                          sizes="(max-width: 639px) 100vw, (max-width: 991px) 50vw, 370px"
                        />
                      </a>
                    </figure>
                    <div className="nl-card-body">
                      <h2 className="nl-card-title">
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.title}
                        </a>
                      </h2>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
