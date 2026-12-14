import { useState } from "react";
import { Save, Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { useCms } from "@/cms/CmsContext";
import type { CmsHomePage } from "@/cms/types";
import MediaPickerModal from "./MediaPickerModal";

export default function AdminHomeEditor({ onSaved }: { onSaved: (msg: string) => void }) {
  const { data, updateHomePage } = useCms();
  const [form, setForm] = useState<CmsHomePage>(() => structuredClone(data.homePage));
  const [activeTab, setActiveTab] = useState<
    "hero" | "about" | "slider" | "why" | "services" | "areas" | "seo"
  >("hero");
  const [pickerTarget, setPickerTarget] = useState<{
    field: "heroImage" | "whyImage" | "slide" | "service";
    index?: number;
    current: string;
  } | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomePage(form);
    onSaved("Home Page content saved and updated live!");
  };

  const tabs = [
    { id: "hero", label: "Hero & Stats" },
    { id: "about", label: "About & Trust" },
    { id: "slider", label: "Hero Slider" },
    { id: "why", label: "Why Choose Us" },
    { id: "services", label: "Services Cards" },
    { id: "areas", label: "Areas & Reviews" },
    { id: "seo", label: "Pricing, CTA & SEO" },
  ] as const;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-xl font-black text-gray-900">Home Page Editor</h2>
          <p className="text-xs text-gray-500">
            Edit any text, image, slider, service card, or review on your Home page.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow"
        >
          <Save size={16} />
          Save Home Changes
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === t.id
                ? "bg-green-700 text-white shadow"
                : "bg-white text-gray-700 border border-gray-200 hover:border-green-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* HERO & STATS */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5 shadow-sm">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Hero Top Badge
              </label>
              <input
                type="text"
                value={form.heroBadge}
                onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Hero Main Heading
              </label>
              <input
                type="text"
                value={form.heroTitle}
                onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Hero Subtitle
            </label>
            <textarea
              rows={3}
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Call CTA Text
              </label>
              <input
                type="text"
                value={form.heroPrimaryCtaText}
                onChange={(e) => setForm({ ...form, heroPrimaryCtaText: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                WhatsApp CTA Text
              </label>
              <input
                type="text"
                value={form.heroWhatsAppText}
                onChange={(e) => setForm({ ...form, heroWhatsAppText: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Secondary CTA Text
              </label>
              <input
                type="text"
                value={form.heroSecondaryCtaText}
                onChange={(e) => setForm({ ...form, heroSecondaryCtaText: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Hero Background Image
            </label>
            <div className="flex items-center gap-4">
              <img
                src={form.heroImage}
                alt="Hero"
                className="w-24 h-16 rounded-xl object-cover border border-gray-200"
              />
              <button
                type="button"
                onClick={() =>
                  setPickerTarget({ field: "heroImage", current: form.heroImage })
                }
                className="inline-flex items-center gap-2 px-4 py-2 border border-green-600 text-green-700 rounded-xl text-xs font-bold hover:bg-green-50"
              >
                <ImageIcon size={15} />
                Change Image
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">
              Hero 4 Stat Cards
            </label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {form.heroStats.map((stat, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => {
                      const next = [...form.heroStats];
                      next[idx] = { ...stat, value: e.target.value };
                      setForm({ ...form, heroStats: next });
                    }}
                    placeholder="Value (10+)"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const next = [...form.heroStats];
                      next[idx] = { ...stat, label: e.target.value };
                      setForm({ ...form, heroStats: next });
                    }}
                    placeholder="Label"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT & TRUST */}
      {activeTab === "about" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5 shadow-sm">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About Section Badge
              </label>
              <input
                type="text"
                value={form.aboutBadge}
                onChange={(e) => setForm({ ...form, aboutBadge: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                About Heading
              </label>
              <input
                type="text"
                value={form.aboutTitle}
                onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              About Paragraph 1
            </label>
            <textarea
              rows={3}
              value={form.aboutParagraph1}
              onChange={(e) => setForm({ ...form, aboutParagraph1: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              About Paragraph 2
            </label>
            <textarea
              rows={3}
              value={form.aboutParagraph2}
              onChange={(e) => setForm({ ...form, aboutParagraph2: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">
              4 Highlight Cards
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {form.aboutHighlights.map((item, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...form.aboutHighlights];
                      next[idx] = { ...item, title: e.target.value };
                      setForm({ ...form, aboutHighlights: next });
                    }}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => {
                      const next = [...form.aboutHighlights];
                      next[idx] = { ...item, description: e.target.value };
                      setForm({ ...form, aboutHighlights: next });
                    }}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SLIDER */}
      {activeTab === "slider" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  heroSlides: [
                    ...form.heroSlides,
                    {
                      id: `slide-${Date.now()}`,
                      title: "New Pest Control Slide",
                      description: "Safe, effective & certified pest solutions.",
                      image: "/images/slider/slider0.png",
                      alt: "Pest control service",
                      buttonText: "View Services",
                      path: "/services",
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold"
            >
              <Plus size={14} /> Add Slide
            </button>
          </div>

          {form.heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-green-700 uppercase">
                  Slide #{idx + 1}
                </span>
                {form.heroSlides.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        heroSlides: form.heroSlides.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg text-xs inline-flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Slide Title
                  </label>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => {
                      const next = [...form.heroSlides];
                      next[idx] = { ...slide, title: e.target.value };
                      setForm({ ...form, heroSlides: next });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={slide.buttonText}
                      onChange={(e) => {
                        const next = [...form.heroSlides];
                        next[idx] = { ...slide, buttonText: e.target.value };
                        setForm({ ...form, heroSlides: next });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Button Link
                    </label>
                    <input
                      type="text"
                      value={slide.path}
                      onChange={(e) => {
                        const next = [...form.heroSlides];
                        next[idx] = { ...slide, path: e.target.value };
                        setForm({ ...form, heroSlides: next });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={slide.description}
                  onChange={(e) => {
                    const next = [...form.heroSlides];
                    next[idx] = { ...slide, description: e.target.value };
                    setForm({ ...form, heroSlides: next });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
                />
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-28 h-16 rounded-xl object-cover border border-gray-200"
                />
                <button
                  type="button"
                  onClick={() =>
                    setPickerTarget({
                      field: "slide",
                      index: idx,
                      current: slide.image,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-green-600 text-green-700 rounded-xl text-xs font-bold hover:bg-green-50"
                >
                  <ImageIcon size={14} /> Change Slide Image
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* WHY CHOOSE US */}
      {activeTab === "why" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5 shadow-sm">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Section Heading
              </label>
              <input
                type="text"
                value={form.whyTitle}
                onChange={(e) => setForm({ ...form, whyTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Years Badge
              </label>
              <input
                type="text"
                value={form.whyYearsBadge}
                onChange={(e) => setForm({ ...form, whyYearsBadge: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Subtitle
            </label>
            <textarea
              rows={2}
              value={form.whySubtitle}
              onChange={(e) => setForm({ ...form, whySubtitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <img
              src={form.whyImage}
              alt="Why Us"
              className="w-24 h-20 rounded-xl object-cover border border-gray-200"
            />
            <button
              type="button"
              onClick={() =>
                setPickerTarget({ field: "whyImage", current: form.whyImage })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-green-600 text-green-700 rounded-xl text-xs font-bold hover:bg-green-50"
            >
              <ImageIcon size={14} /> Change Side Image
            </button>
          </div>
        </div>
      )}

      {/* SERVICES */}
      {activeTab === "services" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 grid md:grid-cols-2 gap-4 shadow-sm">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Services Heading
              </label>
              <input
                type="text"
                value={form.servicesTitle}
                onChange={(e) => setForm({ ...form, servicesTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Services Subtitle
              </label>
              <input
                type="text"
                value={form.servicesSubtitle}
                onChange={(e) => setForm({ ...form, servicesSubtitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {form.featuredServices.map((svc, idx) => (
              <div
                key={svc.id}
                className="bg-white rounded-2xl p-5 border border-gray-200 space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-green-700">
                    Service Card #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-12 h-10 rounded-lg object-cover border"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPickerTarget({
                          field: "service",
                          index: idx,
                          current: svc.image,
                        })
                      }
                      className="text-xs font-bold text-green-700 border border-green-600 px-2.5 py-1 rounded-lg"
                    >
                      Image
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={svc.title}
                  onChange={(e) => {
                    const next = [...form.featuredServices];
                    next[idx] = { ...svc, title: e.target.value };
                    setForm({ ...form, featuredServices: next });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold"
                />
                <textarea
                  rows={2}
                  value={svc.description}
                  onChange={(e) => {
                    const next = [...form.featuredServices];
                    next[idx] = { ...svc, description: e.target.value };
                    setForm({ ...form, featuredServices: next });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-xs"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AREAS & TESTIMONIALS */}
      {activeTab === "areas" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm">
            <h3 className="font-bold text-gray-900">Areas We Serve Section</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                value={form.areasTitle}
                onChange={(e) => setForm({ ...form, areasTitle: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-xl text-sm"
                placeholder="Areas Heading"
              />
              <input
                type="text"
                value={form.areasList.join(", ")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    areasList: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="px-3 py-2 border border-gray-300 rounded-xl text-sm"
                placeholder="Comma separated cities"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">Customer Testimonials</h3>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    testimonials: [
                      ...form.testimonials,
                      {
                        id: `rev-${Date.now()}`,
                        name: "New Customer",
                        city: "Bhubaneswar",
                        rating: 5,
                        text: "Great pest control service!",
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
              >
                <Plus size={14} /> Add Review
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {form.testimonials.map((t, idx) => (
                <div key={t.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={t.name}
                      onChange={(e) => {
                        const next = [...form.testimonials];
                        next[idx] = { ...t, name: e.target.value };
                        setForm({ ...form, testimonials: next });
                      }}
                      className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded-lg text-sm font-bold"
                      placeholder="Name"
                    />
                    <input
                      type="text"
                      value={t.city}
                      onChange={(e) => {
                        const next = [...form.testimonials];
                        next[idx] = { ...t, city: e.target.value };
                        setForm({ ...form, testimonials: next });
                      }}
                      className="w-32 px-2.5 py-1.5 border border-gray-300 rounded-lg text-sm"
                      placeholder="City"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          testimonials: form.testimonials.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={t.text}
                    onChange={(e) => {
                      const next = [...form.testimonials];
                      next[idx] = { ...t, text: e.target.value };
                      setForm({ ...form, testimonials: next });
                    }}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PRICING, CTA & SEO */}
      {activeTab === "seo" && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200 space-y-5 shadow-sm">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Pricing Banner Title
              </label>
              <input
                type="text"
                value={form.pricingTitle}
                onChange={(e) => setForm({ ...form, pricingTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Final CTA Title
              </label>
              <input
                type="text"
                value={form.ctaTitle}
                onChange={(e) => setForm({ ...form, ctaTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Pricing Description
            </label>
            <input
              type="text"
              value={form.pricingDescription}
              onChange={(e) => setForm({ ...form, pricingDescription: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Final CTA Subtitle
            </label>
            <textarea
              rows={2}
              value={form.ctaSubtitle}
              onChange={(e) => setForm({ ...form, ctaSubtitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <div className="pt-4 border-t border-gray-200 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm">Home Page SEO</h3>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              placeholder="SEO Title"
            />
            <textarea
              rows={2}
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm"
              placeholder="SEO Meta Description"
            />
          </div>
          <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
            <div>
              <div className="font-bold text-gray-900 text-sm">
                Interactive Cockroach Scurrying Effect
              </div>
              <div className="text-xs text-gray-500">
                Visitors can click scurrying cockroaches on the Home Page to eliminate them.
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-green-800 cursor-pointer">
              <input
                type="checkbox"
                checked={form.enableCockroachEffect !== false}
                onChange={(e) =>
                  setForm({ ...form, enableCockroachEffect: e.target.checked })
                }
              />
              Enable Effect
            </label>
          </div>
        </div>
      )}

      {pickerTarget && (
        <MediaPickerModal
          value={pickerTarget.current}
          onClose={() => setPickerTarget(null)}
          onSelect={(url) => {
            if (pickerTarget.field === "heroImage") {
              setForm({ ...form, heroImage: url });
            } else if (pickerTarget.field === "whyImage") {
              setForm({ ...form, whyImage: url });
            } else if (
              pickerTarget.field === "slide" &&
              typeof pickerTarget.index === "number"
            ) {
              const next = [...form.heroSlides];
              next[pickerTarget.index] = { ...next[pickerTarget.index], image: url };
              setForm({ ...form, heroSlides: next });
            } else if (
              pickerTarget.field === "service" &&
              typeof pickerTarget.index === "number"
            ) {
              const next = [...form.featuredServices];
              next[pickerTarget.index] = { ...next[pickerTarget.index], image: url };
              setForm({ ...form, featuredServices: next });
            }
          }}
        />
      )}
    </form>
  );
}
