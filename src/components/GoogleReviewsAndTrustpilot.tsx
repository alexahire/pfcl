import { useEffect, useState } from "react";
import { Star, MapPin, ExternalLink, ShieldCheck, MessageSquarePlus } from "lucide-react";
import { useCms } from "@/cms/CmsContext";

interface LiveGoogleReview {
  authorName: string;
  rating: number;
  text: string;
  relativeTime?: string;
}

interface LivePlaceSummary {
  rating?: number;
  userRatingCount?: number;
  reviews: LiveGoogleReview[];
}

export default function GoogleReviewsAndTrustpilot() {
  const { data } = useCms();
  const home = data.homePage;
  const settings = data.siteSettings;
  const [livePlace, setLivePlace] = useState<LivePlaceSummary | null>(null);

  useEffect(() => {
    const placeId = settings.googlePlaceId?.trim();
    const apiKey = settings.googlePlacesApiKey?.trim();
    if (!placeId || !apiKey) {
      setLivePlace(null);
      return;
    }

    let active = true;
    fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=rating,userRatingCount,reviews&key=${encodeURIComponent(apiKey)}`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json) return;
        const reviews: LiveGoogleReview[] = Array.isArray(json.reviews)
          ? json.reviews.slice(0, 4).map((r: any) => ({
              authorName: r?.authorAttribution?.displayName || "Google User",
              rating: Number(r?.rating) || 5,
              text: r?.text?.text || "",
              relativeTime: r?.relativePublishTimeDescription || "Verified Google Review",
            }))
          : [];
        setLivePlace({
          rating: typeof json.rating === "number" ? json.rating : undefined,
          userRatingCount:
            typeof json.userRatingCount === "number" ? json.userRatingCount : undefined,
          reviews,
        });
      })
      .catch(() => {
        if (active) setLivePlace(null);
      });

    return () => {
      active = false;
    };
  }, [settings.googlePlaceId, settings.googlePlacesApiKey]);

  const gmbUrl =
    settings.gmbProfileUrl ||
    "https://maps.app.goo.gl/539QiZ4Hwnh4htSb9";
  const trustpilotUrl =
    settings.trustpilotUrl ||
    `https://www.trustpilot.com/review/${settings.trustpilotDomain || "pcfl.in"}`;

  const displayReviews =
    livePlace && livePlace.reviews.length > 0
      ? livePlace.reviews.map((r, i) => ({
          id: `live-${i}`,
          name: r.authorName,
          city: r.relativeTime || "Google Review",
          rating: r.rating,
          text: r.text,
          isLiveGoogle: true,
        }))
      : home.testimonials.map((t) => ({ ...t, isLiveGoogle: false }));

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Live GMB Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
              <Star size={14} fill="currentColor" />
              {home.testimonialsBadge}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
              {home.testimonialsTitle}
            </h2>
            <p className="text-gray-600 max-w-2xl">{home.testimonialsSubtitle}</p>
          </div>

          {/* Live Google Business Profile Card */}
          <div className="bg-slate-50 border border-gray-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-black text-lg shadow-xs">
                <span className="text-blue-600">G</span>
              </div>
              <div>
                <div className="text-sm font-black text-gray-900 flex items-center gap-1.5">
                  Google Business Profile
                  <ShieldCheck size={15} className="text-green-600" />
                </div>
                {livePlace?.rating ? (
                  <div className="text-xs text-gray-600 flex items-center gap-1.5 mt-0.5">
                    <span className="font-bold text-gray-900">
                      {livePlace.rating.toFixed(1)} ★
                    </span>
                    <span>({livePlace.userRatingCount || 0} verified Google reviews)</span>
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 mt-0.5">
                    Verified PCFL Pest Control &amp; Fumigation Lab
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors"
              >
                View on Google <ExternalLink size={12} />
              </a>
              <a
                href={gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 text-xs font-bold px-3.5 py-2 rounded-xl transition-colors"
              >
                <MessageSquarePlus size={12} /> Write Review
              </a>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayReviews.map((t) => (
            <div
              key={t.id}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={15} className="text-yellow-400" fill="#facc15" />
                    ))}
                  </div>
                  {t.isLiveGoogle && (
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      Google
                    </span>
                  )}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                  &quot;{t.text}&quot;
                </p>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-gray-200/70">
                <div className="w-9 h-9 bg-green-700 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.name?.[0] || "C"}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-gray-900 text-sm truncate">{t.name}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-1 truncate">
                    <MapPin size={10} className="flex-shrink-0" />
                    {t.city}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trustpilot Strip Directly Below Google Reviews */}
        <div
          className="mt-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-green-50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          data-trustpilot-domain={settings.trustpilotDomain || "pcfl.in"}
          data-trustpilot-buid={settings.trustpilotBusinessUnitId || undefined}
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#00b67a] text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Star size={22} fill="currentColor" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-gray-900 text-base">Trustpilot</span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  {settings.trustpilotDomain || "pcfl.in"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Review PCFL Pest Control on Trustpilot — connected directly with our official domain.
              </p>
            </div>
          </div>
          <a
            href={trustpilotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#00b67a] hover:bg-[#009e6a] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm transition-colors flex-shrink-0"
          >
            Review Us on Trustpilot <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
