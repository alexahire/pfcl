import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Phone,
  Shield,
  CheckCircle,
  MapPin,
  ArrowRight,
  Home as HomeIcon,
  Clock,
  Award,
  Landmark,
  FlaskConical,
  UserCheck,
  BadgeIndianRupee,
} from "lucide-react";
import { motion } from "framer-motion";
import HeroSlider from "../components/HeroSlider";
import WhyChooseUs from "../components/WhyChooseUs";
import ServicesSection from "@/components/ServicesSection";
import GoogleReviewsAndTrustpilot from "@/components/GoogleReviewsAndTrustpilot";
import CockroachSwarmEffect from "@/components/CockroachSwarmEffect";
import { useCms } from "@/cms/CmsContext";
import { DEFAULT_HOME_PAGE } from "@/cms/seedData";

function renderTrustIcon(iconName?: string) {
  switch (iconName) {
    case "award":
      return <Award size={20} />;
    case "check":
      return <CheckCircle size={20} />;
    case "home":
      return <HomeIcon size={20} />;
    case "clock":
      return <Clock size={20} />;
    default:
      return <Shield size={20} />;
  }
}

function renderAboutHighlightIcon(iconName?: string) {
  switch (iconName) {
    case "flask":
      return <FlaskConical size={32} strokeWidth={1.5} />;
    case "user":
      return <UserCheck size={32} strokeWidth={1.5} />;
    case "rupee":
      return <BadgeIndianRupee size={32} color="#16a34a" />;
    default:
      return <Landmark size={32} strokeWidth={1.5} />;
  }
}

