import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Shield, Award, CheckCircle2, HeartHandshake } from "lucide-react";
import { useCms } from "@/cms/CmsContext";

const serviceLinks = [
  { label: "General Pest Control", path: "/services" },
  { label: "Termite Control", path: "/termite-control-indore" },
  { label: "Rodent Control", path: "/services" },
  { label: "Mosquito Control", path: "/services" },
  { label: "Commercial Pest Control", path: "/services" },
  { label: "Fumigation Services", path: "/services" },
];

const coreQuickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog & Guides", path: "/blog" },
  { label: "Free Inspection", path: "/contact" },
];

export default function Footer() {
  const { data } = useCms();
  const settings = data.siteSettings;
  const currentYear = new Date().getFullYear();

  const quickLinks = useMemo(() => {
    const customPages = data.pages
      .filter(
        (p) =>
          p.status === "published" &&
          p.showInFooter &&
          p.pageType !== "location"
      )
      .sort((a, b) => a.navOrder - b.navOrder)
      .map((p) => ({
        label: p.navLabel || p.title,
        path: `/${p.slug}`,
      }));

    const seen = new Set(coreQuickLinks.map((l) => l.path));
    return [...coreQuickLinks, ...customPages.filter((l) => !seen.has(l.path))];
  }, [data.pages]);

  const locationLinks = useMemo(() => {
    return data.pages
      .filter(
        (p) =>
          p.status === "published" &&
          p.showInFooter &&
          p.pageType === "location"
      )
      .sort((a, b) => a.navOrder - b.navOrder)
      .map((p) => ({
        label: p.navLabel || p.title,
        path: `/${p.slug}`,
      }))
      .slice(0, 8);
  }, [data.pages]);

  const extraAreasText = useMemo(() => {
    const linkedNames = new Set(
      locationLinks.map((l) => l.label.toLowerCase())
    );
    const remaining = settings.areasServed.filter(
      (area) =>
        !Array.from(linkedNames).some((lbl) => lbl.includes(area.toLowerCase()))
    );
    return remaining.slice(0, 5).join(", ");
  }, [locationLinks, settings.areasServed]);

  return (
    <footer className="bg-green-950 text-white">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Company Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-800 border border-green-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield size={20} className="text-yellow-400" />
              </div>
              <div>
                <div className="font-black text-lg text-white leading-tight">
                  {settings.brandName}
                </div>
                <div className="text-xs text-green-400 font-medium">
                  Service Pvt. Ltd.
                </div>
              </div>
            </div>
            <p className="text-green-200/90 text-sm leading-relaxed mb-5">
              {settings.footerDescription}
            </p>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-start gap-2.5 text-sm text-green-200">
                <MapPin size={15} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2.5 text-sm text-yellow-400 hover:text-yellow-300 font-bold"
              >
                <Phone size={15} className="flex-shrink-0" />
                {settings.phone}
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2.5 text-sm text-green-200 hover:text-white"
              >
                <Mail size={15} className="text-yellow-400 flex-shrink-0" />
                {settings.email}
              </a>
            </div>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 bg-green-600 hover:bg-green-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors shadow"
            >
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Now
            </a>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-white text-base mb-4 pb-2 border-b border-green-800">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.label}>
                  <Link
                    to={s.path}
                    className="text-green-200/90 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-yellow-500">›</span> {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links Only */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-white text-base mb-4 pb-2 border-b border-green-800">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.path + l.label}>
                  <Link
                    to={l.path}
                    className="text-green-200/90 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-yellow-500">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Service Locations (Compact 2-Col Grid, Scalable) */}
          <div className="lg:col-span-4">
            <h3 className="font-bold text-white text-base mb-4 pb-2 border-b border-green-800">
              Areas We Serve
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-4">
              {locationLinks.map((loc) => (
                <Link
                  key={loc.path}
                  to={loc.path}
                  className="text-green-200/90 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1.5 truncate"
                  title={loc.label}
                >
                  <MapPin size={13} className="text-yellow-400 flex-shrink-0" />
                  <span className="truncate">{loc.label}</span>
                </Link>
              ))}
            </div>
            {extraAreasText && (
              <p className="text-xs text-green-300/80 leading-relaxed bg-green-900/50 border border-green-800/80 rounded-xl px-3.5 py-2.5">
                <span className="text-yellow-400 font-semibold">Also Serving: </span>
                {extraAreasText} &amp; nearby cities across MP &amp; Odisha.
              </p>
            )}
          </div>
        </div>

        {/* Aligned Full-Width Certifications Bar */}
        <div className="mt-10 pt-8 border-t border-green-900/80">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center gap-3 bg-green-900/60 border border-green-800 rounded-xl px-4 py-3">
              <Shield size={18} className="text-yellow-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Government Authorized</div>
                <div className="text-[11px] text-green-300">Licensed Pest Control</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-green-900/60 border border-green-800 rounded-xl px-4 py-3">
              <Award size={18} className="text-yellow-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">GeM Portal Registered</div>
                <div className="text-[11px] text-green-300">Verified Govt Vendor</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-green-900/60 border border-green-800 rounded-xl px-4 py-3">
              <CheckCircle2 size={18} className="text-yellow-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Lab Tested Chemicals</div>
                <div className="text-[11px] text-green-300">WHO-Approved Formulations</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-green-900/60 border border-green-800 rounded-xl px-4 py-3">
              <HeartHandshake size={18} className="text-yellow-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Safe for Kids &amp; Pets</div>
                <div className="text-[11px] text-green-300">Low-Odor Family Safe</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Auto-Updating Year */}
      <div className="border-t border-green-900 py-5 bg-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-green-300 text-center sm:text-left">
            © {currentYear} {settings.brandName} Service Pvt. Ltd. | All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-green-400 text-xs">
            <Link to="/contact" className="hover:text-yellow-400 transition-colors">
              Book Free Inspection
            </Link>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="text-green-300 font-medium">Madhya Pradesh &amp; Odisha</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
