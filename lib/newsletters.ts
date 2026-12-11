// Newsletters page content, transcribed from https://aakashindia.in/newsletters/ (WordPress HTML).
// All newsletter PDFs and cover images are stored locally under public/ so the page has no runtime dependency on the old WordPress host.

import type { Img } from "./content";

const IMG = "/images/aakash-india";

export type NewsletterItem = {
  title: string;
  href: string;
  image: Img;
};

export const newslettersPage = {
  title: "Newsletters - Aakash India",
  description: "August 2026 April 2026 JANUARY 2026 AUGUST 2025 MAY to DECEMBER 2024 July 2024 APRIL 2024",
  path: "/newsletters/",
  heading: "Newsletters",
  banner: {
    src: `${IMG}/2024-01-project-page-scaled.webp`,
    width: 2400,
    height: 1352,
    alt: "",
  } satisfies Img,
  ogImage: {
    src: `${IMG}/2025-07-pexels-pavel-danilyuk-7937319-scaled.webp`,
    width: 2400,
    height: 1602,
  },
};

// Exact sequence from https://aakashindia.in/newsletters/, linked to local PDFs under public/newsletters/.
export const newsletters: NewsletterItem[] = [
  {
    title: "August 2026",
    href: "/newsletters/august-2026.pdf",
    image: {
      src: `${IMG}/2025-07-pexels-pavel-danilyuk-7937319-scaled.webp`,
      width: 2400,
      height: 1602,
      alt: "August 2026 Newsletter",
    },
  },
  {
    title: "April 2026",
    href: "/newsletters/april-2026.pdf",
    image: {
      src: `${IMG}/2023-07-pngtree-3d-rendered-logo-of-white-real-estate-houses-image_3828187.webp`,
      width: 640,
      height: 359,
      alt: "April 2026 Newsletter",
    },
  },
  {
    title: "JANUARY 2026",
    href: "/newsletters/january-2026.pdf",
    image: {
      src: `${IMG}/2025-11-getting-home-loan-top-up-to-be-difficult-especially-for-speculative-investment-in-stock-market-as-rbi-tightens-norms.webp`,
      width: 1600,
      height: 900,
      alt: "JANUARY 2026 Newsletter",
    },
  },
  {
    title: "AUGUST 2025",
    href: "/newsletters/august-2025.pdf",
    image: {
      src: `${IMG}/2025-11-cost-considerations-on-roof-replacement-1.webp`,
      width: 1792,
      height: 1024,
      alt: "AUGUST 2025 Newsletter",
    },
  },
  {
    title: "MAY to DECEMBER 2024",
    href: "/newsletters/may-to-december-2024.pdf",
    image: {
      src: `${IMG}/2024-04-dalle-real-estate-investment.webp`,
      width: 1792,
      height: 1024,
      alt: "MAY to DECEMBER 2024 Newsletter",
    },
  },
  {
    title: "July 2024",
    href: "/newsletters/july-2024.pdf",
    // Source pngmagic.com URL returns 404; use local real-estate image so the card renders cleanly.
    image: {
      src: `${IMG}/2025-07-real-estate-services.webp`,
      width: 868,
      height: 579,
      alt: "July 2024 Newsletter",
    },
  },
  {
    title: "APRIL 2024",
    href: "/newsletters/april-2024.pdf",
    image: {
      src: `${IMG}/2024-03-dalle-puzzle-building.webp`,
      width: 1792,
      height: 1024,
      alt: "APRIL 2024 Newsletter",
    },
  },
];
