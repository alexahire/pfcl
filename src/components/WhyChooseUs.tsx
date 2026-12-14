import {
  ShieldCheck,
  Leaf,
  Clock,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { CmsStat, CmsWhyFeature } from "@/cms/types";

interface WhyChooseUsProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  imageTitle?: string;
  imageSubtitle?: string;
  yearsBadge?: string;
  features?: CmsWhyFeature[];
  stats?: CmsStat[];
}

function renderFeatureIcon(iconName?: string) {
  switch (iconName) {
    case "leaf":
      return <Leaf size={28} />;
    case "clock":
      return <Clock size={28} />;
    case "badge":
      return <BadgeCheck size={28} />;
    default:
      return <ShieldCheck size={28} />;
  }
}

const defaultFeatures: CmsWhyFeature[] = [
  {
    iconName: "shield",
    title: "Licensed & Certified",
    description:
      "Our team consists of government-licensed and fully certified pest control professionals you can trust.",
  },
  {
    iconName: "leaf",
    title: "Eco-Friendly Solutions",
    description:
      "We use environmentally safe and WHO-approved chemicals that are harmless to your family and pets.",
  },
  {
    iconName: "clock",
    title: "24/7 Emergency Service",
    description:
      "Pest emergencies don't wait — and neither do we. Get rapid response any time, day or night.",
  },
  {
    iconName: "badge",
    title: "Satisfaction Guaranteed",
    description:
      "We stand behind our work with a 100% satisfaction guarantee and free follow-up inspections.",
  },
];

const defaultStats: CmsStat[] = [
  { value: "10+", label: "Years Experience" },
  { value: "5000+", label: "Happy Customers" },
  { value: "30+", label: "Expert Technicians" },
  { value: "100%", label: "Satisfaction Rate" },
];

const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  badge = "Why Choose Us",
  title = "Why We Are The Best Choice",
  subtitle = "With years of expertise and thousands of satisfied customers, we deliver pest control solutions that are safe, effective, and long-lasting.",
  image = "/images/whyUs.png",
  imageTitle = "Trusted by 1000+ Families",
  imageSubtitle = "Professional pest control with guaranteed results and eco-friendly methods.",
  yearsBadge = "10+",
  features = defaultFeatures,
  stats = defaultStats,
}) => {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-20">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-green-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800">
            <ShieldCheck size={14} />
            {badge}
          </div>
          <h2 className="mb-4 text-3xl font-black text-gray-900 sm:text-4xl lg:text-5xl">
            {title.includes("Best Choice") ? (
              <>
                {title.replace("Best Choice", "")}{" "}
                <span className="text-green-700">Best Choice</span>
              </>
            ) : (
              title
            )}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">{subtitle}</p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-green-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700 transition-colors group-hover:bg-green-700 group-hover:text-white">
                  {renderFeatureIcon(feature.iconName)}
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={image || "/images/whyUs.png"}
                alt="Professional pest control technician"
                className="h-[500px] w-full object-cover object-center p-1"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {imageTitle}
                </h3>
                <p className="mb-5 text-green-100">{imageSubtitle}</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-green-700 shadow-lg transition-all hover:bg-green-200 hover:gap-3"
                >
                  Get Free Inspection
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="absolute -right-4 -top-4 z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-green-700 text-white shadow-xl ring-4 ring-white sm:-right-6 sm:-top-6">
              <span className="text-2xl font-black leading-none">{yearsBadge}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wide">
                Years
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-green-100 bg-white p-6 shadow-lg sm:p-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center ${
                index !== stats.length - 1
                  ? "border-b border-gray-100 pb-4 md:border-b-0 md:border-r md:pb-0"
                  : ""
              }`}
            >
              <p className="text-3xl font-black text-green-700 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
