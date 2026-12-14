import heroSlides from "@/data/heroSlides";
import { pestServices } from "@/data/serviceSection";
import type { CmsBlogPost, CmsHomePage, CmsPage, CmsSiteSettings, CmsStoreData } from "./types";

export const BUILT_IN_MEDIA = [
  { label: "Hero Technician", url: "/images/hero-bg.jpg" },
  { label: "Why Choose Us Technician", url: "/images/whyUs.png" },
  { label: "Slider 0 - Termite Experts", url: "/images/slider/slider0.png" },
  { label: "Slider 1 - Pest Control MP", url: "/images/slider/slider1.png" },
  { label: "Slider 2 - Fumigation", url: "/images/slider/slider2.png" },
  { label: "Slider 4 - Bird & Mosquito Net", url: "/images/slider/slider4.png" },
  { label: "Slider 5 - Industrial Control", url: "/images/slider/slider5.png" },
  { label: "Termite Control", url: "/images/pests/termite.png" },
  { label: "Cockroach Control", url: "/images/pests/cockroach.png" },
  { label: "Rodent Control", url: "/images/pests/rodent.png" },
  { label: "Bed Bug Control", url: "/images/pests/bedbug.png" },
  { label: "Mosquito Control", url: "/images/pests/mosquito.png" },
  { label: "Ant Control", url: "/images/pests/ant.png" },
  { label: "Woodborer Control", url: "/images/pests/woodborer.png" },
  { label: "General Pest Control", url: "/images/pests/general-pest.png" },
  { label: "Fumigation Service", url: "/images/pests/fumigation.png" },
  { label: "Commercial Pest Control", url: "/images/pests/commercial-pest-control.png" },
  { label: "Industrial Pest Control", url: "/images/pests/industrial-pest-control.png" },
  { label: "Residential Pest Control", url: "/images/pests/residential-pest-control.png" },
];

export const DEFAULT_SITE_SETTINGS: CmsSiteSettings = {
  brandName: "PCFL Pest Control",
  brandTagline: "Dewas • Indore • Bhopal • Ujjain",
  logo: "/logo.png",
  topBarBadge: "Government Authorized",
  topBarMiddleText: "GeM Portal Registered Vendor",
  topBarRightText: "Same Day Service Available",
  phone: "7415200070",
  whatsappNumber: "917415200070",
  email: "pcfl.pestcontrol@gmail.com",
  address: "57, Shreenath Residency, Gautam Nagar, Dewas, Madhya Pradesh, India",
  footerDescription:
    "Government Authorized Pest Control Company providing safe, effective and affordable pest management solutions across Madhya Pradesh and Odisha.",
  areasServed: [
    "Dewas",
    "Indore",
    "Bhopal",
    "Ujjain",
    "Bhubaneswar",
    "Cuttack",
    "Rourkela",
    "Sehore",
    "Harda",
    "Shajapur",
    "Hoshangabad",
    "Nearby Cities",
  ],
  gmbProfileUrl: "https://maps.app.goo.gl/539QiZ4Hwnh4htSb9",
  googleMapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37897.476130643474!2d76.03141540686241!3d22.949500142012358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631960988b3d6f%3A0x48a3d011210ee383!2spest%20control%20and%20fumigation%20lab!5e0!3m2!1sen!2sus!4v1778407411166!5m2!1sen!2sus",
  googlePlaceId: "",
  googlePlacesApiKey: "",
  trustpilotDomain: "pcfl.in",
  trustpilotUrl: "https://www.trustpilot.com/review/pcfl.in",
  trustpilotBusinessUnitId: "",
};

