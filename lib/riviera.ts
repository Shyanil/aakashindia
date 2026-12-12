import { site, type Img } from "./content";
import type { ProjectDetail } from "./project-detail";

const IMG = "/images/aakash-india";
const RV_IMG = "/images/riviera";

const img = (file: string, width: number, height: number, alt: string): Img => ({
  src: `${IMG}/${file}`,
  width,
  height,
  alt,
});

export const rivieraProject: ProjectDetail = {
  slug: "riviera",
  path: "/portfolio/riviera/",
  seoTitle: "Aakash Riviera: Offering premium Duplexes and Apartments",
  description:
    "Discover unparalleled luxury with super luxurious residences, exclusive clubs, and corporate spaces in Jamshedpur's unique riverside project.",
  title: "Aakash Riviera",
  banner: img("2024-01-road-cam-1-scaled.webp", 2400, 1350, "Aakash Riviera entrance road view"),
  ogImage: img("2023-12-aakash-riviera-gallery-9.webp", 1000, 560, "Aakash Riviera riverside residences"),
  menu: [
    { label: "Overview", href: "#overview" },
    { label: "Amenities", href: "#amenities" },
    { label: "Site Plan", href: "#site_plan" },
    { label: "Unit Plans", href: "#unit_plans" },
    { label: "Gallery", href: "#gallery" },
    { label: "Video", href: "#video" },
    { label: "Location", href: "#location" },
    { label: "Enquiry", href: "#enquiry" },
  ],
  overview: {
    heading: "Overview",
    image: img("2023-12-aakash-riviera-gallery-9.webp", 1000, 560, "Aakash Riviera"),
    paragraphs: [
      "Studded with super luxurious apartments and duplexes, exclusive club, social plaza and corporate spaces, the project is truly a one of its kind in Jamshedpur. By the river, in the lap of the hills, the exclusive location makes this, a project a notch higher.",
    ],
    meta: [
      { label: "Status", value: "Completed" },
      { label: "Area", value: "1700 to 4100 sq. ft" },
      { label: "Location", value: "New Jamshedpur" },
      { label: "Type", value: "Residential" },
      { label: "BHK", value: "3, 4 and Duplex" },
      { label: "Apartments", value: "132" },
      { label: "Total Towers", value: "4 Towers, G+11" },
      { label: "RERA NO", value: "JRERA/PROJECT/618/2019", compact: true },
    ],
  },
  highlights: [
    {
      variant: "cream",
      icon: { kind: "opal", name: "city" },
      kicker: "Riverside Luxury Living",
      title: "4 Towers By The River",
    },
    {
      variant: "navy",
      icon: { kind: "building" },
      kicker: "High-End Finishes",
      title: "132 Luxury Apartments",
    },
    {
      variant: "cream",
      icon: { kind: "svg", src: `${IMG}/2024-01-d6238e807b289ba83878cfbe605a8406-1.svg` },
      kicker: "Gastronomic Delights",
      title: "River-facing Row of Boutique Restaurants",
    },
    {
      variant: "navy",
      icon: { kind: "opal", name: "product" },
      kicker: "Luxury Seating",
      title: "3 Screen Gold Class Multiplex:",
    },
  ],
  walkthrough: {
    heading: "Walkthrough",
    videoId: "aGcYJ1B1B8M",
    poster: img("2024-01-akash-riviear.webp", 1600, 900, "Aakash Riviera walkthrough video"),
    brochureLabel: "Download Brochure",
  },
  amenities: {
    heading: "Amenities",
    subtitle:
      "An exquisitely designed air-conditioned and fully furnished waiting lounge with concierge service in all towers..",
    items: [
      { icon: { kind: "opal", name: "pool" }, label: "Swimming Pool" },
      { icon: { kind: "opal", name: "amenities" }, label: "Designer toilet with\nchange room and steam room" },
      { icon: { kind: "opal", name: "firefighting" }, label: "Ampitheater with lawn" },
      {
        icon: {
          kind: "image",
          image: { src: `${RV_IMG}/banquet-icon.webp`, width: 256, height: 256, alt: "" },
        },
        label: "Multipurpose Banquet\nwith kitchen",
      },
      { icon: { kind: "opal", name: "product" }, label: "Banquet Hall" },
      { icon: { kind: "opal", name: "play_area" }, label: "Gazibos & Cabanas" },
      { icon: { kind: "opal", name: "garden" }, label: "Landscape Garden" },
      { icon: { kind: "opal", name: "product" }, label: "Payal Gold Multiplex" },
      { icon: { kind: "opal", name: "enviroment" }, label: "Library/Reading Room" },
      { icon: { kind: "opal", name: "community_2" }, label: "Discussion Room" },
      {
        icon: {
          kind: "image",
          image: img("2024-01-playing-cards.webp", 256, 256, ""),
        },
        label: "Card room",
      },
      {
        icon: {
          kind: "image",
          image: img("2024-01-playing.webp", 512, 512, ""),
        },
        label: "Kids Play Area",
      },
      {
        icon: {
          kind: "image",
          image: img("2024-01-bowling.webp", 512, 512, ""),
        },
        label: "Indoor Games",
      },
    ],
  },
  plans: {
    heading: "Plans",
    tabs: [
      {
        label: "TYPICAL FLOOR PLAN",
        image: img(
          "2025-12-aakash-riviera-e-brochure-1_page-0028-scaled.webp",
          2400,
          1201,
          "Aakash Riviera Typical Floor Plan",
        ),
      },
      {
        label: "GROUND FLOOR",
        image: img(
          "2024-02-akash_riviera_combined_brochure_floor-plan-01.webp",
          2400,
          1224,
          "Aakash Riviera Ground Floor Plan",
        ),
      },
      {
        label: "4TH FLOOR",
        image: img(
          "2025-12-aakash-riviera-e-brochure-1_page-0027-scaled.webp",
          2400,
          1201,
          "Aakash Riviera 4th Floor Plan",
        ),
      },
    ],
    note: "* Click for larger view",
  },
  gallery: {
    heading: "Gallery",
    groups: [
      {
        label: "External Views",
        photos: [
          img("2024-01-4-3.webp", 301, 225, "4"),
          img("2024-01-7-1.webp", 301, 225, "7"),
          img("2024-01-8-1.webp", 301, 224, "8"),
          img("2024-01-9-1.webp", 301, 225, "9"),
          img("2024-01-10-1.webp", 301, 225, "10"),
          img("2024-01-11-1.webp", 301, 225, "11"),
          img("2024-01-12-1.webp", 301, 225, "flat in Jamshedpur"),
        ],
      },
      {
        label: "Club House",
        photos: [
          img("2025-06-pool-cam-2-scaled.webp", 2400, 1625, "Pool cam (2)"),
          img("2024-01-gym.webp", 1800, 1013, "Gym"),
          img("2024-01-cam-2-high.webp", 2000, 1125, "cam-2- high"),
          img("2024-01-cam-1-1-high.webp", 2000, 1125, "cam-1-1 - high"),
          { src: `${RV_IMG}/banquet-hall.webp`, width: 2000, height: 1125, alt: "Banquet" },
          img("2025-06-pool-cam-scaled-e1749040306975.webp", 2377, 2065, "Pool Cam"),
        ],
      },
    ],
  },
  location: {
    heading: "Location",
    mapTitle: "Aakash Riviera",
    mapEmbedUrl: "https://maps.google.com/maps?q=Aakash%20Riviera&t=m&z=14&output=embed&iwloc=near",
    addressHeading: "Address",
    address: "Aakash Riviera, Dobo, Seraikela – Kharsawan",
    transportHeading: "Key transport",
    transportLeft: [
      { label: "SAI Mandir", distance: "1.9kms" },
      { label: "Circuit House", distance: "2.9 kms" },
      { label: "Loyola School", distance: "3.2 kms" },
      { label: "Sonari Airport", distance: "3.8 kms" },
    ],
    transportRight: [
      { label: "TATA Main Hospital", distance: "4.3kms" },
      { label: "Bistupur Police Station", distance: "4.8 kms" },
      { label: "Tatanagar Rail Station", distance: "8.7 kms" },
      { label: "Bus Station", distance: "150m" },
    ],
  },
  events: {
    superHeading: "Life At Riviera",
    heading: "Our Events",
    items: [
      {
        title: "HAPPY INDEPENDENCE DAY!",
        description: "Celebrating freedom, unity, and the spirit of India.",
        image: img("2024-01-riviera_independence_day.webp", 1600, 900, "Independence Day at Aakash Riviera"),
      },
      {
        title: "RIVIERA MANDIR INAUGURATION - NOV 25",
        description: "A sacred beginning, celebrating faith, unity, and togetherness.",
        image: img("2026-06-dsc09372-scaled.webp", 2400, 1800, "Riviera Mandir Inauguration"),
      },
      {
        title: "RIVIERA REBLIC DAY",
        description: "Celebrating our nation’s spirit, pride, unity, and freedom.",
        image: img("2026-05-img_0975-scaled.webp", 2400, 1600, "Riviera Republic Day Celebration"),
      },
      {
        title: "RIVIERA SWMING POOL INAUGURATION 8 MARCH 2026",
        description: "A refreshing milestone celebrating Riviera’s new swimming pool.",
        image: img("2026-06-dsc06215-scaled.webp", 2400, 1800, "Riviera Swimming Pool Inauguration"),
      },
    ],
  },
  testimonials: {
    heading: "Our Testimonial",
    items: [
      {
        href: "https://youtu.be/ljgxgRdRUvc",
        ariaLabel: "Watch video 1 on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-ljgxgRdRUvc.webp`, width: 480, height: 360, alt: "Video 1 thumbnail" },
      },
      {
        href: "https://youtu.be/5xJgpZb-pTs",
        ariaLabel: "Watch video 2 on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-5xJgpZb-pTs.webp`, width: 480, height: 360, alt: "Video 2 thumbnail" },
      },
      {
        href: "https://youtu.be/qmPOlycyrzQ",
        ariaLabel: "Watch video 3 on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-qmPOlycyrzQ.webp`, width: 480, height: 360, alt: "Video 3 thumbnail" },
      },
      {
        href: "https://youtu.be/K4CTx3MNe4s",
        ariaLabel: "Watch video 5 on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-K4CTx3MNe4s.webp`, width: 480, height: 360, alt: "Video 5 thumbnail" },
      },
      {
        href: "https://youtu.be/UY-sKHarvXs",
        ariaLabel: "Watch video 6 on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-UY-sKHarvXs.webp`, width: 480, height: 360, alt: "Video 6 thumbnail" },
      },
      {
        href: "https://youtube.com/shorts/RtQFtBUNv5s",
        ariaLabel: "Watch celebration video on YouTube",
        thumbnail: { src: `${RV_IMG}/yt-RtQFtBUNv5s.webp`, width: 480, height: 360, alt: "Celebration video thumbnail" },
      },
    ],
  },
  enquiry: {
    heading: "Enquiry",
    subtitle: "Wish to get a call back from our team? Fill in your details.",
    formName: "Riviera Enquiry Form",
    fields: [
      { kind: "text", name: "name", label: "Name", autoComplete: "name" },
      { kind: "email", name: "email", label: "Email", required: true, autoComplete: "email" },
      { kind: "tel", name: "phone", label: "Phone Number", autoComplete: "tel" },
      { kind: "text", name: "location", label: "Location" },
    ],
    brochureLabel: "Download Brochure",
    complaintPhoneLabel: "+91 70798 29999",
    complaintPhoneHref: "tel:+917079829999",
    complaintEmail: "info@aakashindia.in",
  },
  brochureModal: {
    heading: "Download Brochure",
    formName: "Riviera PopUp",
    background: img("2024-01-front-cam-akash-rivera-scaled.webp", 2400, 1351, "Aakash Riviera exterior"),
    fields: [
      { kind: "text", name: "name", label: "Name", autoComplete: "name" },
      { kind: "email", name: "email", label: "Email Address", required: true, autoComplete: "email" },
      { kind: "tel", name: "phone", label: "Phone Number", autoComplete: "tel" },
      { kind: "text", name: "location", label: "Location" },
    ],
  },
  whatsappMessage: "Hi *Aakash India*! I need more info about Aakash Riviera https://aakashindia.in/portfolio/riviera/.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${site.url}/portfolio/riviera/`,
      url: `${site.url}/portfolio/riviera/`,
      name: "Aakash Riviera: Offering premium Duplexes and Apartments",
      description:
        "Discover unparalleled luxury with super luxurious residences, exclusive clubs, and corporate spaces in Jamshedpur's unique riverside project.",
      inLanguage: "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/portfolio/` },
        { "@type": "ListItem", position: 3, name: "Aakash Riviera", item: `${site.url}/portfolio/riviera/` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Aakash Riviera",
      image: `${site.url}/images/aakash-india/2023-12-aakash-riviera-gallery-9.webp`,
      "@id": `${site.url}/`,
      url: `${site.url}/portfolio/riviera/`,
      telephone: "079690 59999",
      address: {
        "@type": "PostalAddress",
        streetAddress: "R5P9+5H7, Kamar Gora, Dobo, Jamshedpur",
        addressLocality: "Jharkhand",
        postalCode: "832110",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.facebook.com/AakashIndiaprojects/",
        "https://www.instagram.com/aakashindiap/",
        "https://www.youtube.com/@aakashindiagroup",
        "https://www.linkedin.com/in/aakash-india-90a658268/",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Aakash India | Aakash Riviera | Premium Living at Dobo, Jamshedpur",
      description:
        "Aakash Riviera is the new flagship project of Aakash Group, featuring luxury apartments and duplexes, exclusive clubs, social plazas and corporate spaces, in Jamshedpur.",
      thumbnailUrl: [`${site.url}/images/aakash-india/2024-01-akash-riviear.webp`],
      uploadDate: "2024-05-02",
      contentUrl: "https://youtu.be/aGcYJ1B1B8M",
      duration: "PT0M31S",
    },
  ],
};
