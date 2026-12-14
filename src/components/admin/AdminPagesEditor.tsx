import { useState } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  ArrowLeft,
  Save,
  Image as ImageIcon,
  ChevronUp,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { useCms } from "@/cms/CmsContext";
import { createCityLocationPage } from "@/cms/seedData";
import type { CmsPage, CmsPageSection } from "@/cms/types";
import MediaPickerModal from "./MediaPickerModal";

function slugify(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createFullTemplatePage(isLocation: boolean, existingCount: number): CmsPage {
  const stamp = Date.now().toString().slice(-4);
  if (isLocation) {
    return createCityLocationPage({
      id: `page-${Date.now()}`,
      city: `New City ${stamp}`,
      state: "Madhya Pradesh",
      slug: `pest-control-city-${stamp}`,
      status: "draft",
      navOrder: existingCount + 1,
      heroImage: "/images/slider/slider0.png",
      splitImage: "/images/pests/residential-pest-control.png",
      localities: ["Main Market", "Civil Lines", "Station Road", "Industrial Area"],
      headlineTag: "Safe, govt-approved pest control for homes, shops & offices.",
      intro1:
        "Protect your home, office, and warehouse with certified termite, cockroach, rodent, and mosquito control treatments using WHO-approved formulations.",
      intro2:
        "Our trained technicians inspect every entry point and apply low-odor, kid-safe treatments with guaranteed follow-up support.",
      splitTitle: "Why Homes & Businesses Trust PCFL",
      splitBody:
        "As a Government Authorized and GeM Portal Registered vendor, PCFL delivers reliable, warranty-backed pest management at transparent pricing.",
      splitBullets: [
        "Government Authorized & GeM Registered",
        "Odorless, safe for children & pets",
        "Same-day inspection available",
        "Transparent pricing with free site survey",
      ],
    });
  }

  const base = createCityLocationPage({
    id: `page-${Date.now()}`,
    city: "Custom Service",
    state: "Madhya Pradesh",
    title: `Custom Service Page ${stamp}`,
    slug: `service-page-${stamp}`,
    status: "draft",
    navOrder: existingCount + 1,
    heroImage: "/images/slider/slider1.png",
    splitImage: "/images/whyUs.png",
    localities: ["Homes & Apartments", "Offices & Clinics", "Hotels & Restaurants", "Factories & Warehouses"],
    headlineTag: "Complete certified pest management tailored to your property.",
    intro1:
      "Describe your custom service, offer, or specialized pest treatment here. Every section below can be edited, reordered, or removed.",
    intro2:
      "All treatments are carried out by trained technicians using lab-tested, WHO-approved chemicals safe for children and pets.",
    splitTitle: "Safe, Effective & Certified Process",
    splitBody:
      "Our step-by-step inspection and targeted application stops infestations at the source and prevents re-infestation.",
    splitBullets: [
      "Detailed property inspection before treatment",
      "Targeted odorless application",
      "Safe for families, kids & pets",
      "Dedicated customer support & follow-up",
    ],
  });
  return {
    ...base,
    pageType: "custom",
    cityName: "",
    stateName: "",
    navLabel: `Custom Page ${stamp}`,
  };
}

export default function AdminPagesEditor({ onSaved }: { onSaved: (msg: string) => void }) {
  const { data, upsertPage, deletePage, togglePageStatus } = useCms();
  const [filter, setFilter] = useState<"all" | "published" | "draft" | "mp" | "odisha">("all");
  const [editing, setEditing] = useState<CmsPage | null>(null);
  const [picker, setPicker] = useState<{
    sectionIndex: number;
    cardIndex?: number;
    current: string;
  } | null>(null);

  const filteredPages = data.pages.filter((p) => {
    if (filter === "published") return p.status === "published";
    if (filter === "draft") return p.status === "draft";
    if (filter === "mp") return p.stateName?.toLowerCase() === "madhya pradesh";
    if (filter === "odisha") return p.stateName?.toLowerCase() === "odisha";
    return true;
  });

  const handleSavePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const cleanSlug = slugify(editing.slug || editing.title);
    const duplicate = data.pages.find(
      (p) => p.slug === cleanSlug && p.id !== editing.id
    );
    if (duplicate) {
      onSaved(`Slug "/${cleanSlug}" already exists on "${duplicate.title}". Use a unique slug.`);
      return;
    }
    upsertPage({
      ...editing,
      slug: cleanSlug,
      updatedAt: new Date().toISOString(),
    });
    onSaved(
      `Page "${editing.title}" saved as ${editing.status === "published" ? "Published" : "Draft"}!`
    );
    setEditing(null);
  };

  const addSection = (type: CmsPageSection["type"]) => {
    if (!editing) return;
    const id = `sec-${Date.now()}`;
    let newSec: CmsPageSection;
    switch (type) {
      case "hero":
        newSec = {
          id,
          type: "hero",
          badge: "Government Authorized Pest Control",
          heading: "New Hero Heading",
          subheading: "Describe your service or location here.",
          backgroundImage: "/images/slider/slider0.png",
          primaryCtaText: "Call Now – 7415200070",
          primaryCtaLink: "tel:7415200070",
          secondaryCtaText: "Book Free Inspection",
          secondaryCtaLink: "#inspection-form",
          showWhatsAppButton: true,
        };
        break;
      case "richText":
        newSec = {
          id,
          type: "richText",
          heading: "Section Heading",
          background: "white",
          paragraphs: ["Write detailed page content here."],
          bullets: ["Key benefit 1", "Key benefit 2"],
        };
        break;
      case "cards":
        newSec = {
          id,
          type: "cards",
          badge: "Our Services",
          heading: "Pest Control Solutions",
          subheading: "Complete protection for home and business",
          columns: "4",
          theme: "dark",
          cards: [
            {
              id: `${id}-c1`,
              badge: "Termites",
              title: "Anti-Termite Treatment",
              description: "Long-lasting drill-fill-seal anti-termite protection.",
              image: "/images/pests/termite.png",
              link: "#inspection-form",
              linkText: "Book Inspection",
            },
            {
              id: `${id}-c2`,
              badge: "Kitchen Safe",
              title: "Cockroach Control",
              description: "Odorless German gel treatment safe for kitchens.",
              image: "/images/pests/cockroach.png",
              link: "#inspection-form",
              linkText: "Book Service",
            },
          ],
        };
        break;
      case "split":
        newSec = {
          id,
          type: "split",
          badge: "Trusted Experts",
          heading: "Safe & Certified Technicians",
          body: "Describe your process and guarantees here.",
          bullets: ["WHO-approved chemicals", "Same-day service"],
          image: "/images/whyUs.png",
          imagePosition: "right",
          ctaText: "Book Free Inspection",
          ctaLink: "#inspection-form",
        };
        break;
      case "faq":
        newSec = {
          id,
          type: "faq",
          heading: "Frequently Asked Questions",
          subheading: "Common questions answered by our team",
          items: [
            {
              id: `${id}-q1`,
              question: "Is the treatment safe for children and pets?",
              answer: "Yes, we use government-approved, low-odor solutions.",
            },
          ],
        };
        break;
      case "form":
        newSec = {
          id,
          type: "form",
          badge: "Free Inspection",
          heading: `Book Free Inspection${editing.cityName ? ` in ${editing.cityName}` : ""}`,
          subheading: "Fill the form below — our expert team will call you within 30 minutes.",
          defaultCity: editing.cityName || "",
          submitButtonText: "Submit Free Inspection Request",
        };
        break;
      case "cta":
        newSec = {
          id,
          type: "cta",
          heading: "Book Your Free Inspection Today!",
          subheading: "Call 7415200070 for immediate assistance.",
          primaryPhoneText: "Call 7415200070",
          showWhatsApp: true,
          secondaryButtonText: "Contact Form",
          secondaryButtonLink: "/contact",
        };
        break;
    }
    setEditing({ ...editing, sections: [...editing.sections, newSec] });
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    if (!editing) return;
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= editing.sections.length) return;
    const next = [...editing.sections];
    const [item] = next.splice(index, 1);
    next.splice(nextIdx, 0, item);
    setEditing({ ...editing, sections: next });
  };

  if (editing) {
    return (
      <form onSubmit={handleSavePage} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h2 className="text-lg font-black text-gray-900">
                Editing: {editing.title}
              </h2>
              <p className="text-xs text-gray-500">URL: /{editing.slug}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={editing.status}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  status: e.target.value as "published" | "draft",
                })
              }
              className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                editing.status === "published"
                  ? "bg-green-50 text-green-800 border-green-300"
                  : "bg-amber-50 text-amber-800 border-amber-300"
              }`}
            >
              <option value="published">Status: Published (Live)</option>
              <option value="draft">Status: Draft (Hidden)</option>
            </select>
            <a
              href={`/${editing.slug}?preview=true`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50"
            >
              <Eye size={14} /> Preview
            </a>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-xl text-xs font-bold shadow"
            >
              <Save size={14} /> Save Page
            </button>
          </div>
        </div>

        {/* Page Settings */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm">
          <h3 className="font-bold text-gray-900 text-sm">Page Setup &amp; SEO</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Page Title
              </label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Page Type
              </label>
              <select
                value={editing.pageType}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    pageType: e.target.value as "location" | "custom",
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              >
                <option value="location">Location Page (Shown in Areas We Serve)</option>
                <option value="custom">Custom Page (Shown in Quick Links)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                City Name
              </label>
              <input
                type="text"
                value={editing.cityName || ""}
                onChange={(e) => setEditing({ ...editing, cityName: e.target.value })}
                placeholder="e.g. Ratlam"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                State Name
              </label>
              <input
                type="text"
                value={editing.stateName || ""}
                onChange={(e) => setEditing({ ...editing, stateName: e.target.value })}
                placeholder="Madhya Pradesh or Odisha"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Menu / Footer Label
              </label>
              <input
                type="text"
                value={editing.navLabel || ""}
                onChange={(e) => setEditing({ ...editing, navLabel: e.target.value })}
                placeholder="Short label"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-semibold text-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.showInNavbar}
                onChange={(e) =>
                  setEditing({ ...editing, showInNavbar: e.target.checked })
                }
              />
              Show link in Header Navbar
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.showInFooter}
                onChange={(e) =>
                  setEditing({ ...editing, showInFooter: e.target.checked })
                }
              />
              Show link in Footer
            </label>
          </div>

          <div className="grid md:grid-cols-3 gap-4 pt-2 border-t border-gray-100">
            <input
              type="text"
              value={editing.seoTitle}
              onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
              placeholder="SEO Title"
              className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
            <input
              type="text"
              value={editing.seoDescription}
              onChange={(e) =>
                setEditing({ ...editing, seoDescription: e.target.value })
              }
              placeholder="SEO Meta Description"
              className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
            <input
              type="text"
              value={editing.seoKeywords || ""}
              onChange={(e) => setEditing({ ...editing, seoKeywords: e.target.value })}
              placeholder="SEO Keywords (comma separated)"
              className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
            />
          </div>
        </div>

        {/* Page Builder Sections */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-black text-gray-900">
              Page Sections ({editing.sections.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {(["hero", "richText", "cards", "split", "faq", "form", "cta"] as const).map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => addSection(t)}
                    className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-800 border border-green-200 rounded-lg text-xs font-bold"
                  >
                    + {t === "form" ? "Inspection Form" : t}
                  </button>
                )
              )}
            </div>
          </div>

          {editing.sections.map((sec, sIdx) => (
            <div
              key={sec.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-black uppercase tracking-wider text-green-700">
                  #{sIdx + 1} · {sec.type === "form" ? "Free Inspection Form" : `${sec.type} Section`}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(sIdx, -1)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600"
                    title="Move Up"
                  >
                    <ChevronUp size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(sIdx, 1)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600"
                    title="Move Down"
                  >
                    <ChevronDown size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        sections: editing.sections.filter((_, i) => i !== sIdx),
                      })
                    }
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"
                    title="Delete Section"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {sec.type === "hero" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={sec.badge || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, badge: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Top Badge"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-sm"
                    />
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Hero Heading"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={sec.subheading || ""}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = { ...sec, subheading: e.target.value };
                      setEditing({ ...editing, sections: next });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                    placeholder="Subheading"
                  />
                  <div className="grid md:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={sec.primaryCtaText || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, primaryCtaText: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Primary CTA Text"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.primaryCtaLink || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, primaryCtaLink: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Primary CTA Link"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.secondaryCtaText || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, secondaryCtaText: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Secondary CTA Text"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.secondaryCtaLink || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, secondaryCtaLink: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Secondary CTA Link"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {sec.backgroundImage && (
                        <img
                          src={sec.backgroundImage}
                          alt="Hero BG"
                          className="w-20 h-14 rounded-lg object-cover border"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setPicker({
                            sectionIndex: sIdx,
                            current: sec.backgroundImage || "",
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-green-600 text-green-700 rounded-lg text-xs font-bold"
                      >
                        <ImageIcon size={14} /> Background Image
                      </button>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sec.showWhatsAppButton !== false}
                        onChange={(e) => {
                          const next = [...editing.sections];
                          next[sIdx] = { ...sec, showWhatsAppButton: e.target.checked };
                          setEditing({ ...editing, sections: next });
                        }}
                      />
                      Show WhatsApp Button
                    </label>
                  </div>
                </div>
              )}

              {sec.type === "richText" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={sec.heading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Section Heading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                    <select
                      value={sec.background || "white"}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          background: e.target.value as "white" | "green" | "gray",
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-semibold"
                    >
                      <option value="white">Background: White</option>
                      <option value="green">Background: Soft Green</option>
                      <option value="gray">Background: Light Gray</option>
                    </select>
                  </div>
                  <textarea
                    rows={4}
                    value={sec.paragraphs.join("\n\n")}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = {
                        ...sec,
                        paragraphs: e.target.value.split(/\n\n+/).filter(Boolean),
                      };
                      setEditing({ ...editing, sections: next });
                    }}
                    placeholder="Paragraphs (separate paragraphs with a blank line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                  />
                  <textarea
                    rows={3}
                    value={(sec.bullets || []).join("\n")}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = {
                        ...sec,
                        bullets: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setEditing({ ...editing, sections: next });
                    }}
                    placeholder="Checklist / Locality Bullet points (one per line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
                  />
                </div>
              )}

              {sec.type === "cards" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={sec.badge || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, badge: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Badge"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.heading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Cards Section Heading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                    <select
                      value={sec.theme || "dark"}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          theme: e.target.value as "light" | "dark",
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-semibold"
                    >
                      <option value="dark">Theme: Dark Slate</option>
                      <option value="light">Theme: Light White</option>
                    </select>
                  </div>
                  <div className="grid md:grid-cols-4 gap-3 items-center">
                    <input
                      type="text"
                      value={sec.subheading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, subheading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Subheading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <select
                      value={sec.columns || "4"}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          columns: e.target.value as "2" | "3" | "4",
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-semibold"
                    >
                      <option value="2">2 Columns</option>
                      <option value="3">3 Columns</option>
                      <option value="4">4 Columns</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          cards: [
                            ...sec.cards,
                            {
                              id: `card-${Date.now()}`,
                              badge: "Service",
                              title: "New Service Card",
                              description: "Service description here.",
                              image: "/images/pests/termite.png",
                              link: "#inspection-form",
                              linkText: "Book Now",
                            },
                          ],
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="inline-flex items-center justify-center gap-1 bg-green-700 text-white px-3 py-2 rounded-xl text-xs font-bold"
                    >
                      <Plus size={13} /> Add Card
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    {sec.cards.map((card, cIdx) => (
                      <div
                        key={card.id}
                        className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={card.badge || ""}
                            onChange={(e) => {
                              const nextCards = [...sec.cards];
                              nextCards[cIdx] = { ...card, badge: e.target.value };
                              const next = [...editing.sections];
                              next[sIdx] = { ...sec, cards: nextCards };
                              setEditing({ ...editing, sections: next });
                            }}
                            placeholder="Tag"
                            className="w-24 px-2 py-1 border border-gray-300 rounded-lg text-[11px]"
                          />
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) => {
                              const nextCards = [...sec.cards];
                              nextCards[cIdx] = { ...card, title: e.target.value };
                              const next = [...editing.sections];
                              next[sIdx] = { ...sec, cards: nextCards };
                              setEditing({ ...editing, sections: next });
                            }}
                            className="flex-1 px-2.5 py-1 border border-gray-300 rounded-lg text-xs font-bold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setPicker({
                                sectionIndex: sIdx,
                                cardIndex: cIdx,
                                current: card.image || "",
                              })
                            }
                            className="px-2.5 py-1 bg-white border border-green-600 text-green-700 rounded-lg text-[11px] font-bold"
                          >
                            Image
                          </button>
                          {sec.cards.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...editing.sections];
                                next[sIdx] = {
                                  ...sec,
                                  cards: sec.cards.filter((_, idx) => idx !== cIdx),
                                };
                                setEditing({ ...editing, sections: next });
                              }}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                        <textarea
                          rows={2}
                          value={card.description}
                          onChange={(e) => {
                            const nextCards = [...sec.cards];
                            nextCards[cIdx] = { ...card, description: e.target.value };
                            const next = [...editing.sections];
                            next[sIdx] = { ...sec, cards: nextCards };
                            setEditing({ ...editing, sections: next });
                          }}
                          className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={card.linkText || ""}
                            onChange={(e) => {
                              const nextCards = [...sec.cards];
                              nextCards[cIdx] = { ...card, linkText: e.target.value };
                              const next = [...editing.sections];
                              next[sIdx] = { ...sec, cards: nextCards };
                              setEditing({ ...editing, sections: next });
                            }}
                            placeholder="Link Text"
                            className="px-2 py-1 border border-gray-300 rounded-lg text-[11px]"
                          />
                          <input
                            type="text"
                            value={card.link || ""}
                            onChange={(e) => {
                              const nextCards = [...sec.cards];
                              nextCards[cIdx] = { ...card, link: e.target.value };
                              const next = [...editing.sections];
                              next[sIdx] = { ...sec, cards: nextCards };
                              setEditing({ ...editing, sections: next });
                            }}
                            placeholder="Link URL (/contact)"
                            className="px-2 py-1 border border-gray-300 rounded-lg text-[11px]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {sec.type === "split" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={sec.badge || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, badge: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Badge"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Split Section Heading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={sec.body}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = { ...sec, body: e.target.value };
                      setEditing({ ...editing, sections: next });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                  />
                  <textarea
                    rows={3}
                    value={(sec.bullets || []).join("\n")}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = {
                        ...sec,
                        bullets: e.target.value
                          .split("\n")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setEditing({ ...editing, sections: next });
                    }}
                    placeholder="Bullet checklist (one per line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
                  />
                  <div className="grid md:grid-cols-3 gap-3">
                    <select
                      value={sec.imagePosition || "right"}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          imagePosition: e.target.value as "left" | "right",
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs font-semibold"
                    >
                      <option value="right">Image Position: Right</option>
                      <option value="left">Image Position: Left</option>
                    </select>
                    <input
                      type="text"
                      value={sec.ctaText || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, ctaText: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Button Text"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.ctaLink || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, ctaLink: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Button Link"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <img
                      src={sec.image}
                      alt={sec.heading}
                      className="w-20 h-14 rounded-lg object-cover border"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPicker({ sectionIndex: sIdx, current: sec.image })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-green-600 text-green-700 rounded-lg text-xs font-bold"
                    >
                      <ImageIcon size={14} /> Change Image
                    </button>
                  </div>
                </div>
              )}

              {sec.type === "faq" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-3 gap-3 items-center">
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="FAQ Heading"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={sec.subheading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, subheading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Subheading"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...editing.sections];
                        next[sIdx] = {
                          ...sec,
                          items: [
                            ...sec.items,
                            {
                              id: `faq-${Date.now()}`,
                              question: "New Question?",
                              answer: "Answer here.",
                            },
                          ],
                        };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="inline-flex items-center justify-center gap-1 bg-green-700 text-white px-3 py-2 rounded-xl text-xs font-bold"
                    >
                      <Plus size={13} /> Add Question
                    </button>
                  </div>
                  {sec.items.map((item, qIdx) => (
                    <div key={item.id} className="p-3 bg-gray-50 rounded-xl border space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={item.question}
                          onChange={(e) => {
                            const nextItems = [...sec.items];
                            nextItems[qIdx] = { ...item, question: e.target.value };
                            const next = [...editing.sections];
                            next[sIdx] = { ...sec, items: nextItems };
                            setEditing({ ...editing, sections: next });
                          }}
                          className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs font-bold"
                          placeholder="Question"
                        />
                        {sec.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...editing.sections];
                              next[sIdx] = {
                                ...sec,
                                items: sec.items.filter((_, idx) => idx !== qIdx),
                              };
                              setEditing({ ...editing, sections: next });
                            }}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={2}
                        value={item.answer}
                        onChange={(e) => {
                          const nextItems = [...sec.items];
                          nextItems[qIdx] = { ...item, answer: e.target.value };
                          const next = [...editing.sections];
                          next[sIdx] = { ...sec, items: nextItems };
                          setEditing({ ...editing, sections: next });
                        }}
                        className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
                        placeholder="Answer"
                      />
                    </div>
                  ))}
                </div>
              )}

              {sec.type === "form" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={sec.badge || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, badge: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Form Badge"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Form Heading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={sec.subheading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, subheading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Form Subheading"
                      className="md:col-span-2 px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.defaultCity || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, defaultCity: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Default City"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    value={sec.submitButtonText || ""}
                    onChange={(e) => {
                      const next = [...editing.sections];
                      next[sIdx] = { ...sec, submitButtonText: e.target.value };
                      setEditing({ ...editing, sections: next });
                    }}
                    placeholder="Submit Button Text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
                  />
                </div>
              )}

              {sec.type === "cta" && (
                <div className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, heading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                      placeholder="CTA Heading"
                    />
                    <input
                      type="text"
                      value={sec.subheading || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, subheading: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      className="px-3 py-2 border border-gray-300 rounded-xl text-sm"
                      placeholder="CTA Subtitle"
                    />
                  </div>
                  <div className="grid md:grid-cols-4 gap-3 items-center">
                    <input
                      type="text"
                      value={sec.primaryPhoneText || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, primaryPhoneText: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Call Button Text"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.secondaryButtonText || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, secondaryButtonText: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Secondary Button Text"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      value={sec.secondaryButtonLink || ""}
                      onChange={(e) => {
                        const next = [...editing.sections];
                        next[sIdx] = { ...sec, secondaryButtonLink: e.target.value };
                        setEditing({ ...editing, sections: next });
                      }}
                      placeholder="Secondary Link"
                      className="px-3 py-2 border border-gray-300 rounded-xl text-xs"
                    />
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sec.showWhatsApp !== false}
                        onChange={(e) => {
                          const next = [...editing.sections];
                          next[sIdx] = { ...sec, showWhatsApp: e.target.checked };
                          setEditing({ ...editing, sections: next });
                        }}
                      />
                      Show WhatsApp
                    </label>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {picker && (
          <MediaPickerModal
            value={picker.current}
            onClose={() => setPicker(null)}
            onSelect={(url) => {
              const next = [...editing.sections];
              const sec = next[picker.sectionIndex];
              if (sec.type === "hero") {
                next[picker.sectionIndex] = { ...sec, backgroundImage: url };
              } else if (sec.type === "split") {
                next[picker.sectionIndex] = { ...sec, image: url };
              } else if (
                sec.type === "cards" &&
                typeof picker.cardIndex === "number"
              ) {
                const nextCards = [...sec.cards];
                nextCards[picker.cardIndex] = {
                  ...nextCards[picker.cardIndex],
                  image: url,
                };
                next[picker.sectionIndex] = { ...sec, cards: nextCards };
              }
              setEditing({ ...editing, sections: next });
            }}
          />
        )}
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-gray-900">
            Location &amp; Dynamic Pages ({data.pages.length})
          </h2>
          <p className="text-xs text-gray-500">
            All MP (Dewas, Indore, Bhopal, Ujjain + 8 drafts) &amp; Odisha city pages are fully editable here. Every new page includes Hero, Overview, Service Cards, Split, FAQ, Inspection Form &amp; CTA.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setEditing(createFullTemplatePage(true, data.pages.length))}
            className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow"
          >
            <Plus size={15} /> New Location Page
          </button>
          <button
            type="button"
            onClick={() => setEditing(createFullTemplatePage(false, data.pages.length))}
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow"
          >
            <Plus size={15} /> New Custom Page
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: `All (${data.pages.length})` },
          {
            id: "published",
            label: `Published (${data.pages.filter((p) => p.status === "published").length})`,
          },
          {
            id: "draft",
            label: `Drafts (${data.pages.filter((p) => p.status === "draft").length})`,
          },
          {
            id: "mp",
            label: `Madhya Pradesh (${data.pages.filter((p) => p.stateName?.toLowerCase() === "madhya pradesh").length})`,
          },
          {
            id: "odisha",
            label: `Odisha (${data.pages.filter((p) => p.stateName?.toLowerCase() === "odisha").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as typeof filter)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              filter === tab.id
                ? "bg-green-700 text-white shadow"
                : "bg-white text-gray-700 border border-gray-200 hover:border-green-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Pages Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="divide-y divide-gray-100">
          {filteredPages.map((page) => (
            <div
              key={page.id}
              className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/70 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-gray-900">{page.title}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                      page.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {page.status}
                  </span>
                  {page.stateName && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                      <MapPin size={11} /> {page.cityName}, {page.stateName}
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500 font-mono">
                  /{page.slug} · {page.sections.length} sections
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    togglePageStatus(page.id);
                    onSaved(
                      `"${page.title}" moved to ${page.status === "published" ? "Draft" : "Published"}!`
                    );
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    page.status === "published"
                      ? "border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100"
                      : "border-green-300 text-green-800 bg-green-50 hover:bg-green-100"
                  }`}
                >
                  {page.status === "published" ? "Move to Draft" : "Publish Now"}
                </button>

                <a
                  href={`/${page.slug}?preview=true`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200 text-gray-700 hover:bg-gray-100"
                >
                  <Eye size={13} /> Preview
                </a>

                <button
                  type="button"
                  onClick={() => setEditing(structuredClone(page))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-700 text-white hover:bg-green-800"
                >
                  <Edit3 size={13} /> Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    deletePage(page.id);
                    onSaved(`Deleted page "${page.title}".`);
                  }}
                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                  title="Delete Page"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