export const DEFAULT_HOME_PAGE: CmsHomePage = {
  seoTitle:
    "Best Pest Control Service in Dewas, Indore, Bhopal & Ujjain | Government Approved Company",
  seoDescription:
    "Government approved pest control service in Dewas, Indore, Bhopal, Ujjain & Odisha. Termite treatment, rodent control, fumigation & commercial pest services. Call 7415200070 for free inspection.",
  seoKeywords:
    "pest control dewas, pest control indore, pest control bhopal, pest control ujjain, pest control bhubaneswar, termite treatment, fumigation service, government approved pest control",
  heroBadge: "Government Authorized Pest Control Company | GeM Registered",
  heroTitle: "Best Pest Control Service in Dewas, Indore, Bhopal & Ujjain",
  heroSubtitle:
    "Safe, Effective & Lab-Tested Pest Control & Fumigation Services for Homes, Offices & Industries across Madhya Pradesh & Odisha. Same Day Service Available!",
  heroImage: "/images/hero-bg.jpg",
  heroPrimaryCtaText: "Call Now – 7415200070",
  heroWhatsAppText: "WhatsApp Booking",
  heroSecondaryCtaText: "Get Free Inspection",
  heroStats: [
    { value: "10+", label: "Years Experience" },
    { value: "5000+", label: "Happy Customers" },
    { value: "15+", label: "Cities Covered" },
    { value: "100%", label: "Safe Chemicals" },
  ],
  trustBadges: [
    { iconName: "shield", text: "Government Authorized" },
    { iconName: "award", text: "GeM Portal Registered" },
    { iconName: "check", text: "Lab Tested Chemicals" },
    { iconName: "home", text: "Safe for Kids & Pets" },
    { iconName: "clock", text: "Same Day Service" },
  ],
  aboutBadge: "Government Authorized Company",
  aboutTitle: "Trusted Pest Control Experts in Madhya Pradesh",
  aboutParagraph1:
    "We are a professional and government authorized pest control company in Dewas, providing reliable pest management solutions in Indore, Bhopal, Ujjain, Bhubaneswar, Cuttack and nearby areas. Our expert technicians handle termite treatment, cockroach control, rodent control, mosquito control and fumigation services for residential, commercial and industrial properties.",
  aboutParagraph2:
    "With years of experience in the pest control industry, we use safe, lab-tested chemicals that are effective and safe for children and pets. Our mission is to deliver affordable pest control services with guaranteed customer satisfaction.",
  aboutHighlights: [
    {
      iconName: "landmark",
      title: "Government Authorized",
      description: "Officially registered & authorized pest control company",
    },
    {
      iconName: "flask",
      title: "Lab Tested Chemicals",
      description: "Safe, WHO approved chemicals for all treatments",
    },
    {
      iconName: "user",
      title: "Expert Technicians",
      description: "Trained & certified pest control professionals",
    },
    {
      iconName: "rupee",
      title: "Best Price Guarantee",
      description: "Affordable pest control starting ₹2/sq.ft",
    },
  ],
  heroSlides: heroSlides.map((s, idx) => ({
    id: `slide-${idx + 1}`,
    title: s.title,
    description: s.description,
    image: typeof s.image === "string" ? (s.image.startsWith("/") ? s.image : `/${s.image}`) : "/images/slider/slider0.png",
    alt: s.alt,
    buttonText: s.buttonText,
    path: s.path,
  })),
  whyBadge: "Why Choose Us",
  whyTitle: "Why We Are The Best Choice",
  whySubtitle:
    "With years of expertise and thousands of satisfied customers, we deliver pest control solutions that are safe, effective, and long-lasting.",
  whyImage: "/images/whyUs.png",
  whyImageTitle: "Trusted by 1000+ Families",
  whyImageSubtitle:
    "Professional pest control with guaranteed results and eco-friendly methods.",
  whyYearsBadge: "10+",
  whyFeatures: [
    {
      iconName: "shield",
      title: "Licensed & Certified",
      description:
        "Our team consists of government-licensed and fully certified pest control professionals you can trust.",
    },
    {
      iconName: "leaf",
      title: "Eco-Friendly Solutions",
      description:
        "We use environmentally safe and WHO-approved chemicals that are harmless to your family and pets.",
    },
    {
      iconName: "clock",
      title: "24/7 Emergency Service",
      description:
        "Pest emergencies don't wait — and neither do we. Get rapid response any time, day or night.",
    },
    {
      iconName: "badge",
      title: "Satisfaction Guaranteed",
      description:
        "We stand behind our work with a 100% satisfaction guarantee and free follow-up inspections.",
    },
  ],
  whyStats: [
    { value: "10+", label: "Years Experience" },
    { value: "5000+", label: "Happy Customers" },
    { value: "30+", label: "Expert Technicians" },
    { value: "100%", label: "Satisfaction Rate" },
  ],
  servicesBadge: "Pest Control",
  servicesTitle: "Our Specialized Pest Management Services",
  servicesSubtitle: "We provide comprehensive coverage for all types of infestations:",
  servicesViewAllText: "View All Pest Services",
  servicesViewAllLink: "/services",
  featuredServices: pestServices.map((s, idx) => ({
    id: `svc-${idx + 1}`,
    title: s.title,
    description: s.description,
    image: typeof s.image === "string" ? (s.image.startsWith("/") ? s.image : `/${s.image}`) : "/images/pests/termite.png",
    alt: s.alt,
    link: s.link,
    linkText: "Read More",
  })),
  areasTitle: "Areas We Serve in Madhya Pradesh & Odisha",
  areasSubtitle: "Professional pest control services available across major cities",
  areasList: ["Dewas", "Indore", "Bhopal", "Ujjain", "Bhubaneswar", "Cuttack", "Rourkela", "Sehore"],
  testimonialsBadge: "Customer Reviews & Ratings",
  testimonialsTitle: "Verified Google & Customer Reviews",
  testimonialsSubtitle:
    "Check our live Google Business Profile and Trustpilot reviews for PCFL Pest Control.",
  testimonials: [
    {
      id: "rev-1",
      name: "Rajesh Kumar",
      city: "Dewas",
      rating: 5,
      text: "Best pest control service in Dewas. Termite problem completely solved within 2 visits. Very professional team and affordable pricing.",
    },
    {
      id: "rev-2",
      name: "Priya Sharma",
      city: "Indore",
      rating: 5,
      text: "Excellent cockroach control service. Chemicals are safe — no smell, no side effects. My kids were totally safe. Highly recommended!",
    },
    {
      id: "rev-3",
      name: "Suresh Patel",
      city: "Bhopal",
      rating: 5,
      text: "Government approved company gives confidence. They fumigated our entire warehouse in one day. Great service at reasonable cost.",
    },
    {
      id: "rev-4",
      name: "Subham Mohanty",
      city: "Bhubaneswar",
      rating: 5,
      text: "Booked PCFL for post-construction termite treatment in Patia, Bhubaneswar. Punctual technicians, clean work, and transparent rates.",
    },
  ],
  pricingTitle: "Affordable Pest Control Pricing",
  pricingDescription:
    "Pricing varies by service and area. Request a quotation for exact cost after inspection.",
  ctaTitle: "Book Your Free Pest Inspection Today!",
  ctaSubtitle:
    "Call 7415200070 or WhatsApp Now for Instant Booking. Same Day Service Available in MP & Odisha.",
  enableCockroachEffect: true,
};

