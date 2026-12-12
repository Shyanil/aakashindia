import type { ProjectDetail } from "./project-detail";

type ProjectFormField = NonNullable<ProjectDetail["enquiry"]>["fields"][number];
type BrochureBackground = NonNullable<ProjectDetail["brochureModal"]>["background"];

const ENQUIRY_FIELDS: ProjectFormField[] = [
  { kind: "text", name: "name", label: "Name", autoComplete: "name" },
  { kind: "email", name: "email", label: "Email", required: true, autoComplete: "email" },
  { kind: "tel", name: "phone", label: "Phone Number", autoComplete: "tel" },
  { kind: "text", name: "location", label: "Location" },
];

const BROCHURE_FIELDS: ProjectFormField[] = [
  { kind: "text", name: "name", label: "Name", autoComplete: "name" },
  { kind: "email", name: "email", label: "Email Address", required: true, autoComplete: "email" },
  { kind: "tel", name: "phone", label: "Phone Number", autoComplete: "tel" },
  { kind: "text", name: "location", label: "Location" },
];

function buildOngoingJsonLd(opts: {
  path: string;
  seoTitle: string;
  description: string;
  title: string;
  ogImage: ProjectDetail["ogImage"];
}) {
  const url = `https://aakashindia.in${opts.path}`;
  const ogUrl = `https://aakashindia.in${opts.ogImage.src}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: opts.seoTitle,
        isPartOf: { "@id": "https://aakashindia.in/#website" },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        image: { "@id": `${url}#primaryimage` },
        thumbnailUrl: ogUrl,
        description: opts.description,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "ImageObject",
        inLanguage: "en-US",
        "@id": `${url}#primaryimage`,
        url: ogUrl,
        contentUrl: ogUrl,
        width: opts.ogImage.width,
        height: opts.ogImage.height,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://aakashindia.in/" },
          { "@type": "ListItem", position: 2, name: "Projects", item: "https://aakashindia.in/portfolio/" },
          { "@type": "ListItem", position: 3, name: opts.title },
        ],
      },
    ],
  };
}

type RawOngoingConfig = Omit<
  ProjectDetail,
  "enquiry" | "brochureModal" | "jsonLd" | "whatsappMessage"
> & {
  enquiryMeta: {
    heading: string;
    subtitle: string;
    formName: string;
    brochureLabel: string;
  };
  brochureMeta: {
    heading: string;
    formName: string;
    background: BrochureBackground;
  };
};