export default function Home() {
  const { data: cms } = useCms();
  const data = cms.homePage;
  const settings = cms.siteSettings;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet>
        <title>{data.seoTitle}</title>
        <meta name="description" content={data.seoDescription} />
        <meta name="keywords" content={data.seoKeywords} />
      </Helmet>

      <CockroachSwarmEffect enabled={data.enableCockroachEffect !== false} />

      {/* ===== HERO SECTION ===== */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 40%, #1a3a1a 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block opacity-50">
          <img
            src={data.heroImage || "/images/hero-bg.jpg"}
            alt="Professional pest control technician"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-green-900/60 to-transparent" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Shield size={16} />
              {data.heroBadge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              {data.heroTitle === DEFAULT_HOME_PAGE.heroTitle ? (
                <>
                  Best Pest Control Service in{" "}
                  <span className="text-yellow-400">Dewas, Indore, Bhopal</span> &amp;{" "}
                  <span className="text-yellow-400">Ujjain</span>
                </>
              ) : (
                data.heroTitle
              )}
            </h1>

            <p className="text-green-100 text-lg sm:text-xl mb-8 leading-relaxed">
              {data.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-6 py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-yellow-400/30 transition-all hover:scale-105"
              >
                <Phone size={20} />
                {data.heroPrimaryCtaText}
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=Hello%20%F0%9F%91%8B%20I%20need%20pest%20control%20service.%20Please%20contact%20me%20for%20free%20inspection.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-4 rounded-xl font-bold text-lg text-white border-2 border-green-400 hover:bg-green-400/20 transition-all hover:scale-105"
                style={{ backgroundColor: "#25D36630" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {data.heroWhatsAppText}
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-4 rounded-xl font-bold text-lg border border-white/30 transition-all hover:scale-105"
              >
                {data.heroSecondaryCtaText}
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {data.heroStats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 backdrop-blur border border-white/20 rounded-xl px-4 py-3 text-center min-w-[90px]"
                >
                  <div className="text-2xl font-black text-yellow-400">{s.value}</div>
                  <div className="text-xs text-green-200">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="bg-white border-b border-green-100 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {data.trustBadges.map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-2 text-green-800 font-semibold text-sm"
              >
                <span className="text-green-600">{renderTrustIcon(badge.iconName)}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT SHORT ===== */}
      <section className="py-16 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                <Shield size={14} />
                {data.aboutBadge}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-5 leading-tight">
                {data.aboutTitle === DEFAULT_HOME_PAGE.aboutTitle ? (
                  <>
                    Trusted Pest Control Experts in{" "}
                    <span className="text-green-700">Madhya Pradesh</span>
                  </>
                ) : (
                  data.aboutTitle
                )}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">{data.aboutParagraph1}</p>
              <p className="text-gray-600 leading-relaxed mb-6">{data.aboutParagraph2}</p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg font-bold transition-colors shadow"
                >
                  <Phone size={16} />
                  Call for Free Inspection
                </a>
                <Link
                  to="/about"
                  className="flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 px-5 py-3 rounded-lg font-bold transition-colors"
                >
                  Know More <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {data.aboutHighlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-5 shadow-md border border-green-100 hover:shadow-lg transition-shadow"
                >
                  <div className="text-3xl mb-2">
                    {renderAboutHighlightIcon(item.iconName)}
                  </div>
                  <div className="font-bold text-gray-900 text-sm mb-1">{item.title}</div>
                  <div className="text-gray-500 text-xs leading-relaxed">
                    {item.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HERO SLIDER ===== */}
      <HeroSlider
        slides={data.heroSlides}
        autoPlayInterval={5000}
        height="h-[75vh] min-h-[520px]"
        overlayOpacity="bg-black/50"
        accentColor="green"
      />

      {/* ===== WHY CHOOSE US ===== */}
      <WhyChooseUs
        badge={data.whyBadge}
        title={data.whyTitle}
        subtitle={data.whySubtitle}
        image={data.whyImage}
        imageTitle={data.whyImageTitle}
        imageSubtitle={data.whyImageSubtitle}
        yearsBadge={data.whyYearsBadge}
        features={data.whyFeatures}
        stats={data.whyStats}
      />

      {/* ===== SERVICES SECTION ===== */}
      <ServicesSection
        badgeText={data.servicesBadge}
        title={data.servicesTitle}
        subtitle={data.servicesSubtitle}
        services={data.featuredServices}
        viewAllText={data.servicesViewAllText}
        viewAllLink={data.servicesViewAllLink}
      />

      {/* ===== AREAS WE SERVE ===== */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-3">{data.areasTitle}</h2>
            <p className="text-gray-600">{data.areasSubtitle}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {data.areasList.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 bg-white border-2 border-green-100 hover:border-green-400 text-gray-800 font-semibold px-5 py-3 rounded-full shadow-sm hover:shadow-md transition-all"
              >
                <MapPin size={14} className="text-green-600" />
                {area}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-6 text-sm">
            And all nearby cities in Madhya Pradesh &amp; Odisha. Call{" "}
            <a
              href={`tel:${settings.phone}`}
              className="text-green-700 font-bold hover:underline"
            >
              {settings.phone}
            </a>{" "}
            to check service availability in your area.
          </p>
        </div>
      </section>

      {/* ===== GOOGLE REVIEWS & TRUSTPILOT ===== */}
      <GoogleReviewsAndTrustpilot />

      {/* ===== PRICING TEASER ===== */}
      <section className="py-10 bg-green-50 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-1">
                {data.pricingTitle}
              </h3>
              <p className="text-gray-600 text-sm">{data.pricingDescription}</p>
            </div>
            <div className="flex gap-3">
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg font-bold transition-colors shadow"
              >
                <Phone size={16} />
                Get Quote
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 px-5 py-3 rounded-lg font-bold transition-colors"
              >
                Free Inspection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA BANNER ===== */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
      >
        <div className="absolute inset-0 opacity-5">
          <div className="text-[20rem] font-black text-white text-center leading-none select-none">
            🛡️
          </div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-5xl mb-4">📞</div>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">{data.ctaTitle}</h2>
          <p className="text-green-200 text-lg mb-8">{data.ctaSubtitle}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-8 py-4 rounded-xl font-black text-xl shadow-lg transition-all hover:scale-105"
            >
              <Phone size={22} />
              {settings.phone}
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg text-white border-2 border-white/50 hover:bg-white/10 transition-all hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