export function createCityLocationPage(config: {
  id: string;
  city: string;
  state: string;
  title?: string;
  slug: string;
  status: "published" | "draft";
  navOrder: number;
  heroImage: string;
  splitImage: string;
  localities: string[];
  headlineTag: string;
  intro1: string;
  intro2: string;
  splitTitle: string;
  splitBody: string;
  splitBullets: string[];
}): CmsPage {
  const pageTitle = config.title || `Pest Control in ${config.city}`;
  return {
    id: config.id,
    title: pageTitle,
    slug: config.slug,
    status: config.status,
    pageType: "location",
    cityName: config.city,
    stateName: config.state,
    showInNavbar: false,
    showInFooter: true,
    navLabel: `Pest Control ${config.city}`,
    navOrder: config.navOrder,
    updatedAt: "2026-12-12T18:00:00Z",
    seoTitle: `Best Pest Control Service in ${config.city}, ${config.state} | PCFL Govt Approved`,
    seoDescription: `Government authorized pest control in ${config.city}, ${config.state}. Termite treatment, cockroach gel control, rodent & mosquito fogging in ${config.localities.slice(0, 4).join(", ")}. Call 7415200070.`,
    seoKeywords: `pest control ${config.city.toLowerCase()}, termite control ${config.city.toLowerCase()}, cockroach control ${config.city.toLowerCase()}, pest control ${config.state.toLowerCase()}`,
    sections: [
      {
        id: `${config.id}-hero`,
        type: "hero",
        badge: `Government Authorized • ${config.city}, ${config.state}`,
        heading: `Best Pest Control Service in ${config.city}, ${config.state}`,
        subheading: `${config.headlineTag} Safe, odorless, WHO-approved termite, cockroach, rodent & fumigation solutions across ${config.city}. Same-day inspection available!`,
        backgroundImage: config.heroImage,
        primaryCtaText: "Call Now – 7415200070",
        primaryCtaLink: "tel:7415200070",
        secondaryCtaText: "Book Free Inspection",
        secondaryCtaLink: "#inspection-form",
        showWhatsAppButton: true,
      },
      {
        id: `${config.id}-overview`,
        type: "richText",
        heading: `Trusted Pest Management Across ${config.city}`,
        background: "white",
        paragraphs: [config.intro1, config.intro2],
        bullets: config.localities.map((loc) => `Same-day doorstep service in ${loc}`),
      },
      {
        id: `${config.id}-services`,
        type: "cards",
        badge: `${config.city} Services`,
        heading: `Our Specialized Treatments in ${config.city}`,
        subheading: "Lab-tested, odorless treatments safe for children, elders & pets",
        columns: "4",
        theme: "dark",
        cards: [
          {
            id: `${config.id}-c1`,
            badge: "Termites",
            title: `Anti-Termite Treatment in ${config.city}`,
            description:
              "Pre-construction & post-construction drill-fill-seal barrier protection for wooden furniture, doors, and building foundations.",
            image: "/images/pests/termite.png",
            link: "#inspection-form",
            linkText: "Book Inspection",
          },
          {
            id: `${config.id}-c2`,
            badge: "Kitchen Safe",
            title: "Cockroach Gel & Spray Control",
            description:
              "Odorless German gel baiting that eliminates hidden kitchen cockroaches without emptying utensils.",
            image: "/images/pests/cockroach.png",
            link: "#inspection-form",
            linkText: "Book Service",
          },
          {
            id: `${config.id}-c3`,
            badge: "Hygiene",
            title: "Rodent & Rat Control",
            description:
              "Bait stations, entry-point sealing, and humane trapping for homes, shops, and godowns.",
            image: "/images/pests/rodent.png",
            link: "#inspection-form",
            linkText: "Get Quote",
          },
          {
            id: `${config.id}-c4`,
            badge: "Commercial",
            title: "Mosquito & Warehouse Fumigation",
            description:
              "Thermal fogging, larvicidal spraying, and certified commercial fumigation for offices, hotels & warehouses.",
            image: "/images/pests/fumigation.png",
            link: "#inspection-form",
            linkText: "Request Audit",
          },
        ],
      },
      {
        id: `${config.id}-split`,
        type: "split",
        badge: `Why ${config.city} Trusts PCFL`,
        heading: config.splitTitle,
        body: config.splitBody,
        bullets: config.splitBullets,
        image: config.splitImage,
        imagePosition: "right",
        ctaText: "Schedule Free Inspection",
        ctaLink: "#inspection-form",
      },
      {
        id: `${config.id}-faq`,
        type: "faq",
        heading: `Pest Control FAQs – ${config.city}`,
        subheading: `Common questions from homeowners and businesses in ${config.city}, ${config.state}`,
        items: [
          {
            id: `${config.id}-f1`,
            question: `How much does pest control cost in ${config.city}?`,
            answer: `Pricing in ${config.city} depends on property size (1BHK/2BHK/3BHK/Commercial) and pest type. General cockroach/ant control starts at affordable packages, while termite treatment is quoted after a free inspection.`,
          },
          {
            id: `${config.id}-f2`,
            question: "Are the chemicals safe for kids, senior citizens, and pets?",
            answer:
              "Yes. PCFL uses government-approved, WHO-compliant, low-odor formulations applied strictly in targeted zones by certified technicians.",
          },
          {
            id: `${config.id}-f3`,
            question: `Do you offer same-day service in ${config.city}?`,
            answer: `Yes, call 7415200070 before 2 PM for same-day inspection and treatment across ${config.localities.slice(0, 3).join(", ")} and nearby areas.`,
          },
        ],
      },
      {
        id: `${config.id}-form`,
        type: "form",
        badge: "Free Inspection",
        heading: `Book Free Pest Inspection in ${config.city}`,
        subheading: "Fill the form below — our local technician will call you within 30 minutes.",
        defaultCity: config.city,
        submitButtonText: `Submit Free Inspection Request (${config.city})`,
      },
      {
        id: `${config.id}-cta`,
        type: "cta",
        heading: `Need Pest Control in ${config.city} Today?`,
        subheading: `Call 7415200070 or message on WhatsApp for a free property inspection in ${config.city}, ${config.state}.`,
        primaryPhoneText: "Call 7415200070",
        showWhatsApp: true,
        secondaryButtonText: "Request Free Quote",
        secondaryButtonLink: "/contact",
      },
    ],
  };
}

