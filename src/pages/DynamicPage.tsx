import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams, } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  Phone,
  Send,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCms } from "@/cms/CmsContext";
import type { CmsPageSection } from "@/cms/types";

function CmsLink({
  to,
  className,
  children,
}: {
  to: string;
  className: string;
  children: React.ReactNode;
}) {
  if (to.startsWith("http") || to.startsWith("tel:") || to.startsWith("mailto:")) {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to.startsWith("/") ? to : `/${to}`} className={className}>
      {children}
    </Link>
  );
}

function FaqBlock({
  section,
}: {
  section: Extract<CmsPageSection, { type: "faq" }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (section.items.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 mb-2">{section.heading}</h2>
          {section.subheading && <p className="text-gray-600">{section.subheading}</p>}
        </div>
        <div className="space-y-3">
          {section.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-bold text-gray-900 hover:bg-green-50/50 transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-green-700 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InspectionFormBlock({
  section,
  phone,
  whatsappNumber,
}: {
  section: Extract<CmsPageSection, { type: "form" }>;
  phone: string;
  whatsappNumber: string;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: section.defaultCity || "",
    service: "Termite Control",
    propertyType: "Home / Apartment",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hello! I need ${form.service} in ${form.city || "my area"}. Name: ${form.name}, Phone: ${form.phone}, Property: ${form.propertyType}. ${form.message}`
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const whatsappText = encodeURIComponent(
    `Hello! I need ${form.service} in ${form.city || "my area"}. Name: ${form.name}, Phone: ${form.phone}, Property: ${form.propertyType}. ${form.message}`
  );

  return (
    <section className="py-16 bg-white border-t border-gray-100" id="inspection-form">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 rounded-3xl border border-green-200 shadow-lg overflow-hidden">
          <div className="bg-green-900 text-white px-6 sm:px-8 py-6">
            {section.badge && (
              <span className="inline-block bg-yellow-400 text-green-950 text-xs font-black px-3 py-1 rounded-full mb-2">
                {section.badge}
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-black">{section.heading}</h2>
            {section.subheading && (
              <p className="text-green-200 text-sm mt-1">{section.subheading}</p>
            )}
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-xl font-black text-gray-900">
                Request Received! Our Team Will Call You Soon.
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <strong>{form.name}</strong>. For faster confirmation, you can also send these details directly on WhatsApp or call {phone}.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm"
                >
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-gray-300 text-gray-700 font-semibold px-5 py-2.5 rounded-xl text-sm"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    City / Locality *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="City & area"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Service Needed *
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  >
                    <option>Termite Control</option>
                    <option>Cockroach Control</option>
                    <option>Rodent &amp; Rat Control</option>
                    <option>Bed Bugs Control</option>
                    <option>Mosquito Control</option>
                    <option>Commercial / Warehouse Fumigation</option>
                    <option>General Pest Control</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Property Type
                  </label>
                  <select
                    value={form.propertyType}
                    onChange={(e) =>
                      setForm({ ...form, propertyType: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  >
                    <option>Home / Apartment</option>
                    <option>Office / Commercial</option>
                    <option>Factory / Warehouse</option>
                    <option>Hotel / Restaurant</option>
                    <option>Hospital / School</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Message / Details (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Approx area size or issue details"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-black py-3.5 rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Send size={16} />
                {section.submitButtonText || "Book Free Inspection Request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function DynamicPage({ fixedSlug }: { fixedSlug?: string }) {
  const params = useParams();
  const slug = fixedSlug || params.slug || "";
  const { data, isAdminAuthenticated, isLoadingCloud } = useCms();
  const settings = data.siteSettings;
  // Draft preview is for logged-in admins only — no public ?preview bypass.
  const allowPreview = isAdminAuthenticated;

  const page = data.pages.find(
    (p) => p.slug === slug && (p.status === "published" || allowPreview)
  );

  if (!page && isLoadingCloud) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-gray-600">Loading page...</p>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4">
        <Helmet>
          <title>Page Not Found | {settings.brandName}</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div className="bg-white rounded-3xl p-10 text-center max-w-lg shadow-md border border-green-100">
          <div className="text-4xl font-black text-green-700 mb-2">404</div>
          <h1 className="text-2xl font-black text-gray-900 mb-3">Page Not Found</h1>
          <p className="text-gray-600 text-sm mb-6">
            The page at <code className="bg-gray-100 px-2 py-0.5 rounded">/{slug}</code>{" "}
            does not exist or is currently saved as a draft.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm"
            >
              Go to Home
            </Link>
            <Link
              to="/services"
              className="border border-green-700 text-green-700 hover:bg-green-50 px-5 py-2.5 rounded-xl font-bold text-sm"
            >
              View Services
            </Link>
            <Link
              to="/blog"
              className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-5 py-2.5 rounded-xl font-bold text-sm"
            >
              Read Blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>{page.seoTitle || `${page.title} | ${settings.brandName}`}</title>
        <meta name="description" content={page.seoDescription} />
        {page.seoKeywords && <meta name="keywords" content={page.seoKeywords} />}
        {page.status === "draft" && (
          <meta name="robots" content="noindex, nofollow" />
        )}
      </Helmet>

      {page.status === "draft" && (
        <div className="bg-amber-400 text-amber-950 text-center py-2 px-4 text-xs font-black">
          DRAFT PREVIEW — This page is currently in Draft mode and hidden from public visitors.
        </div>
      )}

      {page.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return (
              <section
                key={section.id}
                className="relative py-20 sm:py-28 text-white overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 55%, #1a3a1a 100%)",
                }}
              >
                {section.backgroundImage && (
                  <img
                    src={section.backgroundImage}
                    alt={section.heading}
                    className="absolute inset-0 w-full h-full object-cover opacity-25"
                  />
                )}
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl">
                    {section.badge && (
                      <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
                        <Shield size={15} />
                        {section.badge}
                      </div>
                    )}
                    <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-5">
                      {section.heading}
                    </h1>
                    {section.subheading && (
                      <p className="text-green-100 text-lg mb-8 leading-relaxed">
                        {section.subheading}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-4">
                      {section.primaryCtaText && (
                        <CmsLink
                          to={section.primaryCtaLink || `tel:${settings.phone}`}
                          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black px-6 py-3.5 rounded-xl shadow-lg"
                        >
                          <Phone size={18} />
                          {section.primaryCtaText}
                        </CmsLink>
                      )}
                      {section.showWhatsAppButton !== false && (
                        <a
                          href={`https://wa.me/${settings.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-green-600/40 hover:bg-green-600/60 border border-green-400 text-white font-bold px-6 py-3.5 rounded-xl"
                        >
                          WhatsApp Booking
                        </a>
                      )}
                      {section.secondaryCtaText && (
                        <CmsLink
                          to={section.secondaryCtaLink || "/contact"}
                          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-6 py-3.5 rounded-xl"
                        >
                          {section.secondaryCtaText}
                        </CmsLink>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );

          case "richText": {
            const bgClass =
              section.background === "green"
                ? "bg-green-50"
                : section.background === "gray"
                  ? "bg-slate-50"
                  : "bg-white";
            return (
              <section key={section.id} className={`py-14 sm:py-16 ${bgClass}`}>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                  {section.heading && (
                    <h2 className="text-3xl font-black text-gray-900">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="text-gray-600 leading-relaxed text-base sm:text-lg">
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      {section.bullets.map((b, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 bg-green-50 border border-green-100 rounded-xl px-4 py-3 text-sm font-semibold text-green-900"
                        >
                          <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          }

          case "cards": {
            const isDark = section.theme === "dark";
            const colClass =
              section.columns === "2"
                ? "lg:grid-cols-2"
                : section.columns === "4"
                  ? "lg:grid-cols-4"
                  : "lg:grid-cols-3";
            return (
              <section
                key={section.id}
                className={`py-16 ${
                  isDark
                    ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
                    : "bg-slate-50 text-gray-900"
                }`}
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    {section.badge && (
                      <span
                        className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                          isDark
                            ? "bg-emerald-400/15 text-emerald-300"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {section.badge}
                      </span>
                    )}
                    {section.heading && (
                      <h2 className="text-3xl sm:text-4xl font-black mb-3">
                        {section.heading}
                      </h2>
                    )}
                    {section.subheading && (
                      <p
                        className={`max-w-2xl mx-auto ${
                          isDark ? "text-slate-300" : "text-gray-600"
                        }`}
                      >
                        {section.subheading}
                      </p>
                    )}
                  </div>
                  <div className={`grid sm:grid-cols-2 ${colClass} gap-6`}>
                    {section.cards.map((card) => (
                      <div
                        key={card.id}
                        className={`rounded-2xl overflow-hidden transition-all hover:-translate-y-1 ${
                          isDark
                            ? "bg-white/5 border border-white/10"
                            : "bg-white border border-gray-100 shadow-md"
                        }`}
                      >
                        {card.image && (
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-48 object-cover"
                            loading="lazy"
                          />
                        )}
                        <div className="p-6">
                          {card.badge && (
                            <div className="text-xs font-bold text-emerald-500 mb-1">
                              {card.badge}
                            </div>
                          )}
                          <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                          <p
                            className={`text-sm leading-relaxed mb-4 ${
                              isDark ? "text-slate-300" : "text-gray-600"
                            }`}
                          >
                            {card.description}
                          </p>
                          {card.link && (
                            <CmsLink
                              to={card.link}
                              className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                                isDark ? "text-emerald-400" : "text-green-700"
                              }`}
                            >
                              {card.linkText || "Learn More"} <ArrowRight size={14} />
                            </CmsLink>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          case "split": {
            const imageLeft = section.imagePosition === "left";
            return (
              <section key={section.id} className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className={imageLeft ? "lg:order-2" : ""}>
                      {section.badge && (
                        <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                          {section.badge}
                        </div>
                      )}
                      <h2 className="text-3xl font-black text-gray-900 mb-4">
                        {section.heading}
                      </h2>
                      <p className="text-gray-600 leading-relaxed mb-5">
                        {section.body}
                      </p>
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-2.5 mb-6">
                          {section.bullets.map((b, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-gray-700"
                            >
                              <CheckCircle
                                size={18}
                                className="text-green-600 flex-shrink-0 mt-0.5"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.ctaText && (
                        <CmsLink
                          to={section.ctaLink || "/contact"}
                          className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-bold text-sm"
                        >
                          {section.ctaText} <ArrowRight size={16} />
                        </CmsLink>
                      )}
                    </div>
                    <div className={imageLeft ? "lg:order-1" : ""}>
                      <img
                        src={section.image || "/images/whyUs.png"}
                        alt={section.heading}
                        className="w-full rounded-3xl shadow-xl object-cover max-h-[450px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          case "faq":
            return <FaqBlock key={section.id} section={section} />;

          case "form":
            return (
              <InspectionFormBlock
                key={section.id}
                section={section}
                phone={settings.phone}
                whatsappNumber={settings.whatsappNumber}
              />
            );

          case "cta":
            return (
              <section
                key={section.id}
                className="py-16 text-white text-center"
                style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
              >
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl sm:text-4xl font-black mb-3">
                    {section.heading}
                  </h2>
                  {section.subheading && (
                    <p className="text-green-100 text-lg mb-8">{section.subheading}</p>
                  )}
                  <div className="flex flex-wrap justify-center gap-4">
                    <a
                      href={`tel:${settings.phone}`}
                      className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black px-7 py-3.5 rounded-xl text-lg shadow-lg"
                    >
                      <Phone size={20} />
                      {section.primaryPhoneText || `Call ${settings.phone}`}
                    </a>
                    {section.showWhatsApp !== false && (
                      <a
                        href={`https://wa.me/${settings.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-white/50 hover:bg-white/10 text-white font-bold px-7 py-3.5 rounded-xl text-lg"
                      >
                        WhatsApp Now
                      </a>
                    )}
                    {section.secondaryButtonText && (
                      <CmsLink
                        to={section.secondaryButtonLink || "/contact"}
                        className="inline-flex items-center gap-2 bg-white text-green-900 font-bold px-7 py-3.5 rounded-xl text-lg"
                      >
                        {section.secondaryButtonText}
                      </CmsLink>
                    )}
                  </div>
                </div>
              </section>
            );
        }
      })}
    </motion.div>
  );
}
