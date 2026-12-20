import { Helmet } from "react-helmet-async";
import { Link, useParams, } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lightbulb,
  Phone,
  Shield,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCms } from "@/cms/CmsContext";

function formatDate(dateStr?: string) {
  if (!dateStr) return "Recent";
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "Recent";
  }
}

export default function BlogPost() {
  const { slug = "" } = useParams();
  const { data, isAdminAuthenticated, isLoadingCloud } = useCms();
  const settings = data.siteSettings;
  // Draft preview is for logged-in admins only — no public ?preview bypass.
  const allowPreview = isAdminAuthenticated;

  const post = data.posts.find(
    (p) => p.slug === slug && (p.status === "published" || allowPreview)
  );

  const relatedPosts = data.posts
    .filter((p) => p.status === "published" && p.slug !== slug)
    .slice(0, 3);

  if (!post && isLoadingCloud) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-semibold text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4">
        <Helmet>
          <title>Article Not Found | {settings.brandName}</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div className="bg-white rounded-3xl p-10 text-center max-w-md shadow border border-gray-200">
          <h1 className="text-2xl font-black text-gray-900 mb-2">Article Not Found</h1>
          <p className="text-gray-600 text-sm mb-6">
            The blog article you requested is unavailable or not published yet.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-50 min-h-screen"
    >
      <Helmet>
        <title>{post.seoTitle || `${post.title} | ${settings.brandName}`}</title>
        <meta name="description" content={post.seoDescription || post.excerpt} />
        {post.seoKeywords && <meta name="keywords" content={post.seoKeywords} />}
        {post.status === "draft" && (
          <meta name="robots" content="noindex, nofollow" />
        )}
      </Helmet>

      {/* Draft Notice for Admin Preview */}
      {post.status === "draft" && (
        <div className="bg-amber-400 text-amber-950 text-center py-2 px-4 text-xs font-black">
          DRAFT PREVIEW — This article is currently saved as a Draft and hidden from public visitors.
        </div>
      )}

      {/* Article Header */}
      <header className="bg-gradient-to-b from-green-50 via-white to-white border-b border-green-100 py-7 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-bold text-sm mb-4"
          >
            <ArrowLeft size={16} /> Back to All Articles
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-3">
            <span className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-green-700" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-green-700" />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-snug mb-3">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
            <div className="w-10 h-10 rounded-full bg-green-700 text-white flex items-center justify-center font-bold shadow">
              <User size={18} />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-sm">{post.authorName}</div>
              <div className="text-xs text-gray-500">{post.authorRole}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Article Body + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 min-w-0">
            <div className="rounded-2xl overflow-hidden shadow-lg mb-8 border border-gray-200 bg-white">
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || post.title}
            className="w-full max-h-[380px] object-cover object-top"
          />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-200/80 space-y-8">
          {post.contentBlocks.map((block) => (
            <section key={block.id} className="space-y-4">
              {block.heading && (
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-snug">
                  {block.heading}
                </h2>
              )}
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                {block.body}
              </p>

              {block.bullets && block.bullets.length > 0 && (
                <ul className="space-y-2.5 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  {block.bullets.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-800 text-sm sm:text-base leading-relaxed"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-green-600 flex-shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {block.tipBox && (
                <div className="bg-green-50 border-l-4 border-green-700 rounded-r-2xl p-5 flex items-start gap-3">
                  <Lightbulb size={20} className="text-green-700 flex-shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base font-medium text-green-950 leading-relaxed">
                    {block.tipBox}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Google E-E-A-T Author Box */}
        <div className="mt-8 bg-white rounded-3xl p-6 sm:p-7 border border-green-200/80 shadow-sm flex flex-col sm:flex-row items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-700 to-emerald-600 text-white flex items-center justify-center font-black text-2xl flex-shrink-0 shadow-md">
            {(post.authorName || "P").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-black uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 px-2.5 py-0.5 rounded-full">
                Verified Author
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {post.authorRole || "Certified Pest Control Specialist"}
              </span>
            </div>
            <h3 className="text-lg font-black text-gray-900">
              {post.authorName || "PCFL Expert Team"}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mt-1.5">
              Government-authorized &amp; GeM-registered pest management specialists at{" "}
              <span className="font-semibold text-gray-800">{settings.brandName}</span>.
              Sharing field-tested termite, cockroach, rodent, and commercial fumigation
              guides for homes and businesses across Madhya Pradesh.
            </p>
          </div>
        </div>

        {/* Inline CTA Card */}
        <div
          className="mt-10 rounded-3xl p-8 sm:p-10 text-white shadow-xl"
          style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-yellow-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Shield size={14} /> Government Authorized Service
              </div>
              <h2 className="text-2xl font-black mb-2">
                Need Professional Pest Control Today?
              </h2>
              <p className="text-green-100 text-sm">
                Book a free inspection in Madhya Pradesh with guaranteed results.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black px-5 py-3 rounded-xl text-sm shadow"
              >
                <Phone size={16} />
                Call {settings.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-5 py-3 rounded-xl text-sm border border-white/30"
              >
                Free Inspection
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-14">
            <h3 className="text-2xl font-black text-gray-900 mb-6">
              More Pest Control Guides
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-lg transition-all flex gap-4 items-center"
                >
                  <img
                    src={rel.featuredImage}
                    alt={rel.title}
                    className="w-24 h-20 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-green-700">
                      {rel.category}
                    </span>
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-green-700 line-clamp-2 mt-0.5">
                      {rel.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 mt-1.5">
                      Read Article <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Recent Posts */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-5 bg-green-700 rounded-full inline-block" />
                Recent Posts
              </h3>
              <div className="space-y-4">
                {data.posts
                  .filter((p) => p.status === "published" && p.slug !== slug)
                  .slice(0, 5)
                  .map((recent) => (
                    <Link
                      key={recent.id}
                      to={`/blog/${recent.slug}`}
                      className="group flex items-start gap-3 pb-3.5 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <img
                        src={recent.featuredImage}
                        alt={recent.title}
                        className="w-16 h-14 rounded-xl object-cover flex-shrink-0 border border-gray-100"
                      />
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-green-700 block">
                          {formatDate(recent.publishedAt)}
                        </span>
                        <h4 className="text-sm font-bold text-gray-900 group-hover:text-green-700 line-clamp-2 leading-snug mt-0.5">
                          {recent.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Sidebar Free Inspection CTA */}
            <div
              className="rounded-3xl p-6 text-white shadow-lg"
              style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
            >
              <div className="inline-flex items-center gap-1.5 text-yellow-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Shield size={14} /> Free Site Inspection
              </div>
              <h3 className="text-xl font-black mb-2">
                Need Pest Control Today?
              </h3>
              <p className="text-green-100 text-sm mb-4">
                Same-day safe, odorless &amp; lab-tested treatment for homes, offices &amp; warehouses.
              </p>
              <div className="space-y-2.5">
                <a
                  href={`tel:${settings.phone}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black px-4 py-3 rounded-xl text-sm shadow"
                >
                  <Phone size={16} /> Call {settings.phone}
                </a>
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold px-4 py-2.5 rounded-xl text-sm border border-white/25"
                >
                  Book Free Inspection
                </Link>
              </div>
            </div>

            {/* Service Areas */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-base font-black text-gray-900 mb-3">
                Popular Service Locations
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.pages
                  .filter((p) => p.status === "published" && p.pageType === "location")
                  .slice(0, 8)
                  .map((loc) => (
                    <Link
                      key={loc.id}
                      to={`/${loc.slug}`}
                      className="text-xs font-bold text-green-800 bg-green-50 hover:bg-green-100 border border-green-200 px-3 py-1.5 rounded-full transition-colors"
                    >
                      {loc.cityName || loc.navLabel}
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </motion.article>
  );
}