export const INITIAL_PAGES: CmsPage[] = [
  // ── Existing 4 Published Madhya Pradesh Pages (Editable in CMS) ──
  createCityLocationPage({
    id: "page-dewas",
    city: "Dewas",
    state: "Madhya Pradesh",
    title: "Pest Control in Dewas",
    slug: "pest-control-dewas",
    status: "published",
    navOrder: 1,
    heroImage: "/images/hero-bg.jpg",
    splitImage: "/images/whyUs.png",
    localities: ["Gautam Nagar", "AB Road", "Civil Lines", "Vikas Nagar", "Bhopal Chauraha", "Industrial Area Dewas"],
    headlineTag: "Headquartered in Dewas with GeM-registered & govt-approved technicians.",
    intro1:
      "PCFL Pest Control is headquartered in Dewas, providing same-day residential, commercial, institutional, and industrial pest management across Dewas city and nearby zones.",
    intro2:
      "As a GeM Portal Registered Vendor and government-authorized contractor in Madhya Pradesh, we deliver lab-tested termite, cockroach, rodent, bed bug, and warehouse fumigation treatments safe for kids and pets.",
    splitTitle: "Same-Day Doorstep Pest Control in Dewas",
    splitBody:
      "Whether you need urgent kitchen cockroach gel treatment in Vikas Nagar, anti-termite protection in Gautam Nagar, or factory fumigation in Dewas Industrial Area, our local team arrives promptly.",
    splitBullets: [
      "Headquartered in Gautam Nagar, Dewas for rapid response",
      "GeM Portal Registered & Government Authorized Vendor",
      "Residential, Commercial, Factory & Institutional coverage",
      "Transparent quotation after free site inspection",
    ],
  }),
  createCityLocationPage({
    id: "page-indore",
    city: "Indore",
    state: "Madhya Pradesh",
    title: "Termite & Pest Control in Indore",
    slug: "termite-control-indore",
    status: "published",
    navOrder: 2,
    heroImage: "/images/slider/slider0.png",
    splitImage: "/images/pests/commercial-pest-control.png",
    localities: ["Vijay Nagar", "Palasia", "Nipania", "Rajendra Nagar", "Super Corridor", "Sanwer Road"],
    headlineTag: "Serving Greater Indore homes, high-rises, IT parks & food businesses.",
    intro1:
      "As the commercial capital of Madhya Pradesh, Indore demands reliable, modern pest mitigation across premium residential townships in Vijay Nagar, Nipania, and Palasia as well as corporate tech parks and retail corridors.",
    intro2:
      "From pre/post-construction anti-termite piping in new real estate to audit-ready pest compliance for food units on Sanwer Road and Super Corridor, PCFL delivers certified protection.",
    splitTitle: "Protecting Indore's Homes, High-Rises & Commercial Hubs",
    splitBody:
      "Our Indore pest specialists deliver odorless kitchen gel treatments, advanced drill-fill-seal termite barriers, and society thermal fogging with full documentation.",
    splitBullets: [
      "Odorless German gel treatments ideal for apartments & restaurants",
      "Pre & post-construction anti-termite chemical barriers",
      "Thermal fogging & vector control for large housing societies",
      "Audit-ready compliance documentation for commercial offices",
    ],
  }),
  createCityLocationPage({
    id: "page-bhopal",
    city: "Bhopal",
    state: "Madhya Pradesh",
    title: "Pest Control in Bhopal",
    slug: "pest-control-bhopal",
    status: "published",
    navOrder: 3,
    heroImage: "/images/slider/slider1.png",
    splitImage: "/images/pests/residential-pest-control.png",
    localities: ["Arera Colony", "MP Nagar", "Kolar Road", "Shahpura", "Koh-e-Fiza", "Mandideep"],
    headlineTag: "Specialized moisture, termite & mosquito defenses for the City of Lakes.",
    intro1:
      "Bhopal's lakeside humidity around Upper Lake and Shahpura creates ideal breeding grounds for subterranean termites and mosquitoes. Our targeted lakeside protocols address moisture-driven infestations safely.",
    intro2:
      "From heritage properties in Old Bhopal and Peer Gate to modern apartments in Arera Colony, Kolar, and industrial units in Mandideep, our technicians tailor treatments to every structure.",
    splitTitle: "Elite Pest Management Across Bhopal, Kolar & Mandideep",
    splitBody:
      "Non-corrosive treatments for heritage homes, child-safe gel control for families, and certified industrial pest management for Mandideep factories and MP Nagar offices.",
    splitBullets: [
      "Lakeside moisture-focused termite & mosquito protocols",
      "Gentle, non-corrosive treatments safe for heritage homes",
      "Dedicated Mandideep industrial & warehouse fumigation",
      "Same-day inspection desk across Bhopal",
    ],
  }),
  createCityLocationPage({
    id: "page-ujjain",
    city: "Ujjain",
    state: "Madhya Pradesh",
    title: "Pest Control in Ujjain",
    slug: "pest-control-ujjain",
    status: "published",
    navOrder: 4,
    heroImage: "/images/slider/slider4.png",
    splitImage: "/images/pests/industrial-pest-control.png",
    localities: ["Freeganj", "Nanakheda", "Rishi Nagar", "Mahakal Area", "Agar Road", "Maksi Road Industrial"],
    headlineTag: "Serving Ujjain homes, dharamshalas, hotels, sweet shops & industries.",
    intro1:
      "Ujjain's blend of heritage havelis, busy dharamshalas and hotels near Mahakal Lok, food outlets in Freeganj, and modern colonies in Nanakheda requires safe, discreet pest management.",
    intro2:
      "PCFL Pest Control provides FSSAI-compliant commercial pest control for restaurants and hospitality properties alongside odorless home treatments for termites, cockroaches, ants, and rodents.",
    splitTitle: "Trusted Residential & Hospitality Pest Control in Ujjain",
    splitBody:
      "From heritage timber protection against termites to odorless kitchen treatments for sweet shops and hotels, our certified technicians ensure complete peace of mind.",
    splitBullets: [
      "FSSAI-compliant pest management for hotels, dharamshalas & eateries",
      "Heritage-safe anti-termite & woodborer protection",
      "Odorless cockroach & ant baiting for kitchens and prasad shops",
      "Industrial warehouse & factory protection on Maksi & Agar Road",
    ],
  }),

  // ── 3 Published Odisha Location Pages ──
  createCityLocationPage({
    id: "page-bhubaneswar",
    city: "Bhubaneswar",
    state: "Odisha",
    slug: "pest-control-bhubaneswar",
    status: "published",
    navOrder: 5,
    heroImage: "/images/slider/slider0.png",
    splitImage: "/images/pests/residential-pest-control.png",
    localities: ["Patia", "Saheed Nagar", "Khandagiri", "Jayadev Vihar", "Rasulgarh", "Nayapalli"],
    headlineTag: "Smart City homes, apartments & IT offices.",
    intro1:
      "Bhubaneswar's humid coastal climate makes apartments, independent villas, and commercial buildings especially vulnerable to subterranean termites, kitchen cockroaches, and seasonal mosquitoes.",
    intro2:
      "PCFL Pest Control delivers government-authorized pest management across Patia, Saheed Nagar, Khandagiri, Jayadev Vihar, and Rasulgarh with long-lasting chemical barriers and zero-mess gel treatments.",
    splitTitle: "Complete Home & Commercial Protection in Bhubaneswar",
    splitBody:
      "Whether you own a flat in Patia or manage a clinic, restaurant, or IT office in Saheed Nagar, our certified Bhubaneswar technicians deliver documented, warranty-backed service.",
    splitBullets: [
      "GeM Portal Registered & Government Authorized Vendor",
      "Specialized humid-climate anti-termite drill-fill-seal treatment",
      "Odorless cockroach gel treatment safe for kitchens",
      "Annual Maintenance Contracts (AMC) for societies & offices",
    ],
  }),
  createCityLocationPage({
    id: "page-cuttack",
    city: "Cuttack",
    state: "Odisha",
    slug: "pest-control-cuttack",
    status: "published",
    navOrder: 6,
    heroImage: "/images/slider/slider1.png",
    splitImage: "/images/pests/commercial-pest-control.png",
    localities: ["Badambadi", "CDA Sectors", "College Square", "Link Road", "Chauliaganj", "Malgodown"],
    headlineTag: "Residential colonies, markets & Malgodown warehouses.",
    intro1:
      "From heritage homes in College Square and modern residences in CDA Sectors to busy commercial godowns in Malgodown, Cuttack requires strong protection against rodents, termites, and stored-grain pests.",
    intro2:
      "Our Cuttack pest control team uses precision rodent baiting, warehouse fumigation, and residential anti-termite treatment tailored to Silver City properties.",
    splitTitle: "Residential & Warehouse Pest Solutions for Cuttack",
    splitBody:
      "PCFL provides both household hygiene packages and certified commercial fumigation for traders, hospitals, schools, and logistics hubs in Cuttack.",
    splitBullets: [
      "Dedicated warehouse & godown fumigation in Malgodown & Jagatpur",
      "Termite protection for older & newly constructed houses",
      "Safe mosquito & fly control for schools and nursing homes",
      "Transparent pricing with free site survey",
    ],
  }),
  createCityLocationPage({
    id: "page-rourkela",
    city: "Rourkela",
    state: "Odisha",
    slug: "pest-control-rourkela",
    status: "published",
    navOrder: 7,
    heroImage: "/images/slider/slider5.png",
    splitImage: "/images/pests/industrial-pest-control.png",
    localities: ["Civil Township", "Chhend Colony", "Koel Nagar", "Sector Areas", "Panposh", "Udit Nagar"],
    headlineTag: "Steel City homes, townships & industrial plants.",
    intro1:
      "Rourkela combines dense residential townships with heavy industrial zones, creating demand for both family-safe home pest control and strict industrial pest compliance.",
    intro2:
      "PCFL Pest Control serves Civil Township, Chhend Colony, Koel Nagar, Udit Nagar, and industrial estates with certified technicians and modern equipment.",
    splitTitle: "Trusted Industrial & Township Pest Control in Rourkela",
    splitBody:
      "From quarterly cockroach and bed bug treatments in residential quarters to large-scale rodent and fumigation programs in factories, PCFL delivers reliable results.",
    splitBullets: [
      "Industrial & factory pest audits with compliance documentation",
      "Bed bug & woodborer treatment for residential quarters",
      "Mosquito fogging for gated colonies and campuses",
      "Quick technician dispatch across Rourkela",
    ],
  }),

  // ── 3 Draft Odisha Location Pages ──
  createCityLocationPage({
    id: "page-puri",
    city: "Puri",
    state: "Odisha",
    slug: "pest-control-puri",
    status: "draft",
    navOrder: 8,
    heroImage: "/images/slider/slider2.png",
    splitImage: "/images/pests/bedbug.png",
    localities: ["Grand Road", "Chakra Tirtha Road", "Marine Drive", "Baliapanda", "Station Road"],
    headlineTag: "Hotels, resorts, guesthouses & coastal homes.",
    intro1:
      "Puri's coastal humidity and thriving hospitality sector make regular bed bug, cockroach, and termite protection essential for hotels, resorts, dharamshalas, and homes.",
    intro2:
      "PCFL offers discreet, odorless hospitality pest management designed so hotel rooms and kitchens remain guest-ready without disruption.",
    splitTitle: "Hospitality-Grade Pest Control for Puri Hotels & Homes",
    splitBody:
      "Protect guest ratings and coastal properties with scheduled bed bug eradication, kitchen gel baiting, and salt-air resistant termite treatments.",
    splitBullets: [
      "Rapid-turnaround bed bug & cockroach control for hotels",
      "Discreet service schedules for resorts & restaurants",
      "Termite protection for coastal wooden interiors",
      "Free property inspection & custom AMC plans",
    ],
  }),
  createCityLocationPage({
    id: "page-sambalpur",
    city: "Sambalpur",
    state: "Odisha",
    slug: "pest-control-sambalpur",
    status: "draft",
    navOrder: 9,
    heroImage: "/images/slider/slider4.png",
    splitImage: "/images/pests/commercialPest.png",
    localities: ["Ainthapali", "Dhanupali", "Burla", "Khetrajpur", "Modipara"],
    headlineTag: "Western Odisha homes, rice mills & educational campuses.",
    intro1:
      "In Sambalpur and Burla, residential colonies, educational institutions, and agro-trading godowns face seasonal termite swarming, rodents, and stored-product insects.",
    intro2:
      "PCFL Pest Control provides safe household treatments and certified godown fumigation across Ainthapali, Khetrajpur, and Burla.",
    splitTitle: "Complete Pest Management in Sambalpur & Burla",
    splitBody:
      "Whether protecting family homes from termites or securing commercial storage from rodents, our certified team uses proven, WHO-approved techniques.",
    splitBullets: [
      "Campus & hostel pest management for Burla & Sambalpur",
      "Rodent & grain-pest fumigation for warehouses",
      "Pre-monsoon anti-termite soil & wood barrier",
      "Affordable single-visit & annual plans",
    ],
  }),
  createCityLocationPage({
    id: "page-berhampur",
    city: "Berhampur",
    state: "Odisha",
    slug: "pest-control-berhampur",
    status: "draft",
    navOrder: 10,
    heroImage: "/images/pests/general-pest.png",
    splitImage: "/images/pests/mosquito.png",
    localities: ["Gandhi Nagar", "Bramhapur Town", "Gosaninuagaon", "Ambapua", "Court Peta"],
    headlineTag: "Homes, clinics, retail markets & commercial spaces.",
    intro1:
      "Berhampur (Brahmapur) homes and commercial markets require year-round defense against mosquitoes, cockroaches, ants, and structural termites.",
    intro2:
      "PCFL Pest Control brings lab-tested, kid-safe pest control solutions with same-day response and transparent pricing across South Odisha.",
    splitTitle: "Safe, Certified Pest Protection in Berhampur",
    splitBody:
      "Our trained technicians inspect every entry point, apply targeted low-odor treatments, and provide preventive guidance to keep pests away long-term.",
    splitBullets: [
      "Dengue & malaria mosquito fogging & larvicidal treatment",
      "Kitchen-safe cockroach and ant gel solutions",
      "Guaranteed termite treatment with follow-up checks",
      "Licensed, insured & government-authorized team",
    ],
  }),

  // ── 8 New MP Location Pages (Created in Draft — No Duplicates of Dewas/Indore/Bhopal/Ujjain) ──
  createCityLocationPage({
    id: "page-pithampur",
    city: "Pithampur",
    state: "Madhya Pradesh",
    slug: "pest-control-pithampur",
    status: "draft",
    navOrder: 11,
    heroImage: "/images/slider/slider5.png",
    splitImage: "/images/pests/industrial-pest-control.png",
    localities: ["Sector 1, 2 & 3 Industrial Area", "SEZ Pithampur", "Sagore", "Mhow-Neemuch Road", "Housing Board Colony"],
    headlineTag: "Industrial SEZ plants, pharma/auto factories, godowns & worker townships.",
    intro1:
      "As central India's largest industrial hub, Pithampur requires strict audit-compliant pest control across manufacturing plants, logistics warehouses, pharma units, and residential townships.",
    intro2:
      "PCFL Pest Control offers heavy-duty rodent perimeter defense, certified fumigation, and residential cockroach/termite treatments tailored for Pithampur Sector 1, 2, 3 and SEZ zones.",
    splitTitle: "Industrial & Township Pest Management in Pithampur",
    splitBody:
      "Our GeM-registered industrial team provides scheduled AMC visits, documented audit logs, and fast-response treatments without halting factory operations.",
    splitBullets: [
      "SEZ & Industrial Sector 1–3 compliant pest audit logs",
      "Rodent bait stations & warehouse fumigation certificates",
      "Residential quarter bed bug & cockroach gel treatments",
      "Rapid technician dispatch from nearby Indore/Dewas",
    ],
  }),
  createCityLocationPage({
    id: "page-sehore",
    city: "Sehore",
    state: "Madhya Pradesh",
    slug: "pest-control-sehore",
    status: "draft",
    navOrder: 12,
    heroImage: "/images/slider/slider0.png",
    splitImage: "/images/pests/residential-pest-control.png",
    localities: ["Englishpura", "Ganj", "Station Road", "Ashta Road", "Bhopal Naka"],
    headlineTag: "Homes, agro-mandi storage, clinics & commercial shops in Sehore.",
    intro1:
      "Sehore's residential colonies, educational institutions, and grain trading facilities face persistent termite, rodent, and cockroach challenges throughout the year.",
    intro2:
      "PCFL Pest Control delivers safe, WHO-approved home pest treatments and commercial godown fumigation across Englishpura, Station Road, and Bhopal Naka.",
    splitTitle: "Safe Home & Mandi Godown Pest Control in Sehore",
    splitBody:
      "Protect wooden furniture from silent termite damage and safeguard food storage with certified treatments backed by trained technicians.",
    splitBullets: [
      "Anti-termite soil & woodwork barrier for Sehore homes",
      "Grain warehouse & mandi rodent control programs",
      "Odorless cockroach & ant gel control safe for kids",
      "Free inspection & same-day booking support",
    ],
  }),
  createCityLocationPage({
    id: "page-hoshangabad",
    city: "Hoshangabad",
    state: "Madhya Pradesh",
    slug: "pest-control-hoshangabad",
    status: "draft",
    navOrder: 13,
    heroImage: "/images/slider/slider1.png",
    splitImage: "/images/pests/mosquito.png",
    localities: ["Kothi Bazar", "Malakhedi", "Itarsi Road", "Narmada Vihar", "Babai Road"],
    headlineTag: "Riverfront homes, offices & commercial hubs in Hoshangabad (Narmadapuram).",
    intro1:
      "Proximity to the Narmada river creates higher seasonal humidity across Hoshangabad (Narmadapuram), driving termite activity, mosquitoes, and household crawling insects.",
    intro2:
      "PCFL Pest Control provides moisture-resilient anti-termite treatments, thermal mosquito fogging, and odorless kitchen gel control across Kothi Bazar, Malakhedi, and Itarsi Road.",
    splitTitle: "Moisture-Resilient Pest Protection in Hoshangabad",
    splitBody:
      "Our government-authorized technicians customize chemical barriers to withstand riverside dampness while staying safe for children and pets.",
    splitBullets: [
      "Dengue & malaria mosquito fogging for colonies",
      "Deep-drill anti-termite treatment for damp-prone homes",
      "Safe cockroach, lizard & silverfish control",
      "Prompt service across Hoshangabad & Itarsi corridor",
    ],
  }),
  createCityLocationPage({
    id: "page-vidisha",
    city: "Vidisha",
    state: "Madhya Pradesh",
    slug: "pest-control-vidisha",
    status: "draft",
    navOrder: 14,
    heroImage: "/images/slider/slider2.png",
    splitImage: "/images/pests/termite.png",
    localities: ["Civil Lines", "Durga Nagar", "Baripura", "Sanchi Road", "Sherpura"],
    headlineTag: "Residential colonies, shops, schools & agro godowns in Vidisha.",
    intro1:
      "Homeowners and grain merchants in Vidisha rely on effective pest defense to protect wooden interiors, kitchens, and stored agricultural stock from termites and rodents.",
    intro2:
      "PCFL Pest Control covers Civil Lines, Durga Nagar, Sanchi Road, and Sherpura with certified, low-odor treatments and affordable service packages.",
    splitTitle: "Reliable Termite & Rodent Control in Vidisha",
    splitBody:
      "From single-visit kitchen sanitization to full-home anti-termite protection and warehouse fumigation, PCFL guarantees professional execution.",
    splitBullets: [
      "Post & pre-construction termite protection",
      "Safe rodent & stored-grain pest management",
      "Child-safe, odorless household treatments",
      "Certified technicians & transparent pricing",
    ],
  }),
  createCityLocationPage({
    id: "page-raisen",
    city: "Raisen",
    state: "Madhya Pradesh",
    slug: "pest-control-raisen",
    status: "draft",
    navOrder: 15,
    heroImage: "/images/slider/slider4.png",
    splitImage: "/images/pests/general-pest.png",
    localities: ["Ganj Bazar", "Sagar Road", "Bhopal Road", "Patel Nagar", "Obedullaganj"],
    headlineTag: "Homes, schools, offices & nearby industrial estates in Raisen district.",
    intro1:
      "Across Raisen town and nearby Obedullaganj-Mandideep belt, homes and commercial buildings encounter termites, mosquitoes, ants, and rodents.",
    intro2:
      "PCFL Pest Control provides timely inspection and WHO-approved treatments across Patel Nagar, Sagar Road, and Ganj Bazar with guaranteed follow-up care.",
    splitTitle: "Government Authorized Pest Control in Raisen",
    splitBody:
      "Our trained team brings hospital-safe and family-safe pest eradication tools directly to your doorstep in Raisen.",
    splitBullets: [
      "Complete termite, cockroach & rodent treatments",
      "Safe for schools, clinics, and family homes",
      "Lab-tested WHO-approved chemical formulations",
      "Quick inspection booking by call or WhatsApp",
    ],
  }),
  createCityLocationPage({
    id: "page-shajapur",
    city: "Shajapur",
    state: "Madhya Pradesh",
    slug: "pest-control-shajapur",
    status: "draft",
    navOrder: 16,
    heroImage: "/images/pests/residential-pest-control.png",
    splitImage: "/images/pests/cockroach.png",
    localities: ["AB Road", "Mahupura", "Nai Sadak", "Lalghati", "Maksi"],
    headlineTag: "Homes, commercial markets & agro facilities across Shajapur & Maksi.",
    intro1:
      "Situated near our Dewas hub along AB Road, Shajapur receives rapid pest control dispatch for homes, clinics, retail stores, and warehouse units.",
    intro2:
      "PCFL Pest Control eliminates termites, cockroaches, bed bugs, and rats across Mahupura, Nai Sadak, Lalghati, and Maksi using odorless, long-lasting methods.",
    splitTitle: "Fast Doorstep Pest Control in Shajapur & Maksi",
    splitBody:
      "Because Dewas is right next door, Shajapur residents and businesses get fast scheduling, honest pricing, and GeM-verified service quality.",
    splitBullets: [
      "Fast dispatch from nearby Dewas headquarters",
      "Anti-termite & woodborer protection for homes",
      "Kitchen cockroach gel & rodent baiting",
      "Free inspection & transparent estimate",
    ],
  }),
  createCityLocationPage({
    id: "page-ratlam",
    city: "Ratlam",
    state: "Madhya Pradesh",
    slug: "pest-control-ratlam",
    status: "draft",
    navOrder: 17,
    heroImage: "/images/pests/commercial-pest-control.png",
    splitImage: "/images/pests/rodent.png",
    localities: ["Station Road", "Alkapuri", "Shastri Nagar", "Do Batti", "Industrial Area Ratlam"],
    headlineTag: "Homes, food/namkeen units, jewellery markets & industries in Ratlam.",
    intro1:
      "Ratlam's renowned namkeen & food manufacturing units, busy retail markets around Do Batti, and residential neighborhoods in Alkapuri and Shastri Nagar demand hygienic, residue-free pest management.",
    intro2:
      "PCFL Pest Control offers food-safe gel baiting, rodent exclusion, and anti-termite treatments tailored for Ratlam's homes and businesses.",
    splitTitle: "Hygienic Commercial & Home Pest Control in Ratlam",
    splitBody:
      "Protect brand reputation and family health with odorless kitchen treatments, certified warehouse fumigation, and long-term termite barriers.",
    splitBullets: [
      "Food-grade pest control for namkeen & food businesses",
      "Anti-termite drilling & soil treatment for residences",
      "Rodent & fly control with compliance reporting",
      "Trained, verified PCFL technicians",
    ],
  }),
  createCityLocationPage({
    id: "page-rajgarh",
    city: "Rajgarh",
    state: "Madhya Pradesh",
    slug: "pest-control-rajgarh",
    status: "draft",
    navOrder: 18,
    heroImage: "/images/pests/general-pest.png",
    splitImage: "/images/pests/fumigation.png",
    localities: ["Biaora", "Narsinghgarh", "Rajgarh Town", "Khilchipur", "Sarangpur"],
    headlineTag: "Homes, offices, warehouses & institutions across Rajgarh & Biaora.",
    intro1:
      "Rajgarh district — including Biaora, Sarangpur, and Narsinghgarh — sees growing demand for reliable termite protection, mosquito fogging, and warehouse rodent control.",
    intro2:
      "PCFL Pest Control extends government-authorized, WHO-approved pest management services across Rajgarh homes, schools, hospitals, and commercial godowns.",
    splitTitle: "Complete Pest Management Across Rajgarh & Biaora",
    splitBody:
      "Whether protecting residential properties from termites or securing commercial stores from rodents and insects, PCFL delivers dependable, affordable care.",
    splitBullets: [
      "Serving Rajgarh, Biaora, Sarangpur & Narsinghgarh",
      "Safe anti-termite & general household pest control",
      "Commercial & institutional AMC packages",
      "Free consultation & inspection support",
    ],
  }),
];