const RAW_ONGOING_PROJECTS: RawOngoingConfig[] = [
  {
    "slug": "aakash-riveria-mall",
    "path": "/portfolio/aakash-riveria-mall/",
    "seoTitle": "Premium Retail Shops & Commercial Hub in Jamshedpur | Aakash Riviera Mall",
    "description": "Discover Aakash Riviera Mall, a premium commercial space in Jamshedpur, offering modern retail shops and business spaces at a prime riverside location. Explore excellent investment opportunities with Aakash India.",
    "title": "Aakash Riviera Mall",
    "banner": {
      "src": "/images/aakash-india/2024-01-road-cam-1-scaled.webp",
      "width": 2400,
      "height": 1350,
      "alt": "Aakash Riviera Mall"
    },
    "ogImage": {
      "src": "/images/aakash-india/2025-07-cam_02-rev-1-min-scaled.webp",
      "width": 2400,
      "height": 1351,
      "alt": "Aakash Riviera Mall"
    },
    "menu": [
      {
        "href": "#overview",
        "label": "Overview"
      },
      {
        "href": "#amenities",
        "label": "Amenities"
      },
      {
        "href": "#site_plan",
        "label": "Site Plan"
      },
      {
        "href": "#unit_plans",
        "label": "Unit Plans"
      },
      {
        "href": "#gallery",
        "label": "Gallery"
      },
      {
        "href": "#video",
        "label": "Video"
      },
      {
        "href": "#location",
        "label": "Location"
      },
      {
        "href": "#enquiry",
        "label": "Enquiry"
      }
    ],
    "overview": {
      "heading": "Overview",
      "image": {
        "src": "/images/aakash-india/2025-07-cam_02-rev-1-min-scaled.webp",
        "width": 2400,
        "height": 1351,
        "alt": "Aakash Riviera Mall"
      },
      "paragraphs": [
        "Studded with super luxurious apartments and duplexes, exclusive club, social plaza and corporate spaces, the project is truly a one of its kind in Jamshedpur. By the river, in the lap of the hills, the exclusive location makes this, a project a notch higher."
      ],
      "meta": [
        {
          "label": "Status",
          "value": "Ongoing"
        },
        {
          "label": "Area",
          "value": "405 sqft to 13538 sqft"
        },
        {
          "label": "Location",
          "value": "New Jamshedpur"
        },
        {
          "label": "Type",
          "value": "Mall"
        },
        {
          "label": "BHK",
          "value": "3, 4 and Duplex"
        },
        {
          "label": "Apartments",
          "value": "132"
        },
        {
          "label": "Total Towers",
          "value": "4 Towers, G+11"
        },
        {
          "label": "RERA NO",
          "value": "JRERA/PROJECT/618/2019",
          "compact": true
        }
      ]
    },
    "highlights": [
      {
        "variant": "cream",
        "icon": {
          "kind": "svg",
          "src": "/images/aakash-india/2025-06-icons8-location-50.svg"
        },
        "kicker": "Location",
        "title": "Dobo (New Jamshedpur)"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "svg",
          "src": "/images/aakash-india/2025-06-icons8-overpass-100-1.svg"
        },
        "kicker": "Proposed Flyover",
        "title": "Close to National Highway 33"
      },
      {
        "variant": "cream",
        "icon": {
          "kind": "svg",
          "src": "/images/aakash-india/2025-06-icons8-dining-room-50.svg"
        },
        "kicker": "Riverside Dining",
        "title": "Experience Elegance By The Water"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "svg",
          "src": "/images/aakash-india/2025-06-icons8-air-quality-80-1.svg"
        },
        "kicker": "Open-Air Retail",
        "title": "Fresh Finds Under The Sky"
      }
    ],
    "walkthrough": {
      "heading": "Walkthrough",
      "videoId": "rnrN2GF9BZE",
      "poster": {
        "src": "/images/aakash-india/2025-07-cam_02-rev-1-min-scaled.webp",
        "width": 2400,
        "height": 1351,
        "alt": "Aakash Riviera Mall walkthrough"
      },
      "brochureLabel": "Download Brochure"
    },
    "amenities": {
      "heading": "Amenities",
      "subtitle": "An exquisitely designed air-conditioned and fully furnished waiting lounge with concierge service in all towers..",
      "items": [
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-power-50.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "Powered by JUSCO"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-fire-50.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "Fire Fighting System"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-escalator-50.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "Escalator"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-elevator-48.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "High-speed Elevators"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-branding-50.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "Digital signage & Branding spaces"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-06-icons8-data-backup-50.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "24x7 DG Backup"
        }
      ]
    },
    "plans": {
      "heading": "Plans",
      "note": "* Click for larger view",
      "tabs": [
        {
          "label": "GROUND FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2025-07-ground.webp",
            "width": 1600,
            "height": 1120,
            "alt": "Aakash Riviera Mall Ground Floor Plan"
          }
        },
        {
          "label": "FIRST FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2025-07-1st-1.webp",
            "width": 1600,
            "height": 1120,
            "alt": "Aakash Riviera Mall First Floor Plan"
          }
        },
        {
          "label": "SECOND FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2025-07-2nd-1.webp",
            "width": 1600,
            "height": 1120,
            "alt": "Aakash Riviera Mall Second Floor Plan"
          }
        },
        {
          "label": "THIRD FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2025-07-3rd-1.webp",
            "width": 2400,
            "height": 1680,
            "alt": "Aakash Riviera Mall Third Floor Plan"
          }
        }
      ]
    },
    "gallery": {
      "heading": "Gallery",
      "groups": [
        {
          "label": "External Views",
          "photos": [
            {
              "src": "/images/aakash-india/2025-06-cam_02-rev-1-scaled.webp",
              "width": 2400,
              "height": 1351,
              "alt": "Cam_02 REV 1"
            },
            {
              "src": "/images/aakash-india/2025-06-cam_05_akash-rivera-scaled.webp",
              "width": 2400,
              "height": 1351,
              "alt": "Cam_05_Akash Rivera"
            },
            {
              "src": "/images/aakash-india/2025-06-happy-street-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Happy Street"
            },
            {
              "src": "/images/aakash-india/2025-07-lake-cam_rivera-min-scaled.webp",
              "width": 2400,
              "height": 1368,
              "alt": "lake Cam_Rivera-min"
            },
            {
              "src": "/images/aakash-india/2025-07-night-drone-min-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Night Drone-min"
            }
          ]
        },
        {
          "label": "Interior Design",
          "photos": [
            {
              "src": "/images/aakash-india/2025-07-atrium-03-min-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Atrium 03-min"
            },
            {
              "src": "/images/aakash-india/2025-07-atrium-01-min-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Atrium 01-min"
            },
            {
              "src": "/images/aakash-india/2025-07-atrium-02-min-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Atrium 02-min"
            },
            {
              "src": "/images/aakash-india/2025-07-5keast-court-min-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "5kEast Court-min"
            },
            {
              "src": "/images/aakash-india/2025-07-east-court-min-1-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "East Court-min"
            }
          ]
        }
      ]
    },
    "location": {
      "heading": "Location",
      "mapTitle": "Aakash Riviera Mall, Dobo, New Jamshedpur, Jharkhand 832110",
      "mapEmbedUrl": "https://maps.google.com/maps?q=Aakash%20Riviera%20Mall%2C%20Dobo%2C%20New%20Jamshedpur%2C%20Jharkhand%20832110&t=m&z=14&output=embed&iwloc=near",
      "addressHeading": "Address",
      "address": "Aakash Riviera Mall, Dobo (New Jamshedpur) – Jharkhand",
      "transportHeading": "Key transport",
      "transportLeft": [
        {
          "label": "SAI Mandir",
          "distance": "2.6 kms"
        },
        {
          "label": "Loyola School",
          "distance": "4.5 kms"
        },
        {
          "label": "Sonari Airport",
          "distance": "4.2 kms"
        }
      ],
      "transportRight": [
        {
          "label": "TMH Hospital",
          "distance": "5.4 km"
        },
        {
          "label": "Brahmanand Hospital",
          "distance": "5.4 km"
        },
        {
          "label": "Tatanagar Rail Station",
          "distance": "8.1 km"
        }
      ]
    },
    "enquiryMeta": {
      "heading": "Enquiry",
      "subtitle": "Wish to get a call back from our team? Fill in your details.",
      "formName": "Riviera Enquiry Form",
      "brochureLabel": "Download Brochure"
    },
    "brochureMeta": {
      "heading": "Download Brochure",
      "formName": "Riviera PopUp",
      "background": {
        "src": "/images/aakash-india/2024-01-front-cam-akash-rivera-scaled.webp",
        "width": 2400,
        "height": 1351,
        "alt": "Aakash Riviera Mall"
      }
    }
  },
  {
    "slug": "aakash-aananda",
    "path": "/portfolio/aakash-aananda/",
    "seoTitle": "Flats in Dimna Main Road | 2, 3 & 4 BHK Flats | Aakash Aananda",
    "description": "Discover premium residential flats on Dimna Main Road at Aakash Aananda, featuring 2, 3 & 4 BHK flats, duplexes, penthouses and commercial spaces designed for modern living and investment.",
    "title": "Aakash Aananda",
    "banner": {
      "src": "/images/aakash-india/2025-01-view4-scaled.webp",
      "width": 2400,
      "height": 1350,
      "alt": "Aakash Aananda"
    },
    "ogImage": {
      "src": "/images/aakash-india/2025-01-view4-scaled.webp",
      "width": 2400,
      "height": 1350,
      "alt": "Aakash Aananda"
    },
    "menu": [
      {
        "href": "#overview",
        "label": "Overview"
      },
      {
        "href": "#amenities",
        "label": "Facilities"
      },
      {
        "href": "#site_plan",
        "label": "Site Plan"
      },
      {
        "href": "#unit_plans",
        "label": "Unit Plans"
      },
      {
        "href": "#gallery",
        "label": "Gallery"
      },
      {
        "href": "#video",
        "label": "Video"
      },
      {
        "href": "#location",
        "label": "Location"
      },
      {
        "href": "#enquiry",
        "label": "Enquiry"
      }
    ],
    "overview": {
      "heading": "Overview",
      "image": {
        "src": "/images/aakash-india/2025-01-view4-scaled.webp",
        "width": 2400,
        "height": 1350,
        "alt": "Aakash Aananda"
      },
      "paragraphs": [
        "A vibrant destination where inclusive retail reshapes lifestyles, seamlessly blending commercial & residential spaces to create a dynamic & appealing hub. Located in the heart of India's Steel City, this prime location offers seamless connectivity to the city's key areas, blending vibrant urban living with a welcoming community vibe."
      ],
      "meta": [
        {
          "label": "Status",
          "value": "Ongoing"
        },
        {
          "label": "Area",
          "value": "1763 sq. to 4797 sq. ft."
        },
        {
          "label": "Location",
          "value": "Dimna main road"
        },
        {
          "label": "Type",
          "value": "Residential + Commercial"
        },
        {
          "label": "BHK",
          "value": "2/3/4 & Duplex/Penthouses"
        },
        {
          "label": "Total",
          "value": "31 Units"
        },
        {
          "label": "Tower",
          "value": "B + G + 8"
        },
        {
          "label": "RERA NO",
          "value": "JHARERA/PROJECT/212/2024",
          "compact": true
        }
      ]
    },
    "highlights": [
      {
        "variant": "cream",
        "icon": {
          "kind": "image",
          "image": {
            "src": "/images/aakash-india/2025-01-location-1.webp",
            "width": 512,
            "height": 512,
            "alt": ""
          }
        },
        "kicker": "Location",
        "title": "Dimna main road"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "image",
          "image": {
            "src": "/images/aakash-india/2025-01-motorway-1.webp",
            "width": 512,
            "height": 512,
            "alt": ""
          }
        },
        "kicker": "Proposed Flyover",
        "title": "Connecting National Highway"
      },
      {
        "variant": "cream",
        "icon": {
          "kind": "image",
          "image": {
            "src": "/images/aakash-india/2025-01-terrace-1.webp",
            "width": 512,
            "height": 512,
            "alt": ""
          }
        },
        "kicker": "Architectural Marvel",
        "title": "Double-height Sky Decks"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "image",
          "image": {
            "src": "/images/aakash-india/2025-01-skyscrapers.webp",
            "width": 512,
            "height": 512,
            "alt": ""
          }
        },
        "kicker": "Exclusivity Redefined",
        "title": "Residencial + Commercial"
      }
    ],
    "walkthrough": {
      "heading": "Explore Aakash Aananda – Flats on Dimna Main Road",
      "videoId": "9OVjuw4pzk4",
      "poster": {
        "src": "/images/aakash-india/2025-01-view3-1-scaled.webp",
        "width": 2400,
        "height": 1350,
        "alt": "Aakash Aananda walkthrough"
      },
      "brochureLabel": "download Brochure"
    },
    "amenities": {
      "heading": "Premium Facilities for Modern Living",
      "subtitle": "Discover an array of modern comforts and conveniences tailored to enhance your daily living experience at our residential apartments.",
      "items": [
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-01-project-2-1-1-1.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "24/7 Security"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-01-air-conditioner.webp",
              "width": 512,
              "height": 512,
              "alt": ""
            }
          },
          "label": "Fully AC Apartments"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-01-high-school-1.svg",
              "width": 55,
              "height": 55,
              "alt": ""
            }
          },
          "label": "Community Hall"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-01-terrace.webp",
              "width": 512,
              "height": 512,
              "alt": ""
            }
          },
          "label": "Open Terrace"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2025-01-esoteric.webp",
              "width": 512,
              "height": 512,
              "alt": ""
            }
          },
          "label": "Vaastu Compliant"
        }
      ]
    },
    "plans": {
      "heading": "2, 3 & 4 BHK Flat Plans on Dimna Main Road",
      "note": "* Click for larger view",
      "tabs": [
        {
          "label": "Basement Plan",
          "image": {
            "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-01-scaled.webp",
            "width": 2400,
            "height": 1200,
            "alt": "Aakash Aananda Basement Plan"
          }
        },
        {
          "label": "Master Plan",
          "image": {
            "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-02-scaled.webp",
            "width": 2400,
            "height": 1200,
            "alt": "Aakash Aananda Master Plan"
          }
        },
        {
          "label": "Floor Plan",
          "subTabs": [
            {
              "label": "1st Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-03-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 1st Floor Plan"
              }
            },
            {
              "label": "2nd Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-04-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 2nd Floor Plan"
              }
            },
            {
              "label": "3rd & 5th Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-05-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 3rd & 5th Floor Plan"
              }
            },
            {
              "label": "4th & 6th Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-06-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 4th & 6th Floor Plan"
              }
            },
            {
              "label": "7th Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-07-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 7th Floor Plan"
              }
            },
            {
              "label": "8th Floor Plan",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-08-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda 8th Floor Plan"
              }
            }
          ]
        },
        {
          "label": "Roof Plan",
          "image": {
            "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-09-scaled.webp",
            "width": 2400,
            "height": 1200,
            "alt": "Aakash Aananda Roof Plan"
          }
        },
        {
          "label": "Even Floor / Odd Floor",
          "subTabs": [
            {
              "label": "Flat A",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-10-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Even / Odd Floor Flat A"
              }
            },
            {
              "label": "Flat C",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-11-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Even / Odd Floor Flat C"
              }
            },
            {
              "label": "Flat D",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_aw-18-scaled-1.webp",
                "width": 2400,
                "height": 1198,
                "alt": "Aakash Aananda Even / Odd Floor Flat D"
              }
            },
            {
              "label": "Flat E",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-13-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Even / Odd Floor Flat E"
              }
            }
          ]
        },
        {
          "label": "Lower Duplex",
          "subTabs": [
            {
              "label": "Flat A",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-14-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Lower Duplex Flat A"
              }
            },
            {
              "label": "Flat B",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-15-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Lower Duplex Flat B"
              }
            },
            {
              "label": "Flat C",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-16-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Lower Duplex Flat C"
              }
            },
            {
              "label": "Flat D",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-17-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Lower Duplex Flat D"
              }
            },
            {
              "label": "Flat E",
              "image": {
                "src": "/images/aakash-india/2025-01-aakash-ananda_brochure_22x11_floor-plan-18-scaled.webp",
                "width": 2400,
                "height": 1200,
                "alt": "Aakash Aananda Lower Duplex Flat E"
              }
            }
          ]
        }
      ]
    },
    "gallery": {
      "heading": "Aakash Aananda Flats & Project Gallery",
      "groups": [
        {
          "label": "Outdoor",
          "photos": [
            {
              "src": "/images/aakash-india/2025-01-view1-scaled-e1737812106378.webp",
              "width": 2400,
              "height": 1468,
              "alt": "view1"
            },
            {
              "src": "/images/aakash-india/2025-01-view3-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "view3"
            },
            {
              "src": "/images/aakash-india/2025-01-view4-2-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "2 bhk flat in Jamshedpur"
            }
          ]
        },
        {
          "label": "Indoor",
          "photos": [
            {
              "src": "/images/aakash-india/2025-01-banquet-revised-1-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "banquet-revised (1)"
            },
            {
              "src": "/images/aakash-india/2025-01-entrance-lobby-revised-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Entrance lobby-revised"
            },
            {
              "src": "/images/aakash-india/2025-01-liv-din-revised-scaled.webp",
              "width": 2400,
              "height": 1489,
              "alt": "Liv-Din-revised"
            }
          ]
        }
      ]
    },
    "location": {
      "heading": "Prime Location on Dimna Main Road",
      "mapTitle": "Aakash Aananda | Sankosai, Dimna road, Mango, Jamshedpur, Jharkhand",
      "mapEmbedUrl": "https://maps.google.com/maps?q=Aakash%20Aananda%20%7C%20Sankosai%2C%20Dimna%20road%2C%20Mango%2C%20Jamshedpur%2C%20Jharkhand&t=m&z=14&output=embed&iwloc=near",
      "addressHeading": "Address",
      "address": "Aakash Aananda | No.5, Sankosai, Dimna road, Mango, Jamshedpur, Jharkhand",
      "transportHeading": "Key transport",
      "transportLeft": [
        {
          "label": "School",
          "distance": "600 m"
        },
        {
          "label": "Axis Bank",
          "distance": "50 m"
        },
        {
          "label": "Hospital",
          "distance": "2.1 kms"
        }
      ],
      "transportRight": [
        {
          "label": "Connectivity",
          "distance": "1.8 kms"
        },
        {
          "label": "Market",
          "distance": "2.4 kms"
        },
        {
          "label": "Payal Cinema",
          "distance": "2.4 kms"
        }
      ]
    },
    "enquiryMeta": {
      "heading": "Enquiry",
      "subtitle": "Wish to get a call back from our team? Fill in your details.",
      "formName": "Nirvana Enquiry Form",
      "brochureLabel": "download Brochure"
    },
    "brochureMeta": {
      "heading": "Download Brochure",
      "formName": "Aananda Website Form",
      "background": {
        "src": "/images/aakash-india/2025-01-view4-scaled.webp",
        "width": 2400,
        "height": 1350,
        "alt": "Aakash Aananda"
      }
    }
  },
  {
    "slug": "nirvana",
    "path": "/portfolio/nirvana/",
    "seoTitle": "Premium Residential Apartment | 3 & 4 BHK Luxury Flats for sale in Sonari, Jamshedpur",
    "description": "Experience luxurious living at NIRVANA. The project offers spacious apartments with double-height grand sky decks and a terrace clubhouse. The ultimate living awaits you.",
    "title": "Aakash Nirvana",
    "banner": {
      "src": "/images/aakash-india/2024-01-aakash-india-shot-17-1-scaled.webp",
      "width": 2400,
      "height": 1350,
      "alt": "Aakash Nirvana"
    },
    "ogImage": {
      "src": "/images/aakash-india/2019-10-shot_06_edit-1-scaled-1-1024x576-1.webp",
      "width": 1024,
      "height": 576,
      "alt": "Aakash Nirvana"
    },
    "menu": [
      {
        "href": "#overview",
        "label": "Overview"
      },
      {
        "href": "#amenities",
        "label": "Amenities"
      },
      {
        "href": "#site_plan",
        "label": "Site Plan"
      },
      {
        "href": "#unit_plans",
        "label": "Unit Plans"
      },
      {
        "href": "#gallery",
        "label": "Gallery"
      },
      {
        "href": "#video",
        "label": "Video"
      },
      {
        "href": "#location",
        "label": "Location"
      },
      {
        "href": "#enquiry",
        "label": "Enquiry"
      }
    ],
    "overview": {
      "heading": "Overview",
      "image": {
        "src": "/images/aakash-india/2019-10-shot_06_edit-1-scaled-1-1024x576-1.webp",
        "width": 1024,
        "height": 576,
        "alt": "Aakash Nirvana"
      },
      "paragraphs": [
        "Welcome to the NIRVANA of Luxurious Living, where spacious apartments are elegantly constructed with choices of up to four double-height grand and breathtaking sky decks, featuring a club house & swimming pool on the terrace for the ultimate lifestyle experience."
      ],
      "meta": [
        {
          "label": "Status",
          "value": "Ongoing"
        },
        {
          "label": "Area",
          "value": "2150 to 3700 sq. ft"
        },
        {
          "label": "Location",
          "value": "Sonari, Jamshedpur"
        },
        {
          "label": "Type",
          "value": "Residential"
        },
        {
          "label": "BHK",
          "value": "3 & 4"
        },
        {
          "label": "Apartments",
          "value": "60"
        },
        {
          "label": "Total Towers",
          "value": "1, G+15"
        },
        {
          "label": "RERA NO",
          "value": "JHARERA/PROJECT/106/2023",
          "compact": true
        }
      ]
    },
    "highlights": [
      {
        "variant": "cream",
        "icon": {
          "kind": "opal",
          "name": "city"
        },
        "kicker": "Exclusivity Redefined",
        "title": "60 Select Apartments"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "opal",
          "name": "pool"
        },
        "kicker": "Aquatic Experience",
        "title": "Swimming Pool on The 16th Floor"
      },
      {
        "variant": "cream",
        "icon": {
          "kind": "opal",
          "name": "community_2"
        },
        "kicker": "Exclusive Social Hub:",
        "title": "Club-house on Terrace"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "opal",
          "name": "enviroment"
        },
        "kicker": "Architectural Marvel",
        "title": "Double-height Sky Decks"
      }
    ],
    "walkthrough": {
      "heading": "Walkthrough",
      "videoId": "BLCoWYRLVeQ",
      "poster": {
        "src": "/images/aakash-india/2024-01-aakash-india-shot-13.webp",
        "width": 2000,
        "height": 1126,
        "alt": "Aakash Nirvana walkthrough"
      },
      "brochureLabel": "download brochure"
    },
    "amenities": {
      "heading": "Amenities",
      "subtitle": "Discover an array of modern comforts and conveniences tailored to enhance your daily living experience at our residential apartments.",
      "items": [
        {
          "icon": {
            "kind": "opal",
            "name": "pool"
          },
          "label": "Rooftop Swimming Pool"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "garden"
          },
          "label": "Outdoor Games Area"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "product"
          },
          "label": "Double-Height Entrance"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "play_area"
          },
          "label": "Indoor Games Area"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "fitness"
          },
          "label": "Gymnasium"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-travelling.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Gate View"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-night-club.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Rooftop Clubhouse"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "amenities"
          },
          "label": "Lobby"
        }
      ]
    },
    "plans": {
      "heading": "Plans",
      "note": "* Click for larger view",
      "tabs": [
        {
          "label": "Roof Plan",
          "image": {
            "src": "/images/aakash-india/2024-02-akash-nirvana-floor-plan-page-06.webp",
            "width": 2400,
            "height": 1740,
            "alt": "Aakash Nirvana Roof Plan"
          }
        },
        {
          "label": "Ground Floor Plan",
          "image": {
            "src": "/images/aakash-india/2024-02-akash-nirvana-floor-plan-page-01.webp",
            "width": 2400,
            "height": 1740,
            "alt": "Aakash Nirvana Ground Floor Plan"
          }
        },
        {
          "label": "Floor Plan",
          "image": {
            "src": "/images/aakash-india/2024-02-akash-nirvana-floor-plan-page-02.webp",
            "width": 2400,
            "height": 1740,
            "alt": "Aakash Nirvana Floor Plan"
          }
        }
      ]
    },
    "gallery": {
      "heading": "Gallery",
      "groups": [
        {
          "label": "Outdoor",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-1.webp",
              "width": 301,
              "height": 225,
              "alt": "1"
            },
            {
              "src": "/images/aakash-india/2024-01-2.webp",
              "width": 301,
              "height": 225,
              "alt": "2"
            },
            {
              "src": "/images/aakash-india/2024-01-3.webp",
              "width": 301,
              "height": 225,
              "alt": "3"
            },
            {
              "src": "/images/aakash-india/2024-01-4.webp",
              "width": 301,
              "height": 225,
              "alt": "4"
            },
            {
              "src": "/images/aakash-india/2024-01-5.webp",
              "width": 301,
              "height": 225,
              "alt": "5"
            }
          ]
        },
        {
          "label": "Interior Design",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-kitchen.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Kitchen"
            },
            {
              "src": "/images/aakash-india/2024-01-living-room.webp",
              "width": 2400,
              "height": 1351,
              "alt": "Living Room"
            },
            {
              "src": "/images/aakash-india/2024-01-bedroom.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Bedroom"
            },
            {
              "src": "/images/aakash-india/2024-01-entrance-lobby-1.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Entrance lobby 1"
            }
          ]
        },
        {
          "label": "Club",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-shot_14_-1.webp",
              "width": 1667,
              "height": 938,
              "alt": "Shot_14_"
            },
            {
              "src": "/images/aakash-india/2024-01-pool-cam_aakash-india-1.webp",
              "width": 1667,
              "height": 1000,
              "alt": "Pool Cam_Aakash India"
            },
            {
              "src": "/images/aakash-india/2024-01-aakash-india-shot-13-1.webp",
              "width": 2000,
              "height": 1126,
              "alt": "Aakash India - Shot - 13"
            },
            {
              "src": "/images/aakash-india/2024-01-gym-3.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Gym"
            }
          ]
        }
      ]
    },
    "constructionUpdate": {
      "heading": "Construction Update",
      "href": "https://youtu.be/0pwVXVCiqX8",
      "background": {
        "src": "/images/aakash-india/2024-02-2.webp",
        "width": 1280,
        "height": 855,
        "alt": "Aakash Nirvana construction update"
      }
    },
    "location": {
      "heading": "Location",
      "mapTitle": "Aakash Nirvana, Behind TGS Fabrication Yard, Panchwati Nagar, Marine Drive, Sonari",
      "mapEmbedUrl": "https://maps.google.com/maps?q=Aakash%20Nirvana%2C%20Behind%20TGS%20Fabrication%20Yard%2C%20Panchwati%20Nagar%2C%20Marine%20Drive%2C%20Sonari%20&t=m&z=14&output=embed&iwloc=near",
      "addressHeading": "Address",
      "address": "Aakash Nirvana, Behind TGS Fabrication Yard, Panchwati Nagar, Marine Drive, Sonari – 831011",
      "transportHeading": "Key transport",
      "transportLeft": [
        {
          "label": "School",
          "distance": "6.4kms"
        },
        {
          "label": "Market",
          "distance": "5.8kms"
        },
        {
          "label": "Sonari Airport",
          "distance": "2.2 kms"
        },
        {
          "label": "Railway Station",
          "distance": "9.2 kms"
        }
      ],
      "transportRight": [
        {
          "label": "Shopping Mall",
          "distance": "5.8 kms"
        },
        {
          "label": "Sai Mandir",
          "distance": "4.2 kms"
        },
        {
          "label": "THM Hospital",
          "distance": "5.4 kms"
        }
      ]
    },
    "enquiryMeta": {
      "heading": "Enquiry",
      "subtitle": "Wish to get a call back from our team? Fill in your details.",
      "formName": "Nirvana Enquiry Form",
      "brochureLabel": "download brochure"
    },
    "brochureMeta": {
      "heading": "Download Brochure",
      "formName": "Nirvana PopUp",
      "background": {
        "src": "/images/aakash-india/2023-12-aakash-nirvana.webp",
        "width": 2200,
        "height": 1696,
        "alt": "Aakash Nirvana"
      }
    }
  },
  {
    "slug": "courtyard",
    "path": "/portfolio/courtyard/",
    "seoTitle": "Aakash Courtyard | Premium Office & Business Spaces in Jamshedpur",
    "description": "Explore Courtyard, a premium commercial project by Aakash India offering modern office space for sale in Jamshedpur. Discover prime business locations, retail spaces, and excellent investment opportunities.",
    "title": "Aakash Courtyard",
    "banner": {
      "src": "/images/aakash-india/2024-01-cam-05-1-scaled.webp",
      "width": 2400,
      "height": 1193,
      "alt": "Aakash Courtyard"
    },
    "ogImage": {
      "src": "/images/aakash-india/2023-12-3.webp",
      "width": 1000,
      "height": 560,
      "alt": "Aakash Courtyard"
    },
    "menu": [
      {
        "href": "#overview",
        "label": "Overview"
      },
      {
        "href": "#amenities",
        "label": "Amenities"
      },
      {
        "href": "#site_plan",
        "label": "Site Plan"
      },
      {
        "href": "#unit_plans",
        "label": "Unit Plans"
      },
      {
        "href": "#gallery",
        "label": "Gallery"
      },
      {
        "href": "#video",
        "label": "Video"
      },
      {
        "href": "#location",
        "label": "Location"
      },
      {
        "href": "#enquiry",
        "label": "Enquiry"
      }
    ],
    "overview": {
      "heading": "Overview",
      "image": {
        "src": "/images/aakash-india/2023-12-3.webp",
        "width": 1000,
        "height": 560,
        "alt": "Aakash Courtyard"
      },
      "paragraphs": [
        "The Courtyard stands tall next to Aakash Riviera, seamlessly integrating lifestyle and business. Nestled in the lap of the hills, by the river, Riviera is a social hub studded with luxurious apartments, boutique restaurants, and divine culinary experiences."
      ],
      "meta": [
        {
          "label": "Status",
          "value": "Ongoing"
        },
        {
          "label": "Area",
          "value": "957 to 3012 sq. ft"
        },
        {
          "label": "Location",
          "value": "New Jamshedpur"
        },
        {
          "label": "Type",
          "value": "Corporate Park"
        },
        {
          "label": "Apartments",
          "value": "1200"
        },
        {
          "label": "Total Towers",
          "value": "1"
        },
        {
          "label": "BHK",
          "value": "Commercial Spaces"
        },
        {
          "label": "RERA NO",
          "value": "JHARERA/PROJECT/86/2022",
          "compact": true
        }
      ]
    },
    "highlights": [
      {
        "variant": "cream",
        "icon": {
          "kind": "opal",
          "name": "city"
        },
        "kicker": "Dynamic Business Hub",
        "title": "Commercial Complex"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "building"
        },
        "kicker": "Flexible Office Spaces",
        "title": "Floors with Personalized Deck"
      },
      {
        "variant": "cream",
        "icon": {
          "kind": "svg",
          "src": "/images/aakash-india/2024-01-d6238e807b289ba83878cfbe605a8406-1.svg"
        },
        "kicker": "Relaxed Networking",
        "title": "Sky Lounge and Cafe"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "opal",
          "name": "product"
        },
        "kicker": "Professional spaces",
        "title": "Well Designed Business Centre"
      }
    ],
    "walkthrough": {
      "heading": "Walkthrough",
      "videoId": "diEQBRKp-Yg",
      "poster": {
        "src": "/images/aakash-india/2024-01-business-centre_c.webp",
        "width": 2000,
        "height": 1125,
        "alt": "Aakash Courtyard walkthrough"
      },
      "brochureLabel": "download Brochure"
    },
    "amenities": {
      "heading": "Amenities",
      "subtitle": "Discover an array of modern comforts and conveniences tailored to enhance your daily living experience at our residential apartments.",
      "items": [
        {
          "icon": {
            "kind": "opal",
            "name": "security_2"
          },
          "label": "24/7 security services"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "amenities"
          },
          "label": "Mezannine floor with wash room and pantry"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "firefighting"
          },
          "label": "Adequate 3 phase power"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/riviera/banquet-icon.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Multipurpose Banquet with kitchen"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "cctv"
          },
          "label": "CCTV Surveillance"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "community"
          },
          "label": "Visitor/Employee Access areas"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-shopping-mall.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Shoping Mall"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-parking.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Pay and park facility"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "product"
          },
          "label": "Retail Plazas"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-chairs.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Outdoor cafe and dining area within preserved trees"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-brainstorming.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Signature Business Centre"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "enviroment"
          },
          "label": "Flexible Conference Facilities"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-smoking.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Smoking Zone"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-backup.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Power backup upto 1000 watt"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "firefighting"
          },
          "label": "Fire Detection And Fire Fighting Systems"
        }
      ]
    },
    "plans": {
      "heading": "Plans",
      "note": "* Click for larger view",
      "tabs": [
        {
          "label": "GROUND FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2024-01-ground-flor-plan.webp",
            "width": 1024,
            "height": 512,
            "alt": "Aakash Courtyard Ground Floor Plan"
          }
        },
        {
          "label": "1ST FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-1f.webp",
            "width": 878,
            "height": 367,
            "alt": "Aakash Courtyard 1st Floor Plan"
          }
        },
        {
          "label": "2ND FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-2f.webp",
            "width": 877,
            "height": 366,
            "alt": "Aakash Courtyard 2nd Floor Plan"
          }
        },
        {
          "label": "3RD FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-3f.webp",
            "width": 877,
            "height": 366,
            "alt": "Aakash Courtyard 3rd Floor Plan"
          }
        },
        {
          "label": "4TH FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-4f.webp",
            "width": 877,
            "height": 366,
            "alt": "Aakash Courtyard 4th Floor Plan"
          }
        },
        {
          "label": "5TH FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-5f.webp",
            "width": 875,
            "height": 364,
            "alt": "Aakash Courtyard 5th Floor Plan"
          }
        },
        {
          "label": "6TH FLOOR",
          "image": {
            "src": "/images/aakash-india/2024-01-6f.webp",
            "width": 877,
            "height": 365,
            "alt": "Aakash Courtyard 6th Floor Plan"
          }
        },
        {
          "label": "MEZZANINE FLOOR PLAN",
          "image": {
            "src": "/images/aakash-india/2024-01-mezzanin-scaled.webp",
            "width": 2400,
            "height": 1200,
            "alt": "Aakash Courtyard Mezzanine Floor Plan"
          }
        }
      ]
    },
    "gallery": {
      "heading": "Gallery",
      "groups": [
        {
          "label": "Outdoor",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-1-1.webp",
              "width": 301,
              "height": 225,
              "alt": "1"
            },
            {
              "src": "/images/aakash-india/2024-01-2-1.webp",
              "width": 301,
              "height": 225,
              "alt": "2"
            },
            {
              "src": "/images/aakash-india/2024-01-3-1.webp",
              "width": 301,
              "height": 225,
              "alt": "3"
            },
            {
              "src": "/images/aakash-india/2024-01-4-1.webp",
              "width": 301,
              "height": 225,
              "alt": "4"
            },
            {
              "src": "/images/aakash-india/2024-01-6.webp",
              "width": 301,
              "height": 225,
              "alt": "6"
            },
            {
              "src": "/images/aakash-india/2024-01-7.webp",
              "width": 301,
              "height": 225,
              "alt": "7"
            },
            {
              "src": "/images/aakash-india/2024-01-8.webp",
              "width": 301,
              "height": 225,
              "alt": "8"
            },
            {
              "src": "/images/aakash-india/2024-01-9.webp",
              "width": 301,
              "height": 225,
              "alt": "9"
            },
            {
              "src": "/images/aakash-india/2024-01-10.webp",
              "width": 301,
              "height": 225,
              "alt": "10"
            },
            {
              "src": "/images/aakash-india/2024-01-11.webp",
              "width": 301,
              "height": 225,
              "alt": "11"
            },
            {
              "src": "/images/aakash-india/2024-01-12.webp",
              "width": 301,
              "height": 225,
              "alt": "12"
            },
            {
              "src": "/images/aakash-india/2024-02-ex_03-scaled.webp",
              "width": 2400,
              "height": 1349,
              "alt": "EX_03"
            },
            {
              "src": "/images/aakash-india/2024-02-ext-01-1-scaled.webp",
              "width": 2400,
              "height": 1349,
              "alt": "Ext-01"
            },
            {
              "src": "/images/aakash-india/2024-02-ex_06-1-scaled.webp",
              "width": 2400,
              "height": 1142,
              "alt": "EX_06"
            },
            {
              "src": "/images/aakash-india/2024-02-ex2-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "ex2"
            }
          ]
        },
        {
          "label": "Interior Design",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-ex_20.webp",
              "width": 1667,
              "height": 938,
              "alt": "EX_20"
            },
            {
              "src": "/images/aakash-india/2024-02-cafe-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Cafe"
            },
            {
              "src": "/images/aakash-india/2024-02-conference-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Conference"
            },
            {
              "src": "/images/aakash-india/2024-02-entrance-lobby_c-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Entrance Lobby_C"
            },
            {
              "src": "/images/aakash-india/2024-02-office-area-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Office Area"
            },
            {
              "src": "/images/aakash-india/2024-02-office-deck-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Office Deck"
            },
            {
              "src": "/images/aakash-india/2024-02-office-deck-tif.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Office Deck"
            },
            {
              "src": "/images/aakash-india/2024-02-business-centre_c-scaled.webp",
              "width": 2400,
              "height": 1350,
              "alt": "Business centre_C"
            }
          ]
        }
      ]
    },
    "location": {
      "heading": "Location",
      "mapTitle": "Aakash Courtyard | Commercial Complex | Office Space Dobo, Saraiakela",
      "mapEmbedUrl": "https://maps.google.com/maps?q=Aakash%20Courtyard%20%7C%20Commercial%20Complex%20%7C%20Office%20Space%20Dobo%2C%20Saraiakela&t=m&z=14&output=embed&iwloc=near",
      "addressHeading": "Address",
      "address": "Aakash Courtyard, Next to Aakash Riviera, New Jamshedpur, Dobo,Saraiakela Kharsanwan",
      "transportHeading": "Key transport",
      "transportLeft": [
        {
          "label": "SAI Mandir",
          "distance": "1.9kms"
        },
        {
          "label": "Circuit House",
          "distance": "2.9 kms"
        },
        {
          "label": "Loyola School",
          "distance": "3.2 kms"
        },
        {
          "label": "Sonari Airport",
          "distance": "3.8 kms"
        }
      ],
      "transportRight": [
        {
          "label": "TATA Main Hospital",
          "distance": "4.3kms"
        },
        {
          "label": "Police Station",
          "distance": "4.8 kms"
        },
        {
          "label": "Railway Station",
          "distance": "8.7 kms"
        },
        {
          "label": "Bus Station",
          "distance": "150m"
        }
      ]
    },
    "enquiryMeta": {
      "heading": "Enquiry",
      "subtitle": "Wish to get a call back from our team? Fill in your details.",
      "formName": "Courtyard Enquiry Form",
      "brochureLabel": "download Brochure"
    },
    "brochureMeta": {
      "heading": "Download Brochure",
      "formName": "courtyard PopUp",
      "background": {
        "src": "/images/aakash-india/2023-12-aakash-courtyard-scaled.webp",
        "width": 2400,
        "height": 1193,
        "alt": "Aakash Courtyard"
      }
    }
  },
  {
    "slug": "skyline",
    "path": "/portfolio/skyline/",
    "seoTitle": "Aakash Skyline Offers Commercial Apartments with Shopping Arcades",
    "description": "Elevate your living with luxurious residences, top amenities, and a premium shopping arcade at Aakash Skyline. It is a perfect place to live and unwind.",
    "title": "Aakash Skyline",
    "banner": {
      "src": "/images/aakash-india/2024-01-aerial-1-2-scaled.webp",
      "width": 2400,
      "height": 1350,
      "alt": "Aakash Skyline"
    },
    "ogImage": {
      "src": "/images/aakash-india/2023-12-4.webp",
      "width": 1000,
      "height": 560,
      "alt": "Aakash Skyline"
    },
    "menu": [
      {
        "href": "#overview",
        "label": "Overview"
      },
      {
        "href": "#amenities",
        "label": "Amenities"
      },
      {
        "href": "#site_plan",
        "label": "Site Plan"
      },
      {
        "href": "#unit_plans",
        "label": "Unit Plans"
      },
      {
        "href": "#gallery",
        "label": "Gallery"
      },
      {
        "href": "#video",
        "label": "Video"
      },
      {
        "href": "#location",
        "label": "Location"
      },
      {
        "href": "#enquiry",
        "label": "Enquiry"
      }
    ],
    "overview": {
      "heading": "Overview",
      "image": {
        "src": "/images/aakash-india/2023-12-4.webp",
        "width": 1000,
        "height": 560,
        "alt": "Aakash Skyline"
      },
      "paragraphs": [
        "Aakash Skyline is ready to transform your living, with its luxurious residences, top-notch amenities, and a well-designed air-conditioned shopping arcade. The commercial wing features the finest brands, ensuring a perfect unwinding space for all residents of Aakash Skyline!"
      ],
      "meta": [
        {
          "label": "Status",
          "value": "Ongoing"
        },
        {
          "label": "Area",
          "value": "1052 to 2385 sq. ft"
        },
        {
          "label": "Location",
          "value": "Mango, Jamshedpur"
        },
        {
          "label": "Type",
          "value": "Residential + Mall"
        },
        {
          "label": "Apartments",
          "value": "64"
        },
        {
          "label": "Total Towers",
          "value": "1, G+13"
        },
        {
          "label": "BHK",
          "value": "3, 4 & 5"
        },
        {
          "label": "RERA NO",
          "value": "JHARERA/PROJECT/114/2022",
          "compact": true
        }
      ]
    },
    "highlights": [
      {
        "variant": "cream",
        "icon": {
          "kind": "opal",
          "name": "city"
        },
        "kicker": "Luxurious Living",
        "title": "Premium Penthouse"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "building"
        },
        "kicker": "Retail Extravaganza",
        "title": "Shopping Mall"
      },
      {
        "variant": "cream",
        "icon": {
          "kind": "opal",
          "name": "fitness"
        },
        "kicker": "State-of-the-Art Gym",
        "title": "Modern Fitness Paradise"
      },
      {
        "variant": "navy",
        "icon": {
          "kind": "opal",
          "name": "product"
        },
        "kicker": "Live-Work Harmony",
        "title": "Residential Apartments"
      }
    ],
    "walkthrough": {
      "heading": "Walkthrough",
      "videoId": "KPrlm-jh6Ms",
      "poster": {
        "src": "/images/aakash-india/2024-01-akash-lobby.webp",
        "width": 2000,
        "height": 1125,
        "alt": "Aakash Skyline walkthrough"
      },
      "brochureLabel": "download Brochure"
    },
    "amenities": {
      "heading": "Amenities",
      "subtitle": "Discover an array of modern comforts and conveniences tailored to enhance your daily living experience at our residential apartments.",
      "items": [
        {
          "icon": {
            "kind": "opal",
            "name": "fitness"
          },
          "label": "Fully Equipped Air Conditioned Gym"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-shopping-mall.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Shopping Mall"
        },
        {
          "icon": {
            "kind": "image",
            "image": {
              "src": "/images/aakash-india/2024-01-people.webp",
              "width": 256,
              "height": 256,
              "alt": ""
            }
          },
          "label": "Table Tennis"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "play_area"
          },
          "label": "Half Basketball Court"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "enviroment"
          },
          "label": "Festive Celebration"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "community_2"
          },
          "label": "Community Hall"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "play_area"
          },
          "label": "Kid's Play Area"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "fitness"
          },
          "label": "Yoga & Meditation Zone"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "cctv"
          },
          "label": "CCTV Surveillance"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "security_2"
          },
          "label": "Manned security at the complex entry point"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "security"
          },
          "label": "24 hrs manned security"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "advisor"
          },
          "label": "EPABX System"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "team_1"
          },
          "label": "24 hrs Power Supply"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "firefighting"
          },
          "label": "Fire Fighting"
        },
        {
          "icon": {
            "kind": "opal",
            "name": "product"
          },
          "label": "Dedicated Parking"
        }
      ]
    },
    "plans": {
      "heading": "Plans",
      "note": "* Click for larger view",
      "tabs": [
        {
          "label": "Residential",
          "subTabs": [
            {
              "label": "BASEMENT PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-basement-plan-1-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Basement Plan"
              }
            },
            {
              "label": "SECOND FLOOR PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-second-floor.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Second Floor Plan"
              }
            },
            {
              "label": "TYPE B PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-type-b.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Type B Plan"
              }
            },
            {
              "label": "TYPE C PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-type-c-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Type C Plan"
              }
            },
            {
              "label": "TYPE D PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-type-d-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Type D Plan"
              }
            },
            {
              "label": "TYPE E PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-type-e-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Type E Plan"
              }
            },
            {
              "label": "TYPE F PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-type-f-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Type F Plan"
              }
            },
            {
              "label": "TYPICAL FLOOR PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-typical-floor-plan-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Typical Floor Plan"
              }
            }
          ]
        },
        {
          "label": "Commercial",
          "subTabs": [
            {
              "label": "FIRST FLOOR PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-first-floor-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline First Floor Plan"
              }
            },
            {
              "label": "UPPER GROUND FLOOR PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-upper-ground-floor-plan-1.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Upper Ground Floor Plan"
              }
            },
            {
              "label": "LOWER GROUND FLOOR PLAN",
              "image": {
                "src": "/images/aakash-india/2024-01-lower-ground-floor-plan.webp",
                "width": 1200,
                "height": 848,
                "alt": "Aakash Skyline Lower Ground Floor Plan"
              }
            }
          ]
        }
      ]
    },
    "gallery": {
      "heading": "Gallery",
      "groups": [
        {
          "label": "Outdoor",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-1-2.webp",
              "width": 301,
              "height": 225,
              "alt": "1"
            },
            {
              "src": "/images/aakash-india/2024-01-2-2.webp",
              "width": 301,
              "height": 225,
              "alt": "2"
            },
            {
              "src": "/images/aakash-india/2024-01-3-2.webp",
              "width": 301,
              "height": 225,
              "alt": "3"
            },
            {
              "src": "/images/aakash-india/2024-01-4-2.webp",
              "width": 301,
              "height": 225,
              "alt": "4"
            },
            {
              "src": "/images/aakash-india/2024-01-5-2.webp",
              "width": 301,
              "height": 225,
              "alt": "flats in Jamshedpur"
            },
            {
              "src": "/images/aakash-india/2024-01-6-1.webp",
              "width": 301,
              "height": 225,
              "alt": "6"
            }
          ]
        },
        {
          "label": "Interior Design",
          "photos": [
            {
              "src": "/images/aakash-india/2024-01-akash-lobby.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Akash Lobby"
            },
            {
              "src": "/images/aakash-india/2024-01-retail.webp",
              "width": 1800,
              "height": 1013,
              "alt": "Retail"
            },
            {
              "src": "/images/aakash-india/2024-01-retail-entry-cam.webp",
              "width": 1800,
              "height": 1013,
              "alt": "Retail Entry Cam"
            },
            {
              "src": "/images/aakash-india/2024-01-retail-corridor-cam.webp",
              "width": 1800,
              "height": 1013,
              "alt": "Retail Corridor Cam"
            },
            {
              "src": "/images/aakash-india/2024-01-living-_-dining_jpeg.webp",
              "width": 1800,
              "height": 1013,
              "alt": "Living _ Dining_JPEG"
            },
            {
              "src": "/images/aakash-india/2024-01-indoor-game_jpeg.webp",
              "width": 2000,
              "height": 1125,
              "alt": "Indoor Game_JPEG"
            },
            {
              "src": "/images/aakash-india/2024-01-cam_07-d1.webp",
              "width": 2000,
              "height": 936,
              "alt": "cam_07 D1"
            },
            {
              "src": "/images/aakash-india/2024-01-gym-2.webp",
              "width": 1800,
              "height": 1013,
              "alt": "Gym"
            }
          ]
        }
      ]
    },
    "constructionUpdate": {
      "heading": "Construction Update",
      "href": "https://youtu.be/0pwVXVCiqX8",
      "background": {
        "src": "/images/aakash-india/2024-02-shutterstock_559826938-scaled.webp",
        "width": 2400,
        "height": 1350,
        "alt": "Aakash Skyline construction update"
      }
    },
    "location": {
      "heading": "Location",
      "mapTitle": "Aakash Skyline | Residential Apartment & Commercial Complex | 2/3 BHK Luxury flat Mango, Jamshedpur",
      "mapEmbedUrl": "https://maps.google.com/maps?q=Aakash%20Skyline%20%7C%20Residential%20Apartment%20%26%20Commercial%20Complex%20%7C%202%2F3%20BHK%20Luxury%20flat%20Mango%2C%20Jamshedpur&t=m&z=14&output=embed&iwloc=near",
      "addressHeading": "Address",
      "address": "near Chepapul, Chepapul, Mango, Jamshedpur, Tamlia, Jharkhand 831020, India",
      "transportHeading": "Key transport",
      "transportLeft": [
        {
          "label": "School",
          "distance": "200 Mts"
        },
        {
          "label": "Aakash Heights",
          "distance": "1km"
        },
        {
          "label": "Sheyn int. School",
          "distance": "1km"
        },
        {
          "label": "NH 33",
          "distance": "1km"
        },
        {
          "label": "Saha Aakash",
          "distance": "1.2km"
        }
      ],
      "transportRight": [
        {
          "label": "Big Bazar",
          "distance": "2.6km"
        },
        {
          "label": "Hospital",
          "distance": "2.8km"
        },
        {
          "label": "Reliance Fresh",
          "distance": "3.7km"
        },
        {
          "label": "Payal Cinema",
          "distance": "3.4km"
        }
      ]
    },
    "enquiryMeta": {
      "heading": "Enquiry",
      "subtitle": "Wish to get a call back from our team? Fill in your details.",
      "formName": "Skyline Enquiry Form",
      "brochureLabel": "download Brochure"
    },
    "brochureMeta": {
      "heading": "Download Brochure",
      "formName": "Skyline PopUp",
      "background": {
        "src": "/images/aakash-india/2023-12-aakash-skyline.webp",
        "width": 2400,
        "height": 1350,
        "alt": "Aakash Skyline"
      }
    }
  }
];

