import { site, type Img } from "./content";
import type { ProjectDetail } from "./project-detail";

const IMG = "/images/aakash-india";

const img = (file: string, width: number, height: number, alt: string): Img => ({
  src: `${IMG}/${file}`,
  width,
  height,
  alt,
});

type CompletedSeed = {
  slug: string;
  seoTitle: string;
  description: string;
  title: string;
  banner: { file: string; width: number; height: number; alt: string };
  overview: { file: string; width: number; height: number; alt: string };
  paragraphs: string[];
  meta: { label: string; value: string }[];
};

const seeds: CompletedSeed[] = [
  {
    slug: "aakash-heights",
    seoTitle: "Aakash Heights: the World of Luxury in Jamshedpur",
    description: "Experience premium living at Aakash Heights. It is a project by Aakash India offering world-class amenities. The project is ideal for people looking for sophistication and serenity.",
    title: "Aakash Heights",
    banner: {"file":"2024-01-dsc00269-scaled.webp","width":2400,"height":1353,"alt":"Aakash Heights"},
    overview: {"file":"2024-01-dsc00264-scaled.webp","width":1443,"height":2560,"alt":"Aakash Heights"},
    paragraphs: ["Welcome to a world of exclusivity and luxury in Jamshedpur at our premier residential complex. Nestled in a prime location, our project seamlessly merges luxury with convenience. Immerse yourself in contemporary design and top-notch amenities, guaranteeing a lifestyle beyond compare. Revel in spacious living areas, surrounded by verdant greenery and an array of recreational facilities for your family's pleasure. Embrace a life of sophistication and serenity. Discover your dream home at Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Mango, Jamshedpur"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-greens",
    seoTitle: "Aakash Greens: Offering Exquisite Living in Jamshedpur With convenience and opulence",
    description: "If you are looking for a great residential project, Aakash Greens here is available to provide convenient living. Modern design and amazing amenities fulfill the expectations.",
    title: "Aakash Greens",
    banner: {"file":"2024-01-dsc00206-scaled.webp","width":2400,"height":1353,"alt":"Aakash Greens"},
    overview: {"file":"2024-01-dsc00213-scaled.webp","width":1443,"height":2560,"alt":"Aakash Greens"},
    paragraphs: ["Elevate your living experience in Jamshedpur with our prestigious residential complex. Located in a prime location, our project offers a harmonious blend of opulence and convenience. Immerse yourself in modern design and top-notch amenities, ensuring a lifestyle that exceeds expectations. Enjoy spacious living spaces, surrounded by lush greenery and a plethora of leisure facilities for your family's delight. Step into a world of refinement and serenity. Discover your perfect abode at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Mango, Jamshedpur"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-saha",
    seoTitle: "Aakash Saha offers residential living in a prime location.",
    description: "Aakash India offers an exclusive and luxurious residential complex in Jamshedpur with modern design, amenities, and greenery. Find your dream home here.",
    title: "Aakash Saha",
    banner: {"file":"2024-01-dsc00261-scaled.webp","width":2400,"height":1353,"alt":"Aakash Saha"},
    overview: {"file":"2024-01-dsc00245-scaled.webp","width":1443,"height":2560,"alt":"Aakash Saha"},
    paragraphs: ["Welcome to a world of exclusivity and luxury in Jamshedpur at our premier residential complex. Nestled in a prime location, our project seamlessly merges luxury with convenience. Immerse yourself in contemporary design and top-notch amenities, guaranteeing a lifestyle beyond compare. Revel in spacious living areas, surrounded by verdant greenery and an array of recreational facilities for your family's pleasure. Embrace a life of sophistication and serenity. Discover your dream home at Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"1110 - 1550 Sq ft"},{"label":"Location","value":"New Purulia Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "choudhary-aakash-enclave",
    seoTitle: "Choudhary Aakash Enclave Is the Choice For Comfortable Living",
    description: "Choudhary Aakash Enclave is a luxury residential complex in Jamshedpur that offers spacious living spaces, modern amenities, and green surroundings. Experience a life of elegance and tranquility at the complex.",
    title: "Choudhary Aakash Enclave",
    banner: {"file":"2024-01-dsc00173-scaled.webp","width":2400,"height":1353,"alt":"Choudhary Aakash Enclave"},
    overview: {"file":"2024-01-dsc00180-scaled.webp","width":1443,"height":2560,"alt":"Choudhary Aakash Enclave"},
    paragraphs: ["Discover your dream home at our meticulously crafted residential complex. Nestled in the heart of Jamshedpur, our project offers a perfect blend of luxury, comfort, and convenience. With contemporary design and state-of-the-art amenities, Aakash India promises a lifestyle like no other. Enjoy spacious living spaces, lush green surroundings, and a host of recreational facilities for you and your family. Embrace a life of elegance and tranquility. Welcome home to Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"1110 - 1550 Sq ft"},{"label":"Location","value":"New Purulia Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-manna",
    seoTitle: "Aakash Manna: A Space To Offer A Tranquail and Elegant Living",
    description: "Aakash Manna is a luxury residential development in Jamshedpur with contemporary architecture, world-class amenities, and lush landscapes. Find your dream home at Aakash Manna - where every moment is a masterpiece.",
    title: "Aakash Manna",
    banner: {"file":"2024-01-whatsapp-image-2023-09-09-at-11.47.55.webp","width":1600,"height":1200,"alt":"Aakash Manna"},
    overview: {"file":"2024-01-whatsapp-image-2023-09-09-at-11.47.55.webp","width":1600,"height":1200,"alt":"Aakash Manna"},
    paragraphs: ["Experience the epitome of luxury living in Jamshedpur at our prestigious residential development. Situated in the heart of the city, our project seamlessly combines sophistication with practicality. Immerse yourself in contemporary architecture and world-class amenities, ensuring an unparalleled lifestyle. Revel in spacious living spaces, surrounded by lush landscapes and an array of recreational amenities for your family's enjoyment. Embrace a life of elegance and tranquility. Find your dream home at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"1275- 2324 Sq ft"},{"label":"Location","value":"Opp Monni Baba Mandir, Sonari"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "gyan-aakash",
    seoTitle: "Level up your living with Gyan Aakash.",
    description: "Gyan Aakash is a Residential Complex with Exclusive Amenities. It is a premier residential complex in Jamshedpur, offering exclusivity, luxury, and convenience. Enjoy spacious living areas, verdant greenery, and recreational facilities at Gyan Aakash.",
    title: "Gyan Aakash",
    banner: {"file":"2024-01-pexels-vladimir-srajber-15072148.webp","width":1920,"height":1281,"alt":"Gyan Aakash"},
    overview: {"file":"2024-01-pexels-vladimir-srajber-15072148.webp","width":1920,"height":1281,"alt":"Gyan Aakash"},
    paragraphs: ["Welcome to a world of exclusivity and luxury in Jamshedpur at our premier residential complex. Nestled in a prime location, our project seamlessly merges luxury with convenience. Immerse yourself in contemporary design and top-notch amenities, guaranteeing a lifestyle beyond compare. Revel in spacious living areas, surrounded by verdant greenery and an array of recreational facilities for your family's pleasure. Embrace a life of sophistication and serenity. Discover your dream home at Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Kutchary Road, Rourkela"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aadya-aakash",
    seoTitle: "Addya Aakash: A Masterpiece project by Aakash India",
    description: "Addya Aakash is a prestigious residential development in Jamshedpur that offers luxury living, contemporary architecture, and lush landscapes. It is a combination of practicality and sophistication.",
    title: "Aadya Aakash",
    banner: {"file":"2024-01-dsc00426-scaled.webp","width":2400,"height":1349,"alt":"Aadya Aakash"},
    overview: {"file":"2024-01-dsc00425-scaled.webp","width":1439,"height":2560,"alt":"Aadya Aakash"},
    paragraphs: ["Experience the epitome of luxury living in Jamshedpur at our prestigious residential development. Situated in the heart of the city, our project seamlessly combines sophistication with practicality. Immerse yourself in contemporary architecture and world-class amenities, ensuring an unparalleled lifestyle. Revel in spacious living spaces, surrounded by lush landscapes and an array of recreational amenities for your family's enjoyment. Embrace a life of elegance and tranquility. Find your dream home at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Contractors Area, Bistupur"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "swastik-prabha-aakash",
    seoTitle: "Swastik Prabha Akash offers spacious living in lush greens",
    description: "Discover luxurious living at Swastik Prabha Akash in Jamshedpur. Contemporary design, state-of-the-art amenities, and spacious living spaces await your presence.",
    title: "Swastik Prabha Aakash",
    banner: {"file":"2024-01-dsc00414-scaled.webp","width":2400,"height":1349,"alt":"Swastik Prabha Aakash"},
    overview: {"file":"2024-01-dsc00412-scaled.webp","width":1439,"height":2560,"alt":"Swastik Prabha Aakash"},
    paragraphs: ["Discover your dream home at our meticulously crafted residential complex. Nestled in the heart of Jamshedpur, our project offers a perfect blend of luxury, comfort, and convenience. With contemporary design and state-of-the-art amenities, Aakash India promises a lifestyle like no other. Enjoy spacious living spaces, lush green surroundings, and a host of recreational facilities for you and your family. Embrace a life of elegance and tranquility. Welcome home to Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Contractors Area, Bistupur"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-ajmera",
    seoTitle: "Aakash Ajmera: A Living Complex With Great Amenities & Recreational Facilities",
    description: "Experience luxury living at Aakash Ajmera in Jamshedpur. Recreational facilities, top-notch amenities, and spacious living areas for fun and enjoyment. Visit today.",
    title: "Aakash Ajmera",
    banner: {"file":"2024-01-dsc00348-scaled.webp","width":2400,"height":1353,"alt":"Aakash Ajmera"},
    overview: {"file":"2024-01-dsc00340-scaled.webp","width":1443,"height":2560,"alt":"Aakash Ajmera"},
    paragraphs: ["Welcome to a world of exclusivity and luxury in Jamshedpur at our premier residential complex. Nestled in a prime location, our project seamlessly merges luxury with convenience. Immerse yourself in contemporary design and top-notch amenities, guaranteeing a lifestyle beyond compare. Revel in spacious living areas, surrounded by verdant greenery and an array of recreational facilities for your family's pleasure. Embrace a life of sophistication and serenity. Discover your dream home at Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Dimna Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-dchoudhary",
    seoTitle: "Aakash D’Choudhary: A prestigious residential project at a proper location",
    description: "Enjoy a dream living with comfort, practicality and luxury at Aakash D’Choudhary. It is a project successfully completed and made in an area of 2000 to 3500 sq. ft.",
    title: "Aakash D’Choudhary",
    banner: {"file":"2024-01-dsc00370-scaled.webp","width":2400,"height":1353,"alt":"Aakash D’Choudhary"},
    overview: {"file":"2024-01-dsc00357-scaled.webp","width":1443,"height":2560,"alt":"Aakash D’Choudhary"},
    paragraphs: ["Experience the pinnacle of upscale living in Jamshedpur with our prestigious residential development. Situated strategically, our project seamlessly combines luxury and practicality. Immerse yourself in contemporary architecture and world-class amenities, ensuring an unparalleled lifestyle. Enjoy expansive living spaces, enveloped by lush landscapes and a plethora of recreational amenities for your family's enjoyment. Embrace a life of refinement and tranquility. Your dream home awaits at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Dimna Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "uday-aakash-tower",
    seoTitle: "Elevate your Living at Uday Aakash Tower",
    description: "If you are looking for a residential project in the prime location of Jamshedpur, Uday Aakash Tower can fulfil your needs. Lush greenery and spacious apartments can fulfill your needs.",
    title: "Uday Aakash Tower",
    banner: {"file":"2024-01-dsc00393-scaled.webp","width":2400,"height":1353,"alt":"Uday Aakash Tower"},
    overview: {"file":"2024-01-dsc00389-scaled.webp","width":1443,"height":2560,"alt":"Uday Aakash Tower"},
    paragraphs: ["Elevate your living experience in Jamshedpur with our prestigious residential complex. Located in a prime location, our project offers a harmonious blend of opulence and convenience. Immerse yourself in modern design and top-notch amenities, ensuring a lifestyle that exceeds expectations. Enjoy spacious living spaces, surrounded by lush greenery and a plethora of leisure facilities for your family's delight. Step into a world of refinement and serenity. Discover your perfect abode at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Dimna Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-kalsi-tower",
    seoTitle: "Aakash Kalsi Tower: Crafted with Elegance",
    description: "Find your dream residence at Aakash Kalsi Tower, blending luxury, comfort, and convenience in Jamshedpur. Experience elegance and tranquillity.",
    title: "Aakash Kalsi Tower",
    banner: {"file":"2024-01-dsc00332-scaled.webp","width":2400,"height":1353,"alt":"Aakash Kalsi Tower"},
    overview: {"file":"2024-01-dsc00325-scaled.webp","width":1443,"height":2560,"alt":"Aakash Kalsi Tower"},
    paragraphs: ["Discover your dream home at our meticulously crafted residential complex. Nestled in the heart of Jamshedpur, our project offers a perfect blend of luxury, comfort, and convenience. With contemporary design and state-of-the-art amenities, Aakash India promises a lifestyle like no other. Enjoy spacious living spaces, lush green surroundings, and a host of recreational facilities for you and your family. Embrace a life of elegance and tranquility. Welcome home to Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Dimna Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-tower",
    seoTitle: "Aakash Tower: The Epitome of Luxury Living",
    description: "Contemporary architecture, amazing amenities and strategic placement of Aakash Tower make it the finest choice for residents in Jamshedpur looking for comfort.",
    title: "Aakash Tower",
    banner: {"file":"2024-01-dsc00380-scaled.webp","width":2400,"height":1353,"alt":"Aakash Tower"},
    overview: {"file":"2024-01-dsc00377-scaled.webp","width":1443,"height":2560,"alt":"Aakash Tower"},
    paragraphs: ["Experience the epitome of luxury living in Jamshedpur at our prestigious residential development. Situated in the heart of the city, our project seamlessly combines sophistication with practicality. Immerse yourself in contemporary architecture and world-class amenities, ensuring an unparalleled lifestyle. Revel in spacious living spaces, surrounded by lush landscapes and an array of recreational amenities for your family's enjoyment. Embrace a life of elegance and tranquility. Find your dream home at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Dimna Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakashdeep-plaza",
    seoTitle: "Aakashdeep Plaza: A Prime Location for Living",
    description: "If you want to live in the prime location of Jamshedopur and get easy access to the nearby locations, Aakashdeep Plaza is the best choice. Meticulously crafted design and amenities make it a great choice for living.",
    title: "Aakashdeep Plaza",
    banner: {"file":"2024-01-whatsapp-image-2023-09-09-at-11.47.53.webp","width":1600,"height":1200,"alt":"Aakashdeep Plaza"},
    overview: {"file":"2024-01-whatsapp-image-2023-09-09-at-11.47.53.webp","width":1600,"height":1200,"alt":"Aakashdeep Plaza"},
    paragraphs: ["Experience the pinnacle of upscale living in Jamshedpur with our prestigious residential development. Situated strategically, our project seamlessly combines luxury and practicality. Immerse yourself in contemporary architecture and world-class amenities, ensuring an unparalleled lifestyle. Enjoy expansive living spaces, enveloped by lush landscapes and a plethora of recreational amenities for your family's enjoyment. Embrace a life of refinement and tranquility. Your dream home awaits at Aakash India - where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Golmuri, Jamshedpur"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "aakash-ganga",
    seoTitle: "Aakash Ganga: Where Exclusivity and Luxury Meets",
    description: "Indulge in luxury living at Aakash Ganga in Jamshedpur. Experience sophistication, spaciousness, and serene surroundings. Welcome to your dream home!",
    title: "Aakash Ganga",
    banner: {"file":"2024-01-dsc00315-scaled.webp","width":2400,"height":1353,"alt":"Aakash Ganga"},
    overview: {"file":"2024-01-dsc00309-scaled.webp","width":1443,"height":2560,"alt":"Aakash Ganga"},
    paragraphs: ["Welcome to a world of exclusivity and luxury in Jamshedpur at our premier residential complex. Nestled in a prime location, our project seamlessly merges luxury with convenience. Immerse yourself in contemporary design and top-notch amenities, guaranteeing a lifestyle beyond compare. Revel in spacious living areas, surrounded by verdant greenery and an array of recreational facilities for your family's pleasure. Embrace a life of sophistication and serenity. Discover your dream home at Aakash India, where every moment is a masterpiece."],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"New Purulia Road, Mango"},{"label":"Type","value":"Residential"},{"label":"Total Towers","value":"1"}],
  },
  {
    slug: "payal-cinema",
    seoTitle: "Payal Cinema - Aakash India",
    description: "",
    title: "Payal Cinema",
    banner: {"file":"2024-01-2017-01-08.webp","width":512,"height":384,"alt":"Payal Cinema"},
    overview: {"file":"2024-01-2017-01-08.webp","width":512,"height":384,"alt":"Payal Cinema"},
    paragraphs: [],
    meta: [{"label":"Status","value":"Completed"},{"label":"Area","value":"2000 - 3500 Sq ft"},{"label":"Location","value":"Payal Cinema Complex, Mango"},{"label":"Type","value":"Residential"},{"label":"Apartments","value":""},{"label":"Total Towers","value":""}],
  },
];

const buildProject = (s: CompletedSeed): ProjectDetail => {
  const path = `/portfolio/${s.slug}/`;
  const image = img(s.overview.file, s.overview.width, s.overview.height, s.overview.alt);
  return {
    slug: s.slug,
    path,
    seoTitle: s.seoTitle,
    description: s.description || `${s.title} - Completed residential project by Aakash India.`,
    title: s.title,
    banner: img(s.banner.file, s.banner.width, s.banner.height, s.banner.alt),
    ogImage: image,
    menu: [{ label: "Overview", href: "#overview" }],
    overview: {
      heading: "Overview",
      image,
      paragraphs: s.paragraphs,
      meta: s.meta,
    },
    whatsappMessage: `Hi *Aakash India*! I need more info about ${s.title} ${site.url}${path}.`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${site.url}${path}`,
        url: `${site.url}${path}`,
        name: s.seoTitle,
        description: s.description,
        inLanguage: "en-US",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/portfolio/` },
          { "@type": "ListItem", position: 3, name: s.title, item: `${site.url}${path}` },
        ],
      },
    ],
  };
};

export const completedProjects: ProjectDetail[] = seeds.map(buildProject);
export const completedProjectSlugs: string[] = seeds.map((s) => s.slug);
export const getCompletedProject = (slug: string): ProjectDetail | undefined =>
  completedProjects.find((p) => p.slug === slug);
