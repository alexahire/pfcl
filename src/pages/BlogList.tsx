import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  BookOpen,
  Tag,
  Phone,
  LayoutGrid,
  List,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCms } from "@/cms/CmsContext";

function formatDate(dateStr?: string) {
  if (!dateStr) return "Recent";
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "Recent";
  }
}

export default function BlogList() {
  const { data } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const publishedPosts = useMemo(
    () =>
      data.posts
        .filter((p) => p.status === "published")
        .sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        ),
    [data.posts]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    publishedPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    return publishedPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "all" || post.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [publishedPosts, selectedCategory, search]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-slate-50 min-h-screen"
    >
      <Helmet>
        <title>Pest Control Blog &amp; Guides | {data.siteSettings.brandName}</title>
        <meta
          name="description"
          content="Expert tips on termite prevention, cockroach gel treatment, rodent control, and commercial fumigation across Madhya Pradesh & Odisha."
        />
      </Helmet>

      {/* Slim Compact Header */}
      <section
        className="py-8 sm:py-10 text-white"
        style={{
          background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 60%, #14532d 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                <BookOpen size={13} />
                PCFL Knowledge Center
              </div>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight mb-2">
                Pest Control Tips, Guides &amp; Insights
              </h1>
              <p className="text-green-100 text-sm sm:text-base leading-relaxed">
                Practical advice from certified technicians to protect homes, offices &amp; warehouses.
              </p>
            </div>

            {/* Compact Search Bar */}
            <div className="w-full lg:w-80 xl:w-96 relative flex-shrink-0">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-700 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 placeholder:text-gray-400 shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar + Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Category Filters & View Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === "all"
                  ? "bg-green-700 text-white shadow-sm"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-green-400"
              }`}
            >
              All Articles ({publishedPosts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-1.5 ${
                  selectedCategory === cat
                    ? "bg-green-700 text-white shadow-sm"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-green-400"
                }`}
              >
                <Tag size={12} />
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                viewMode === "grid"
                  ? "bg-green-700 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <LayoutGrid size={14} /> Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                viewMode === "list"
                  ? "bg-green-700 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <List size={14} /> List
            </button>
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-2">No articles found</h2>
            <p className="text-gray-500 text-sm mb-4">
              Try clearing your search or selecting another category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
              }}
              className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-xl font-bold text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          /* Uniform Slim 3-Column Editorial Grid */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200/90 hover:shadow-lg hover:border-green-300 hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-slate-100 relative">
                  <img
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="bg-white/95 backdrop-blur text-green-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                      {post.category}
                    </span>
                    {post.featured && (
                      <span className="bg-yellow-400 text-green-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm inline-flex items-center gap-1">
                        <Sparkles size={10} /> Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2.5 text-[11px] text-gray-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={11} className="text-green-700" />
                      {formatDate(post.publishedAt)}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="text-green-700" />
                      {post.readTime} min read
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2 line-clamp-2 leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs">
                    <span className="text-gray-500 font-medium truncate pr-2">
                      {post.authorName}
                    </span>
                    <span className="text-green-700 font-bold inline-flex items-center gap-1 flex-shrink-0 group-hover:gap-1.5 transition-all">
                      Read Article <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Slim Horizontal List View */
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200/90 hover:shadow-md hover:border-green-300 transition-all flex flex-col sm:flex-row items-stretch"
              >
                <div className="sm:w-56 md:w-64 h-44 sm:h-auto overflow-hidden bg-slate-100 flex-shrink-0 relative">
                  <img
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-gray-500 mb-2">
                      <span className="bg-green-100 text-green-800 font-bold px-2.5 py-0.5 rounded-full text-[11px]">
                        {post.category}
                      </span>
                      {post.featured && (
                        <span className="bg-yellow-400 text-green-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} /> {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} /> {post.readTime} min read
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-1.5 line-clamp-2 leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 text-xs">
                    <span className="text-gray-500 font-medium">{post.authorName}</span>
                    <span className="text-green-700 font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Full Article <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Compact Bottom Help Banner */}
        <div
          className="mt-12 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-5"
          style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-black mb-1">
              Need Immediate Pest Control Assistance?
            </h2>
            <p className="text-green-100 text-sm">
              Book a free inspection in Madhya Pradesh or Odisha with our certified team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${data.siteSettings.phone}`}
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black px-5 py-2.5 rounded-xl text-sm shadow"
            >
              <Phone size={15} /> Call {data.siteSettings.phone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-5 py-2.5 rounded-xl text-sm border border-white/30"
            >
              Book Inspection
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