export const ongoingProjects: ProjectDetail[] = RAW_ONGOING_PROJECTS.map(
  ({ enquiryMeta, brochureMeta, ...rest }) => ({
    ...rest,
    enquiry: {
      heading: enquiryMeta.heading,
      subtitle: enquiryMeta.subtitle,
      formName: enquiryMeta.formName,
      fields: ENQUIRY_FIELDS,
      brochureLabel: enquiryMeta.brochureLabel,
      complaintPhoneLabel: "7969059999",
      complaintPhoneHref: "tel:+917969059999",
      complaintEmail: "info@aakashindia.in",
    },
    brochureModal: {
      heading: brochureMeta.heading,
      formName: brochureMeta.formName,
      background: brochureMeta.background,
      fields: BROCHURE_FIELDS,
    },
    jsonLd: [buildOngoingJsonLd({
      path: rest.path,
      seoTitle: rest.seoTitle,
      description: rest.description,
      title: rest.title,
      ogImage: rest.ogImage,
    })],
    whatsappMessage: `Hi *Aakash India*! I need more info about ${rest.title} https://aakashindia.in${rest.path}.`,
  })
);

const ongoingBySlug = new Map(ongoingProjects.map((p) => [p.slug, p]));

export const ongoingProjectSlugs = ongoingProjects.map((p) => p.slug);

export function getOngoingProject(slug: string): ProjectDetail | undefined {
  return ongoingBySlug.get(slug);
}
