export const NAVIGATION_ITEMS = [
  {
    id: "about",
    label: "About",
    to: "/about",
    eyebrow: "Corporate Identity • Est. 2018",
    headline: "Built on Trust. Proven Across Dubai.",
    description:
      "One direct team handling civil construction, MEP services, and custom interior fit-outs.",
    featuredImage: "/generated/about-company-profile.jpg",
    featuredCaption: "3504, Aspin Commercial Tower • Sheikh Zayed Road, Dubai",
    layout: "list",
    links: [
      {
        label: "Company Profile",
        to: "/about/company-profile",
        description: "Who we are and how our Dubai office runs every job.",
      },
      {
        label: "Legacy",
        to: "/about/legacy",
        description: "How we grew from 2018 to building landmarks across the UAE.",
      },
      {
        label: "Vision & Mission",
        to: "/about/vision-mission",
        description: "Clear standards for quality, safety, and timely handover.",
      },
      {
        label: "Our Values",
        to: "/about/our-values",
        description: "Straight talk, direct accountability, and clean site work.",
      },
      {
        label: "Recognition for Excellence",
        to: "/about/recognition",
        description: "Authority licenses, client trust, and our 24-month guarantee.",
      },
    ],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    to: "/portfolio",
    eyebrow: "Two Divisions • One Team",
    headline: "General Contracting & Hospitality Interiors.",
    description:
      "See our dedicated construction division and our hospitality & custom FF&E team.",
    featuredImage: "/services/aluminum_2.jpg",
    featuredCaption: "Construction & Contracting • Hospitality & FF&E",
    layout: "divisions",
    divisions: [
      {
        number: "01",
        title: "Construction & Contracting",
        to: "/construction",
        theme: "construction",
        previewImage: "/hero-bg-3.jpg",
        subtitle: "Civil, MEP, Structural & Infrastructure Work",
        links: [
          {
            label: "Civil",
            to: "/construction/civil",
            description: "Foundations, concrete frames, and full turnkey builds.",
            image: "/services/construction_3.jpg",
          },
          {
            label: "Interiors",
            to: "/construction/interiors",
            description: "Offices, clinics, showrooms, and retail fit-outs.",
            image: "/hero-fitout.jpg",
          },
          {
            label: "MEP",
            to: "/construction/mep",
            description: "HVAC, electrical, plumbing, and DEWA / DCD sign-offs.",
            image: "/services/mep_3.jpg",
          },
          {
            label: "Modular",
            to: "/construction/modular",
            description: "Prefabricated units and rapid modular builds.",
            image: "/mittura-projects/adria-4.jpg",
          },
          {
            label: "Infrastructure",
            to: "/construction/infrastructure",
            description: "Community roads, utilities, and external site works.",
            image: "/hero-infra.jpg",
          },
        ],
      },
      {
        number: "02",
        title: "Hospitality & FF&E",
        to: "/hospitality",
        theme: "hospitality",
        previewImage: "/mittura-projects/the118-4.jpg",
        subtitle: "Custom Interiors, Joinery & Hotel Fit-Outs",
        links: [
          {
            label: "Bespoke Interior",
            to: "/hospitality/bespoke-interior",
            description: "Natural stone, lighting, plaster, and custom finishes.",
            image: "/services/interiordesign_2.jpg",
          },
          {
            label: "Joinery",
            to: "/hospitality/joinery",
            description: "Custom millwork, timber paneling, and cabinetry.",
            image: "/mittura-projects/private-villa-5.jpg",
          },
          {
            label: "F&B Lounge & Fitout",
            to: "/hospitality/fb-lounge-fitout",
            description: "Restaurants, bars, lounges, and back-of-house kitchens.",
            image: "/mittura-projects/casa-lusso-3.jpg",
          },
          {
            label: "Turnkey Hospitality",
            to: "/hospitality/turnkey-hospitality",
            description: "From mock-up rooms to opening-day hotel handovers.",
            image: "/mittura-projects/the118-1.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "expertise",
    label: "Expertise",
    to: "/expertise",
    eyebrow: "How We Build • QHSE",
    headline: "Practical Engineering & Careful Site Work.",
    description:
      "The six everyday standards behind every drawing, material order, and site handover across the UAE.",
    featuredImage: "/mittura-projects/etisalat-5.jpg",
    featuredCaption: "1,000,000+ Safe Hours • Zero Shortcuts",
    layout: "grid",
    links: [
      {
        label: "Quality",
        to: "/expertise/quality",
        description: "Multi-stage site checks & 24-month guarantee.",
      },
      {
        label: "Health & Safety",
        to: "/expertise/health-safety",
        description: "Safe jobsites with full OSHAD & DCD compliance.",
      },
      {
        label: "Innovation",
        to: "/expertise/innovation",
        description: "Smart value engineering and cleaner build methods.",
      },
      {
        label: "Technology",
        to: "/expertise/technology",
        description: "3D BIM coordination, live tracking & smart MEP.",
      },
      {
        label: "Craftsmanship",
        to: "/expertise/craftsmanship",
        description: "In-house carpenters, stonework & fine interior detail.",
      },
      {
        label: "Sustainability",
        to: "/expertise/sustainability",
        description: "Energy-saving MEP & responsible building materials.",
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    to: "/projects",
    eyebrow: "UAE Portfolio",
    headline: "Completed Work & Active Sites.",
    description:
      "Browse our active jobsites in Dubai, completed handovers, and upcoming developments.",
    featuredImage: "/projects/hsbc-main.jpg",
    featuredCaption: "HSBC Dubai • The 118 • SAJ Villa",
    layout: "projects",
    links: [
      {
        label: "Ongoing",
        to: "/projects/ongoing",
        badge: "Active Sites",
        description: "Current villa and fit-out builds underway in Dubai.",
      },
      {
        label: "Completed",
        to: "/projects/completed",
        badge: "Handed Over",
        description: "Delivered office, clinic, retail, and residential projects.",
      },
      {
        label: "Upcoming",
        to: "/projects/upcoming",
        badge: "Pipeline",
        description: "Newly awarded jobs moving into mobilization.",
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    to: "/contact",
    eyebrow: "Dubai Office • Careers",
    headline: "Talk With Our Team or Join Mittura.",
    description:
      "Reach our tenders and projects desk on Sheikh Zayed Road, or look at open roles on our team.",
    featuredImage: "/generated/careers-team.jpg",
    featuredCaption: "+971 4 280 0334 (Dubai) • +971 2 644 4867 (Abu Dhabi)",
    layout: "list",
    links: [
      {
        label: "Company's Contact",
        to: "/contact",
        description: "Send a project brief, request a quote, or call our Dubai office.",
      },
      {
        label: "Careers",
        to: "/careers",
        description: "Join our 100+ engineers, supervisors, and site craftsmen.",
      },
    ],
  },
];
