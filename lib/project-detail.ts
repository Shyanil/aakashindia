import type { Img } from "./content";
import type { Field } from "./forms";

export type ProjectNavLink = { label: string; href: string };

export type ProjectMetaItem = { label: string; value: string; compact?: boolean };

export type ProjectHighlight = {
  variant: "cream" | "navy";
  icon:
    | { kind: "opal"; name: string }
    | { kind: "building" }
    | { kind: "svg"; src: string }
    | { kind: "image"; image: Img };
  kicker: string;
  title: string;
};

export type ProjectAmenity = {
  icon: { kind: "opal"; name: string } | { kind: "image"; image: Img };
  label: string;
};

export type ProjectPlanSubTab = {
  label: string;
  image: Img;
};

export type ProjectPlanTab = {
  label: string;
  image?: Img;
  subTabs?: ProjectPlanSubTab[];
};

export type ProjectGalleryGroup = {
  label: string;
  photos: Img[];
};

export type ProjectTransportItem = {
  label: string;
  distance: string;
};

export type ProjectEventItem = {
  title: string;
  description: string;
  image: Img;
};

export type ProjectVideoCard = {
  href: string;
  ariaLabel: string;
  thumbnail: Img;
};

export type ProjectDetail = {
  slug: string;
  path: string;
  seoTitle: string;
  description: string;
  title: string;
  banner: Img;
  ogImage: Img;
  menu: ProjectNavLink[];
  overview: {
    heading: string;
    image: Img;
    paragraphs: string[];
    meta: ProjectMetaItem[];
  };
  highlights?: ProjectHighlight[];
  walkthrough?: {
    heading: string;
    videoId: string;
    poster: Img;
    brochureLabel: string;
  };
  amenities?: {
    heading: string;
    subtitle: string;
    items: ProjectAmenity[];
  };
  plans?: {
    heading: string;
    tabs: ProjectPlanTab[];
    note: string;
  };
  gallery?: {
    heading: string;
    groups: ProjectGalleryGroup[];
  };
  constructionUpdate?: {
    heading: string;
    href: string;
    background: Img;
  };
  location?: {
    heading: string;
    mapTitle: string;
    mapEmbedUrl: string;
    addressHeading: string;
    address: string;
    transportHeading: string;
    transportLeft: ProjectTransportItem[];
    transportRight: ProjectTransportItem[];
  };
  events?: {
    superHeading: string;
    heading: string;
    items: ProjectEventItem[];
  };
  testimonials?: {
    heading: string;
    items: ProjectVideoCard[];
  };
  enquiry?: {
    heading: string;
    subtitle: string;
    formName: string;
    fields: Field[];
    brochureLabel: string;
    complaintPhoneLabel: string;
    complaintPhoneHref: string;
    complaintEmail: string;
  };
  brochureModal?: {
    heading: string;
    formName: string;
    background: Img;
    fields: Field[];
  };
  whatsappMessage: string;
  jsonLd: Record<string, unknown>[];
};
