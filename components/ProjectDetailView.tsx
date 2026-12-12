import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";
import VideoLite from "./VideoLite";
import LeadForm from "./LeadForm";
import ProjectSectionNav from "./ProjectSectionNav";
import ProjectPlansTabs from "./ProjectPlansTabs";
import ProjectGallery from "./ProjectGallery";
import ProjectEventsCarousel from "./ProjectEventsCarousel";
import ProjectTestimonialsCarousel from "./ProjectTestimonialsCarousel";
import { BrochureButton, BrochureModalProvider } from "./BrochureModal";
import { BuildingRegular, MapMarker } from "./icons";
import type { ProjectDetail, ProjectHighlight } from "@/lib/project-detail";

function HighlightIcon({ icon }: { icon: ProjectHighlight["icon"] }) {
  switch (icon.kind) {
    case "opal":
      return <i className={`opal-icon-${icon.name}`} aria-hidden="true" />;
    case "building":
      return <BuildingRegular />;
    case "svg":
      return (
        // Native <img> avoids next/image SVG restriction while serving a static vector asset.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon.src} alt="" width={55} height={55} />
      );
    case "image":
      return <Image src={icon.image.src} width={icon.image.width} height={icon.image.height} alt="" sizes="55px" />;
  }
}

export default function ProjectDetailView({ project }: { project: ProjectDetail }) {
  const {
    overview,
    highlights,
    walkthrough,
    amenities,
    plans,
    gallery,
    constructionUpdate,
    location,
    events,
    testimonials,
    enquiry,
    brochureModal,
  } = project;

  const pageBody = (
    <>
      <Header current="/portfolio/" />
      <main id="top">
        <section className="page-banner pj-banner">
          <Image
            className="page-banner-img"
            src={project.banner.src}
            alt={project.banner.alt}
            fill
            sizes="100vw"
            quality={60}
            preload
          />
          <div className="page-banner-inner container">
            <h1>{project.title}</h1>
          </div>
        </section>

        <ProjectSectionNav items={project.menu} />

        {/* Overview */}
        <section id="overview" className="pj-overview pj-section-anchor" aria-labelledby="pj-overview-title">
          <h2 id="pj-overview-title" className="pj-h2 pj-overview-title">
            {overview.heading}
          </h2>
          <div className="pj-overview-grid">
            <div className="pj-overview-main">
              <div className="pj-overview-img">
                <Image
                  src={overview.image.src}
                  width={overview.image.width}
                  height={overview.image.height}
                  alt={overview.image.alt}
                  sizes="(max-width: 767px) 100vw, 450px"
                />
              </div>
              <div className="pj-overview-copy">
                {overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <ul className="pj-meta-list">
              {overview.meta.map((item) => (
                <li key={item.label} className={item.compact ? "is-compact" : undefined}>
                  <span className="pj-meta-title">{item.label}</span>
                  <span className="pj-meta-value">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Feature highlight cards */}
        {highlights && highlights.length > 0 && (
          <section className="pj-highlights" aria-label="Project highlights">
            <div className="pj-highlights-grid">
              {highlights.map((card) => (
                <div key={card.title} className={`pj-highlight-card pj-highlight-card--${card.variant}`}>
                  <div className="pj-highlight-icon">
                    <HighlightIcon icon={card.icon} />
                  </div>
                  <h3 className="pj-highlight-kicker">{card.kicker}</h3>
                  <p className="pj-highlight-title">{card.title}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Walkthrough */}
        {walkthrough && (
          <section id="video" className="pj-walkthrough pj-section-anchor" aria-labelledby="pj-video-title">
            <h2 id="pj-video-title" className="pj-h2">
              {walkthrough.heading}
            </h2>
            <div className="pj-walkthrough-player">
              <VideoLite videoId={walkthrough.videoId} title={`${project.title} Walkthrough`} poster={walkthrough.poster} />
            </div>
            {brochureModal && (
              <div className="pj-walkthrough-cta">
                <BrochureButton label={walkthrough.brochureLabel} />
              </div>
            )}
          </section>
        )}

        {/* Amenities */}
        {amenities && (
          <section id="amenities" className="pj-amenities pj-section-anchor" aria-labelledby="pj-amenities-title">
            <div className="pj-amenities-inner">
              <h2 id="pj-amenities-title" className="pj-h2 pj-amenities-title">
                {amenities.heading}
              </h2>
              <p className="pj-amenities-sub">{amenities.subtitle}</p>
              <ul className="pj-amenities-grid">
                {amenities.items.map((item) => {
                  const lines = item.label.split("\n");
                  return (
                    <li key={item.label} className="pj-amenity">
                      <div className="pj-amenity-icon" aria-hidden="true">
                        {item.icon.kind === "opal" ? (
                          <i className={`opal-icon-${item.icon.name}`} />
                        ) : item.icon.image.src.endsWith(".svg") ? (
                          // Native <img> avoids next/image SVG restriction for static vector icons.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.icon.image.src} width={70} height={70} alt="" />
                        ) : (
                          <Image
                            src={item.icon.image.src}
                            width={item.icon.image.width}
                            height={item.icon.image.height}
                            alt=""
                            sizes="70px"
                          />
                        )}
                      </div>
                      <p className="pj-amenity-label">
                        {lines.map((line, idx) => (
                          <span key={line}>
                            {line}
                            {idx < lines.length - 1 && <br />}
                          </span>
                        ))}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* Plans */}
        {plans && (
          <section id="site_plan" className="pj-plans pj-section-anchor" aria-labelledby="unit_plans">
            <h2 id="unit_plans" className="pj-h2 pj-h2--center pj-section-anchor">
              {plans.heading}
            </h2>
            <ProjectPlansTabs tabs={plans.tabs} note={plans.note} />
          </section>
        )}

        {/* Gallery */}
        {gallery && (
          <section id="gallery" className="pj-gallery-section pj-section-anchor" aria-labelledby="pj-gallery-title">
            <div className="pj-gallery-inner">
              <h2 id="pj-gallery-title" className="pj-h2">
                {gallery.heading}
              </h2>
              <ProjectGallery groups={gallery.groups} />
            </div>
          </section>
        )}

        {/* Construction Update */}
        {constructionUpdate && (
          <section className="pj-construction" aria-label={constructionUpdate.heading}>
            <Image
              className="pj-construction-bg"
              src={constructionUpdate.background.src}
              alt=""
              fill
              sizes="100vw"
              quality={60}
            />
            <div className="pj-construction-inner">
              <a
                className="pj-construction-play"
                href={constructionUpdate.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${constructionUpdate.heading}`}
              >
                <i className="opal-icon-play" aria-hidden="true" />
              </a>
              <h2 className="pj-construction-title">
                <a href={constructionUpdate.href} target="_blank" rel="noopener noreferrer">
                  {constructionUpdate.heading}
                </a>
              </h2>
            </div>
          </section>
        )}

        {/* Location */}
        {location && (
          <section id="location" className="pj-location-section pj-section-anchor" aria-labelledby="pj-location-title">
            <div className="pj-location-inner">
              <h2 id="pj-location-title" className="pj-h2">
                {location.heading}
              </h2>
              <div className="pj-location-grid">
                <div className="pj-location-map">
                  <iframe
                    loading="lazy"
                    src={location.mapEmbedUrl}
                    title={location.mapTitle}
                    aria-label={location.mapTitle}
                  />
                </div>
                <div className="pj-location-card">
                  <h3 className="pj-location-sub">{location.addressHeading}</h3>
                  <p className="pj-location-addr">{location.address}</p>
                  <h3 className="pj-location-sub pj-location-sub--transport">{location.transportHeading}</h3>
                  <div className="pj-transport-cols">
                    {[location.transportLeft, location.transportRight].map((col, idx) => (
                      <ul key={idx} className="pj-transport-list">
                        {col.map((item) => (
                          <li key={item.label}>
                            <MapMarker aria-hidden="true" />
                            <span>
                              {item.label}: <strong>{item.distance}</strong>
                            </span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Life at Riviera & Our Events */}
        {events && (
          <section className="pj-events" aria-labelledby="pj-events-title">
            <p className="pj-super-heading">{events.superHeading}</p>
            <h2 id="pj-events-title" className="pj-h2">
              {events.heading}
            </h2>
            <ProjectEventsCarousel items={events.items} />
          </section>
        )}

        {/* Our Testimonial */}
        {testimonials && (
          <section className="pj-testimonials" aria-labelledby="pj-testimonials-title">
            <h2 id="pj-testimonials-title" className="pj-h2">
              {testimonials.heading}
            </h2>
            <ProjectTestimonialsCarousel items={testimonials.items} />
          </section>
        )}

        {/* Enquiry */}
        {enquiry && (
          <section id="enquiry" className="pj-enquiry pj-section-anchor" aria-labelledby="pj-enquiry-title">
            <div className="pj-enquiry-head">
              <h2 id="pj-enquiry-title" className="pj-h2">
                {enquiry.heading}
              </h2>
              <p>{enquiry.subtitle}</p>
            </div>
            <div className="pj-enquiry-form">
              <LeadForm id={`${project.slug}-enquiry`} name={enquiry.formName} fields={enquiry.fields} submitLabel="Submit" />
            </div>
            {brochureModal && (
              <div className="pj-enquiry-brochure">
                <BrochureButton label={enquiry.brochureLabel} />
              </div>
            )}
            <p className="pj-enquiry-notice">
              If any of our persons ask for cash payment, kindly call or inform directly at{" "}
              <a href={enquiry.complaintPhoneHref}>{enquiry.complaintPhoneLabel}</a>
              <br />
              or raise your complain to <a href={`mailto:${enquiry.complaintEmail}`}>{enquiry.complaintEmail}</a>
            </p>
          </section>
        )}
      </main>
      <Footer />
      {project.jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  );

  if (!brochureModal) return pageBody;

  return (
    <BrochureModalProvider
      heading={brochureModal.heading}
      formName={brochureModal.formName}
      background={brochureModal.background}
      fields={brochureModal.fields}
    >
      {pageBody}
    </BrochureModalProvider>
  );
}