export const INITIAL_BLOG_POSTS: CmsBlogPost[] = [
  {
    id: "post-termite-signs",
    title: "5 Early Signs of Termite Infestation in Your Home (And How to Stop It)",
    slug: "early-signs-of-termite-infestation",
    status: "published",
    publishedAt: "2026-04-15T10:00:00Z",
    featuredImage: "/images/pests/termite.png",
    featuredImageAlt: "Subterranean termite damage inspection",
    excerpt:
      "Termites silently damage wooden doors, wardrobes, and building foundations before you notice. Learn the 5 warning signs and proven anti-termite treatments.",
    category: "Termite Control",
    authorName: "PCFL Expert Team",
    authorRole: "Certified Termite Specialists",
    readTime: 4,
    featured: true,
    seoTitle: "5 Early Signs of Termite Infestation & Anti-Termite Treatment | PCFL",
    seoDescription:
      "Spot mud tubes, hollow wood, and termite wings early. Learn how government-approved drill-fill-seal termite treatment protects your home.",
    contentBlocks: [
      {
        id: "b1-1",
        heading: "Why Termites Are Called Silent Destroyers",
        body: "Subterranean termites work from inside wooden door frames, modular kitchens, and wall foundations — causing lakhs of rupees in structural damage before visible cracks appear. Across Madhya Pradesh and Odisha, humid monsoon weather accelerates colony growth.",
      },
      {
        id: "b1-2",
        heading: "5 Warning Signs You Should Never Ignore",
        body: "Inspect wooden joinery, skirting boards, and damp corners every few months for these early indicators:",
        bullets: [
          "Mud Tubes on Walls: Pencil-thin soil tunnels running along concrete walls or door frames.",
          "Hollow-Sounding Wood: Knocking on wardrobes or doors produces a papery, hollow sound.",
          "Discarded Translucent Wings: Found near window sills or light fixtures after evening rain.",
          "Blistering or Bubbling Paint: Moisture trapped behind paint layers due to termite tunnels.",
          "Tight Doors & Windows: Swollen timber frames that suddenly stick when opening or closing.",
        ],
      },
      {
        id: "b1-3",
        heading: "How PCFL Eliminates Termites Permanently",
        body: "Surface sprays only kill a handful of visible insects and force the colony deeper into your walls. Our government-approved drill-fill-seal chemical barrier injects WHO-approved termiticide into wall-floor junctions and treats exposed woodwork.",
        tipBox:
          "Pro Tip: If you spot mud tubes, avoid breaking them or spraying household deodorant/kerosene — this scatters the colony. Book a free professional inspection first.",
      },
    ],
  },
  {
    id: "post-cockroach-gel",
    title: "Why Gel Treatment Works Better Than Ordinary Sprays for Kitchen Cockroaches",
    slug: "gel-treatment-vs-spray-cockroach-control",
    status: "published",
    publishedAt: "2026-04-02T10:00:00Z",
    featuredImage: "/images/pests/cockroach.png",
    featuredImageAlt: "Odorless cockroach gel control",
    excerpt:
      "Ordinary sprays scatter cockroaches temporarily and leave harsh fumes. Discover why odorless gel baiting eliminates the entire nest safely around kids and pets.",
    category: "Home Hygiene",
    authorName: "PCFL Expert Team",
    authorRole: "Residential Hygiene Division",
    readTime: 3,
    featured: false,
    contentBlocks: [
      {
        id: "b2-1",
        heading: "The Problem With Aerosol Kitchen Sprays",
        body: "Store-bought cockroach sprays release strong chemical fumes around utensils and food prep surfaces while only killing exposed roaches. The hidden eggs and nests behind refrigerator motors, cabinet hinges, and sink traps remain untouched.",
      },
      {
        id: "b2-2",
        heading: "How Professional Gel Baiting Eliminates the Nest",
        body: "PCFL technicians apply tiny, odorless gel droplets inside concealed cracks and electrical corners. Cockroaches consume the bait and carry it back to their harborages, triggering a domino effect that wipes out the hidden colony within days.",
        bullets: [
          "Zero smell and zero kitchen-emptying required",
          "Completely safe around children, elders, and pets",
          "Targets German & American cockroaches at the source",
          "Long-lasting residual protection for up to several months",
        ],
      },
    ],
  },
  {
    id: "post-warehouse-fumigation",
    title: "Commercial & Warehouse Fumigation Checklist for Businesses",
    slug: "commercial-warehouse-fumigation-checklist",
    status: "published",
    publishedAt: "2026-03-20T10:00:00Z",
    featuredImage: "/images/pests/fumigation.png",
    featuredImageAlt: "Certified warehouse fumigation service",
    excerpt:
      "Factories, grain godowns, hospitals, and offices require compliant pest audits and certified fumigation. Here is what inspectors and GeM-registered vendors check.",
    category: "Commercial & Industrial",
    authorName: "PCFL Industrial Team",
    authorRole: "Fumigation & Audit Specialists",
    readTime: 5,
    featured: false,
    contentBlocks: [
      {
        id: "b3-1",
        heading: "Why Scheduled Commercial Audits Matter",
        body: "For warehouses, food processing plants, hospitals, and pharma units in Dewas, Indore, Bhopal, Cuttack, and Rourkela, a single pest sighting can cause stock contamination and failed regulatory audits.",
      },
      {
        id: "b3-2",
        heading: "Essential Commercial Pest Control Checklist",
        body: "Every compliant facility should maintain documented quarterly or monthly coverage across these checkpoints:",
        bullets: [
          "Exterior perimeter rodent bait stations mapped and numbered",
          "Air curtains, drain mesh, and loading-bay door sweeps sealed",
          "Scheduled thermal fogging and fly-catcher UV traps in prep zones",
          "Certified batch fumigation records and safety MSDS documentation",
        ],
        tipBox:
          "PCFL is a Government Authorized & GeM Portal Registered Vendor providing audit-ready inspection logs and AMC plans.",
      },
    ],
  },
  {
    id: "post-monsoon-mosquito",
    title: "Monsoon Mosquito Prevention Guide for Societies & Homes (Draft)",
    slug: "monsoon-mosquito-prevention-guide",
    status: "draft",
    publishedAt: "2026-04-20T10:00:00Z",
    featuredImage: "/images/pests/mosquito.png",
    featuredImageAlt: "Mosquito larvicidal and fogging control",
    excerpt:
      "Prevent dengue and malaria during monsoon with larvicidal drain treatment, standing-water checks, and society-wide thermal fogging.",
    category: "Seasonal Care",
    authorName: "PCFL Expert Team",
    authorRole: "Public Health Pest Control",
    readTime: 4,
    featured: false,
    contentBlocks: [
      {
        id: "b4-1",
        heading: "Stopping Mosquitoes Before They Breed",
        body: "Fogging alone only reduces adult mosquitoes temporarily. Effective monsoon protection combines larvicidal treatment in stagnant drains, terrace water-tray checks, and scheduled evening misting.",
        bullets: [
          "Empty cooler trays, planter plates, and AC drip buckets weekly",
          "Install mosquito netlon screens on balcony doors and windows",
          "Schedule society-wide larvicidal & fogging treatment every 15 days in peak monsoon",
        ],
      },
    ],
  },
];

export const INITIAL_CMS_DATA: CmsStoreData = {
  homePage: DEFAULT_HOME_PAGE,
  siteSettings: DEFAULT_SITE_SETTINGS,
  pages: INITIAL_PAGES,
  posts: INITIAL_BLOG_POSTS,
  adminCredentials: {
    loginId: "admin@pcfl.in",
    password: "PCFL@Admin2026",
  },
};
