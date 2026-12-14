import React from "react";
import { Link } from "react-router-dom";

export interface Service {
  id?: number | string;
  title: string;
  description: string;
  image: string;
  alt?: string;
  link: string;
  linkText?: string;
  icon?: string;
}

export interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
  services?: Service[];
  viewAllText?: string;
  viewAllLink?: string;
  badgeText?: string;
}

function normalizeImagePath(src: string) {
  if (!src) return "/images/pests/termite.png";
  if (src.startsWith("http") || src.startsWith("/") || src.startsWith("data:")) {
    return src;
  }
  return `/${src}`;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({
  title = "Our Specialized Services",
  subtitle = "We provide comprehensive solutions tailored to your needs:",
  services = [],
  viewAllText = "View All Services",
  viewAllLink = "/services",
  badgeText = "What We Offer",
}) => {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 rounded-full border border-emerald-400/20">
            {badgeText}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {title}
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="w-12 h-1 rounded-full bg-emerald-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="w-12 h-1 rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id ?? `${service.title}-${index}`}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10"
            >
              <div className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="relative h-52 overflow-hidden">
                <img
                  src={normalizeImagePath(service.image)}
                  alt={service.alt || service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300 leading-snug">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-3">
                  {service.description}
                </p>

                <Link
                  to={service.link || "/services"}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors duration-300 group/link"
                >
                  <span>{service.linkText || "Read More"}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to={viewAllLink}
            className="group/btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>{viewAllText}</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

export const ServicesSection1: React.FC<ServicesSectionProps> = ({
  title = "Our Specialized Services",
  subtitle = "We provide comprehensive solutions tailored to your needs:",
  services = [],
  badgeText = "What We Offer",
}) => {
  const gridCols =
    services.length >= 4
      ? "lg:grid-cols-4"
      : services.length === 3
        ? "lg:grid-cols-3"
        : services.length === 2
          ? "lg:grid-cols-2"
          : "lg:grid-cols-1";

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 rounded-full border border-emerald-400/20">
            {badgeText}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {title}
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-slate-400 leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="w-12 h-1 rounded-full bg-emerald-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="w-12 h-1 rounded-full bg-emerald-500" />
          </div>
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-6 lg:gap-8`}>
          {services.map((service, index) => (
            <div
              key={service.id ?? `${service.title}-${index}`}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10"
            >
              <div className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="relative h-56 overflow-hidden">
                <img
                  src={normalizeImagePath(service.image)}
                  alt={service.alt || service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300 leading-snug">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-4">
                  {service.description}
                </p>

                <Link
                  to={service.link.startsWith("/") ? service.link : `/${service.link}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors duration-300 group/link"
                >
                  Book Now
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
