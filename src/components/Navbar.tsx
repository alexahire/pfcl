import { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, Shield } from "lucide-react";
import { useCms } from "@/cms/CmsContext";

const defaultNavLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { data } = useCms();
  const settings = data.siteSettings;

  const navLinks = useMemo(() => {
    const extraPages = data.pages
      .filter((p) => p.status === "published" && p.showInNavbar)
      .sort((a, b) => a.navOrder - b.navOrder)
      .map((p) => ({
        label: p.navLabel || p.title,
        path: `/${p.slug}`,
      }));

    const seen = new Set(defaultNavLinks.map((l) => l.path));
    return [...defaultNavLinks, ...extraPages.filter((p) => !seen.has(p.path))];
  }, [data.pages]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-green-900 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <Shield size={14} className="text-yellow-400" />
              <span className="text-yellow-400 font-semibold">
                {settings.topBarBadge}
              </span>
            </span>
            <span className="hidden sm:inline text-green-200">|</span>
            <span className="hidden sm:inline text-green-200">
              {settings.topBarMiddleText}
            </span>
            <span className="hidden md:inline text-green-200">|</span>
            <span className="hidden md:inline text-green-200">
              {settings.topBarRightText}
            </span>
          </div>
          <a
            href={`tel:${settings.phone}`}
            className="flex items-center gap-1.5 bg-yellow-400 text-green-900 font-bold px-3 py-1 rounded-full text-xs hover:bg-yellow-300 transition-colors"
          >
            <Phone size={12} />
            {settings.phone}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg border-b border-green-100"
            : "bg-white shadow-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <img
                src={settings.logo || "/logo.png"}
                alt={settings.brandName}
                className="w-16 h-14 object-contain"
              />
              <div>
                <div className="font-black text-green-800 text-lg leading-tight tracking-tight">
                  {settings.brandName}
                </div>
                <div className="text-xs text-green-600 font-medium leading-tight">
                  {settings.brandTagline}
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-semibold whitespace-nowrap transition-colors ${
                    location.pathname === link.path ||
                    (link.path !== "/" && location.pathname.startsWith(link.path + "/"))
                      ? "text-green-700 border-b-2 border-green-700 pb-0.5"
                      : "text-gray-700 hover:text-green-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap hover:bg-green-800 transition-colors shadow"
              >
                Free Inspection
              </Link>
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2 bg-yellow-400 text-green-900 px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap hover:bg-yellow-300 transition-colors shadow"
              >
                <Phone size={14} />
                Call Now
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-green-800 hover:bg-green-50"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-green-100 shadow-lg">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    location.pathname === link.path
                      ? "bg-green-50 text-green-700"
                      : "text-gray-700 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-2">
                <a
                  href={`tel:${settings.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 text-green-900 px-3 py-2.5 rounded-lg text-sm font-bold"
                >
                  <Phone size={14} />
                  Call Now
                </a>
                <Link
                  to="/contact"
                  className="flex-1 flex items-center justify-center bg-green-700 text-white px-3 py-2.5 rounded-lg text-sm font-bold"
                >
                  Free Inspection
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
