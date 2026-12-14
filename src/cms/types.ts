export interface CmsNavLink {
  label: string;
  path: string;
}

export interface CmsSiteSettings {
  brandName: string;
  brandTagline: string;
  logo: string;
  topBarBadge: string;
  topBarMiddleText: string;
  topBarRightText: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  footerDescription: string;
  areasServed: string[];
  gmbProfileUrl: string;
  googleMapEmbedUrl: string;
  googlePlaceId: string;
  googlePlacesApiKey: string;
  trustpilotDomain: string;
  trustpilotUrl: string;
  trustpilotBusinessUnitId: string;
}

export interface CmsStat {
  value: string;
  label: string;
}

export interface CmsTrustBadge {
  iconName: "shield" | "award" | "check" | "home" | "clock";
  text: string;
}

export interface CmsAboutHighlight {
  iconName: "landmark" | "flask" | "user" | "rupee";
  title: string;
  description: string;
}

export interface CmsHeroSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  buttonText: string;
  path: string;
}

export interface CmsWhyFeature {
  iconName: "shield" | "leaf" | "clock" | "badge";
  title: string;
  description: string;
}

export interface CmsServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt?: string;
  link: string;
  linkText?: string;
}

export interface CmsTestimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
}

export interface CmsHomePage {
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroPrimaryCtaText: string;
  heroWhatsAppText: string;
  heroSecondaryCtaText: string;
  heroStats: CmsStat[];
  trustBadges: CmsTrustBadge[];
  aboutBadge: string;
  aboutTitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutHighlights: CmsAboutHighlight[];
  heroSlides: CmsHeroSlide[];
  whyBadge: string;
  whyTitle: string;
  whySubtitle: string;
  whyImage: string;
  whyImageTitle: string;
  whyImageSubtitle: string;
  whyYearsBadge: string;
  whyFeatures: CmsWhyFeature[];
  whyStats: CmsStat[];
  servicesBadge: string;
  servicesTitle: string;
  servicesSubtitle: string;
  servicesViewAllText: string;
  servicesViewAllLink: string;
  featuredServices: CmsServiceCard[];
  areasTitle: string;
  areasSubtitle: string;
  areasList: string[];
  testimonialsBadge: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  testimonials: CmsTestimonial[];
  pricingTitle: string;
  pricingDescription: string;
  ctaTitle: string;
  ctaSubtitle: string;
  enableCockroachEffect?: boolean;
}

export type CmsPageStatus = "published" | "draft";

export type CmsPageSection =
  | {
      id: string;
      type: "hero";
      badge?: string;
      heading: string;
      subheading?: string;
      backgroundImage?: string;
      primaryCtaText?: string;
      primaryCtaLink?: string;
      secondaryCtaText?: string;
      secondaryCtaLink?: string;
      showWhatsAppButton?: boolean;
    }
  | {
      id: string;
      type: "richText";
      heading?: string;
      background?: "white" | "green" | "gray";
      paragraphs: string[];
      bullets?: string[];
    }
  | {
      id: string;
      type: "cards";
      badge?: string;
      heading?: string;
      subheading?: string;
      columns?: "2" | "3" | "4";
      theme?: "light" | "dark";
      cards: Array<{
        id: string;
        badge?: string;
        title: string;
        description: string;
        image?: string;
        link?: string;
        linkText?: string;
      }>;
    }
  | {
      id: string;
      type: "split";
      badge?: string;
      heading: string;
      body: string;
      bullets?: string[];
      image: string;
      imagePosition?: "left" | "right";
      ctaText?: string;
      ctaLink?: string;
    }
  | {
      id: string;
      type: "faq";
      heading: string;
      subheading?: string;
      items: Array<{
        id: string;
        question: string;
        answer: string;
      }>;
    }
  | {
      id: string;
      type: "form";
      badge?: string;
      heading: string;
      subheading?: string;
      defaultCity?: string;
      submitButtonText?: string;
    }
  | {
      id: string;
      type: "cta";
      heading: string;
      subheading?: string;
      primaryPhoneText?: string;
      showWhatsApp?: boolean;
      secondaryButtonText?: string;
      secondaryButtonLink?: string;
    };

export interface CmsPage {
  id: string;
  title: string;
  slug: string;
  status: CmsPageStatus;
  pageType: "location" | "custom";
  cityName?: string;
  stateName?: string;
  showInNavbar: boolean;
  showInFooter: boolean;
  navLabel?: string;
  navOrder: number;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string;
  sections: CmsPageSection[];
}

export interface CmsBlogSection {
  id: string;
  heading?: string;
  body: string;
  bullets?: string[];
  tipBox?: string;
}

export interface CmsBlogPost {
  id: string;
  title: string;
  slug: string;
  status: CmsPageStatus;
  publishedAt: string;
  featuredImage: string;
  featuredImageAlt?: string;
  excerpt: string;
  category: string;
  authorName: string;
  authorRole: string;
  readTime: number;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  contentBlocks: CmsBlogSection[];
}

export interface CmsStoreData {
  homePage: CmsHomePage;
  siteSettings: CmsSiteSettings;
  pages: CmsPage[];
  posts: CmsBlogPost[];
  adminCredentials: {
    loginId: string;
    password: string;
  };
}
