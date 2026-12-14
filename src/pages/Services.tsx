import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, CheckCircle, ArrowRight, Shield, Clock, Award, ChevronDown, Sparkles, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ServicesSection1 } from "@/components/ServicesSection";
import { pestServices1 } from "@/data/serviceSection";

const services = [
  {
    icon: "/images/pests/general-pest.png",
    title: "General Pest Control",
    subtitle: "Cockroach, Ant & Insect Control in Dewas",
    desc: "Our general pest control service targets cockroaches, ants, spiders, silverfish and other common household insects. Using lab-tested, odorless chemicals, we ensure complete elimination without any harm to your family or pets.",
    benefits: [
      "Complete cockroach elimination",
      "Ant & spider control",
      "Safe for children & pets",
      "Odorless treatment",
      "3-month protection guarantee",
    ],
    process: ["Pre-inspection of property", "Gel & spray treatment", "Follow-up visit if needed"],
    price: "Starting ₹2/sq.ft",
    ideal: "Homes, Apartments, Offices",
    // Color tokens (kept for potential future use; styling uses green/yellow classes below)
    color: "from-green-600 to-green-800",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/termite.png",
    title: "Termite Control Service",
    subtitle: "Anti-Termite Treatment in Indore & Dewas",
    desc: "Termites can destroy your property silently. Our anti-termite treatment includes both pre-construction and post-construction solutions. We use chemical barriers and baiting systems approved by government authorities.",
    benefits: [
      "Pre & post construction treatment",
      "Chemical barrier method",
      "Baiting system available",
      "Long-lasting protection",
      "Free site inspection",
    ],
    process: ["Site inspection & assessment", "Drilling & chemical injection", "Surface spray treatment", "Monitoring & follow-up"],
    price: "Starting ₹8/sq.ft",
    ideal: "Homes, Buildings, Offices",
    color: "from-yellow-500 to-yellow-600",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/rodent.png",
    title: "Rodent Control",
    subtitle: "Rat & Mouse Control Service in Madhya Pradesh",
    desc: "Rodents carry dangerous diseases and damage property. Our rodent control service uses safe trapping methods and rodenticides to eliminate rats and mice from your premises effectively and permanently.",
    benefits: [
      "Complete rodent elimination",
      "Safe trapping methods",
      "Bait station placement",
      "Entry point sealing",
      "Hygienic disposal",
    ],
    process: ["Property survey for rodent activity", "Bait station installation", "Trapping & monitoring", "Entry point sealing"],
    price: "Contact for quote",
    ideal: "Homes, Warehouses, Restaurants",
    color: "from-green-700 to-green-900",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-800",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/cockroach.png",
    title: "Cockroach Control",
    subtitle: "Cockroach Treatment Service in Dewas, Indore & Bhopal",
    desc: "Cockroaches spread germs and trigger allergies. Our cockroach control uses gel baiting + residual spray in cracks, kitchen areas and drains to remove hidden breeding and stop re-infestation.",
    benefits: [
      "Gel baiting for deep nest elimination",
      "Kitchen & washroom focused treatment",
      "Odorless, low-toxicity chemicals",
      "Targets German & American cockroach",
      "Post-treatment prevention guidance",
    ],
    process: [
      "Inspection of kitchen, sink, drains & cracks",
      "Gel bait application in hotspots",
      "Residual spray in entry points & corners",
      "Follow-up visit (if required)",
    ],
    price: "Request quotation",
    ideal: "Homes, Restaurants, Hotels, Kitchens",
    color: "from-yellow-400 to-yellow-600",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/ant.png",
    title: "Ant Control",
    subtitle: "Black Ant & Red Ant Control in Madhya Pradesh",
    desc: "Ant trails usually indicate a hidden nest. We identify the nesting area and use targeted gel baits and perimeter barrier treatment to stop ants at the source.",
    benefits: [
      "Stops ant trails permanently",
      "Targets nest/queen for long-term control",
      "Indoor + outdoor perimeter protection",
      "Safe treatment options available",
      "Red ant & black ant control",
    ],
    process: [
      "Trail tracking & nest identification",
      "Gel baiting at activity points",
      "Perimeter spray/barrier application",
      "Entry point control recommendations",
    ],
    price: "Request quotation",
    ideal: "Homes, Apartments, Shops, Offices",
    color: "from-green-500 to-green-700",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/lizard.png",
    title: "Lizard Control",
    subtitle: "Lizard Repellent & Control Service in Dewas/Indore/Bhopal",
    desc: "Lizards often enter through gaps and survive where insects are available. Our lizard control includes repellents, trapping (as needed), and entry-point sealing guidance to reduce repeat visits.",
    benefits: [
      "Reduces lizard activity quickly",
      "Repellent + hotspot treatment",
      "Helps control insects that attract lizards",
      "Entry-gap identification & prevention tips",
      "Safe, clean and hygienic approach",
    ],
    process: [
      "Inspection of walls, ceilings, vents & corners",
      "Application of repellent in hotspots",
      "Trapping/removal support (if required)",
      "Prevention plan: gaps/mesh/sealing guidance",
    ],
    price: "Request quotation",
    ideal: "Homes, Offices, Shops, Clinics",
    color: "from-yellow-300 to-yellow-500",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/bedbug.png",
    title: "Bed Bug Control",
    subtitle: "Bed Bug Treatment for Homes & Hotels in MP",
    desc: "Bed bugs hide in mattresses, sofas, bed frames and wall cracks. We use a combination of deep inspection, targeted chemical/steam treatment and follow-up visits to break the life cycle.",
    benefits: [
      "Targets eggs + nymphs + adults",
      "Mattress/sofa & bed-frame focused treatment",
      "Crack & crevice treatment for hiding spots",
      "Follow-up visit recommended for full control",
      "Guidance on washing/heat-drying protocols",
    ],
    process: [
      "Detailed inspection of beds, sofas & panels",
      "Spot treatment + crack/crevice application",
      "Optional steam/heat support where applicable",
      "Follow-up visit to ensure complete control",
    ],
    price: "Request quotation",
    ideal: "Homes, Hostels, Hotels, PGs",
    color: "from-green-600 to-green-800",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/fly.png",
    title: "Housefly Control",
    subtitle: "Housefly Treatment & Prevention in Madhya Pradesh",
    desc: "Houseflies contaminate food and spread bacteria. Our housefly control focuses on breeding-source reduction and treatment using residual sprays, larvicidal support and trap solutions where needed.",
    benefits: [
      "Reduces flies and breeding effectively",
      "Breeding source identification support",
      "Residual spray for resting surfaces",
      "Trap/UV unit guidance for commercial sites",
      "Hygiene & prevention recommendations",
    ],
    process: [
      "Site inspection (bins, drains, damp areas)",
      "Residual spray on resting areas",
      "Larval control recommendations/treatment",
      "Optional trap placement guidance",
    ],
    price: "Request quotation",
    ideal: "Homes, Restaurants, Hotels, Shops",
    color: "from-yellow-500 to-yellow-700",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/woodborer.png",
    title: "Wood Borer Control",
    subtitle: "Wood Borer Treatment for Furniture & Woodwork in MP",
    desc: "Wood borers damage furniture from inside and leave fine powder. We treat affected wooden areas using injection and surface application to kill larvae and prevent further infestation.",
    benefits: [
      "Stops active wood borer infestation",
      "Injection method for deep penetration",
      "Protects furniture, doors & wooden frames",
      "Long-term prevention guidance",
      "Suitable for old & new furniture",
    ],
    process: [
      "Inspection of furniture/wooden structure",
      "Drilling & injection in affected sections",
      "Surface treatment and protective coating advice",
      "Monitoring and prevention guidance",
    ],
    price: "Request quotation",
    ideal: "Homes, Offices, Furniture, Woodwork",
    color: "from-green-500 to-green-700",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/silverfish.png",
    title: "Silverfish Control",
    subtitle: "Silverfish Treatment in Dewas, Indore & Nearby Cities",
    desc: "Silverfish damage books, paper, clothes and thrive in damp areas. Our treatment targets cracks, cupboards and damp corners using residual spray/dusting and moisture-control guidance.",
    benefits: [
      "Targets silverfish hiding spots",
      "Cupboard, wardrobe & book-shelf treatment",
      "Crack & crevice dusting support",
      "Moisture/dampness prevention tips",
      "Safe and effective indoor treatment",
    ],
    process: [
      "Inspection of damp corners & storage areas",
      "Crack/crevice treatment (spray/dusting)",
      "Wardrobe/cupboard hotspot application",
      "Prevention guidance (ventilation, damp control)",
    ],
    price: "Request quotation",
    ideal: "Homes, Libraries, Stores, Offices",
    color: "from-yellow-400 to-yellow-600",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/carpetbeetle.png",
    title: "Carpet Beetle Control",
    subtitle: "Carpet & Upholstery Pest Treatment in Madhya Pradesh",
    desc: "Carpet beetles damage fabrics, carpets and stored clothes. We treat edges, corners, under furniture and storage areas to remove larvae and prevent repeat infestation.",
    benefits: [
      "Eliminates larvae that damage fabrics",
      "Carpet edge & sofa/curtain treatment",
      "Targets hidden corners & under-furniture areas",
      "Advice for cleaning & storage prevention",
      "Suitable for homes and hotels",
    ],
    process: [
      "Inspection of carpets, rugs, sofas & closets",
      "Targeted residual treatment on edges/corners",
      "Hotspot treatment in storage areas",
      "Prevention plan (vacuuming & fabric storage)",
    ],
    price: "Request quotation",
    ideal: "Homes, Hotels, Furnished Apartments",
    color: "from-green-700 to-green-900",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-800",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/mosquito.png",
    title: "Mosquito Control",
    subtitle: "Mosquito Fogging Service in MP",
    desc: "Protect your family from dengue, malaria and chikungunya. Our mosquito control service includes outdoor fogging, larvicidal treatment and misting systems for long-term mosquito prevention.",
    benefits: [
      "Dengue & malaria prevention",
      "Outdoor fogging treatment",
      "Larvicidal treatment",
      "Misting system available",
      "Monthly AMC plans",
    ],
    process: ["Area survey & assessment", "Larvicidal treatment in water bodies", "Adult mosquito fogging", "Residual spray treatment"],
    price: "Starting ₹1,500",
    ideal: "Homes, Colonies, Gardens",
    color: "from-yellow-500 to-yellow-700",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
  {
    icon: "/images/pests/commercial.png",
    title: "Commercial Pest Control",
    subtitle: "Industrial & Office Pest Management in MP",
    desc: "We provide specialized pest control services for commercial establishments including offices, hospitals, schools, hotels, restaurants and factories. Our commercial pest management plans ensure compliance with health and safety standards.",
    benefits: [
      "FSSAI compliant for food industries",
      "Hospital-grade chemicals",
      "Flexible scheduling",
      "Annual maintenance contracts",
      "Documentation & certification",
    ],
    process: ["Risk assessment audit", "Custom treatment plan", "Scheduled treatments", "Reports & documentation"],
    price: "Custom pricing based on area",
    ideal: "Offices, Hotels, Hospitals, Schools",
    color: "from-green-600 to-green-800",
    lightColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    badgeColor: "bg-green-100 text-green-800",
  },
  {
    icon: "/images/pests/fumigation.png",
    title: "Fumigation Services",
    subtitle: "Warehouse & Industrial Fumigation in MP",
    desc: "Our fumigation services are designed for warehouses, storage facilities, grain stores and industrial units. We use phosphine gas fumigation and heat treatment methods to eliminate all stored product pests.",
    benefits: [
      "Phosphine gas fumigation",
      "Grain store protection",
      "Temperature treatment available",
      "Export quality certification",
      "Government approved method",
    ],
    process: ["Pre-fumigation inspection", "Site preparation & sealing", "Gas application & monitoring", "Aeration & safety clearance", "Post-fumigation report"],
    price: "Contact for site-specific quote",
    ideal: "Warehouses, Grain Stores, Industries",
    color: "from-yellow-600 to-yellow-800",
    lightColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    badgeColor: "bg-yellow-100 text-yellow-800",
  },
];

const faqs = [
  {
    q: "How long does pest control treatment take?",
    a: "Treatment time depends on the property size and type of pest. Generally, a standard home treatment takes 1–3 hours.",
  },
  {
    q: "Are your chemicals safe for children and pets?",
    a: "Yes! We use only lab-tested, WHO-approved chemicals that are completely safe for children and pets after drying (2–4 hours).",
  },
  {
    q: "Do you provide service in Indore and Bhopal?",
    a: "Yes! We serve Dewas, Indore, Bhopal, Ujjain, Sehore and all nearby Madhya Pradesh cities.",
  },
  {
    q: "Do you offer Annual Maintenance Contracts (AMC)?",
    a: "Yes! We offer AMC plans for homes, offices and commercial establishments with quarterly/monthly treatments.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function FAQItem({ faq, index }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-100 hover:border-green-300 hover:shadow-lg transition-all duration-300 text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {index + 1}
          </div>
          <h3 className="font-bold text-gray-900 text-lg pr-4">{faq.q}</h3>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 ml-14">
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ServiceCard({ service }: any) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      whileInView="visible"
      initial="hidden"
      viewport={{ once: true, margin: "-50px" }}
      className="group"
    >
      <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-green-200 shadow-sm hover:shadow-2xl transition-all duration-500">
        {/* Green + Yellow accent bar */}

        <div className="p-6 lg:p-10">
          {/* ==================== TOP SECTION: LARGE IMAGE + INFO ==================== */}
          <div className="flex flex-col lg:flex-row gap-8 mb-6">
            {/* ===== LARGE IMAGE AREA ===== */}
            <div className="relative flex-shrink-0 w-full lg:w-72 h-56 sm:h-64 lg:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-green-50 via-green-100/50 to-yellow-50 border-2 border-green-100 group-hover:border-green-300 transition-all duration-500">
              {/* Decorative corner blobs */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-300/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-green-400/20 rounded-full blur-2xl" />

              {/* Image */}
              <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-8">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-full h-full max-w-[200px] max-h-[200px] object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              {/* Price Badge on image */}
              {/* {service.price && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-green-600 to-green-800 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg">
                  {service.price}
                </div>
              )} */}
            </div>

            {/* ===== TEXT CONTENT ===== */}
            <div className="flex-1 min-w-0">
              {/* Title + Subtitle */}
              <div className="mb-4">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                  {service.title}
                </h2>
                {/* <p className="text-green-700 font-semibold text-sm flex items-center gap-1.5">
                  <MapPin size={14} />
                  {service.subtitle}
                </p> */}
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-5 text-[15px]">
                {service.desc}
              </p>

              {/* Ideal For Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ideal for:
                </span>
                {service.ideal.split(", ").map((item: any) => (
                  <span
                    key={item}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-green-50 border border-green-200 text-green-800 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="tel:7415200070"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-green-700/30 hover:-translate-y-0.5"
                >
                  <Phone size={15} />
                  Book Now
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-50 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300"
                >
                  Get Quote
                  <ArrowRight size={15} />
                </Link>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="ml-auto inline-flex items-center gap-1.5 text-gray-500 hover:text-green-700 text-sm font-semibold transition-colors"
                >
                  {expanded ? "Show Less" : "View Details"}
                  <motion.div
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </button>
              </div>
            </div>
          </div>

          {/* ==================== EXPANDABLE DETAILS ==================== */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                  {/* Benefits */}
                  <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                    <h3 className="font-extrabold text-gray-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Sparkles size={16} className="text-green-700" />
                      Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {service.benefits.map((b: any) => (
                        <li key={b} className="flex items-start gap-3 text-sm text-gray-700">
                          <CheckCircle
                            size={16}
                            className="text-green-700 flex-shrink-0 mt-0.5"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Process */}
                  <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-100">
                    <h3 className="font-extrabold text-gray-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Clock size={16} className="text-yellow-700" />
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step: string, idx: number) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm text-gray-700"
                        >
                          <span className="w-7 h-7 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                            {idx + 1}
                          </span>
                          <span className="pt-0.5">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Helmet>
          <title>Pest Control Services in Dewas, Indore & Bhopal | PCFL Pest Control MP</title>
          <meta
            name="description"
            content="Complete pest control services in Madhya Pradesh – Termite control, cockroach control, rodent control, mosquito control, fumigation & commercial pest management. Government approved. Call 7415200070."
          />
          <meta
            name="keywords"
            content="pest control services dewas, termite control indore, rodent control bhopal, mosquito control MP, fumigation service madhya pradesh, commercial pest control"
          />
        </Helmet>

        {/* ==================== HERO SECTION (Green + Yellow Theme) ==================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-950">
          {/* Animated background elements (green + yellow accents) */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-600/5 rounded-full blur-3xl" />
          </div>

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23eab308' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm"
              >
                <Shield size={16} />
                Government Authorized Pest Management
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 tracking-tight"
              >
                Professional Pest Control
                <br />
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                  Services in MP
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-green-100 text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
              >
                Trusted by 1000+ homes & businesses across Dewas, Indore, Bhopal
                and all Madhya Pradesh cities.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <a
                  href="tel:7415200070"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-green-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-yellow-500/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-900/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  Call Now – 7415200070
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-yellow-300/60 text-yellow-200 hover:bg-yellow-400/10 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  Free Inspection
                  <ArrowRight size={18} />
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-6 mt-14"
              >
                {[
                  { icon: Shield, text: "Govt. Approved" },
                  { icon: Award, text: "10+ Years Experience" },
                  { icon: Star, text: "4.9★ Rated" },
                  { icon: Clock, text: "Same Day Service" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 text-green-200 text-sm"
                  >
                    <item.icon size={16} className="text-yellow-300" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

        </section>

        <section>
          <ServicesSection1
            badgeText="Pest Control"
            title="Our Specialized Pest Management Services"
            subtitle="We provide comprehensive coverage for all types of infestations:"
            services={pestServices1}
            viewAllText="View All Pest Services"
            viewAllLink="/services"
          />
        </section>

        {/* ==================== SERVICES SECTION ==================== */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-bold mb-4 border border-green-200">
                <Sparkles size={14} />
                What We Offer
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Complete Pest Solutions
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto text-lg">
                From residential homes to large industrial facilities, we have the expertise to handle every pest challenge.
              </p>
            </motion.div>

            {/* Service Cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6"
            >
              {services.map((service, i) => (
                <ServiceCard key={service.title} service={service} index={i} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* ==================== FAQ SECTION ==================== */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold mb-4 border border-yellow-200">
                <CheckCircle size={14} />
                Got Questions?
              </span>
              <h2 className="text-3xl lg:text-5xl font-black text-gray-900 tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto">
                Everything you need to know about our pest control services.
              </p>
            </motion.div>

            {/* FAQ Items */}
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FAQItem key={faq.q} faq={faq} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CTA SECTION (Green + Yellow) ==================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-950 py-24">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-8 backdrop-blur-sm">
                <Shield size={16} />
                100% Satisfaction Guaranteed
              </div>

              <h2 className="text-3xl lg:text-5xl font-black text-white mb-6 tracking-tight">
                Get a Free Pest
                <br />
                <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                  Inspection Today!
                </span>
              </h2>

              <p className="text-green-100 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
                Government authorized service. Lab-tested chemicals. Same day
                service available in Dewas, Indore & Bhopal.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:7415200070"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-green-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-yellow-500/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-900/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  7415200070
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-yellow-300/60 text-yellow-200 hover:bg-yellow-400/10 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  Enquiry Form
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
                {["WHO Approved Chemicals", "Same Day Service", "5000+ Happy Clients"].map(
                  (text) => (
                    <div
                      key={text}
                      className="flex items-center gap-2 text-green-200 text-sm"
                    >
                      <CheckCircle size={14} className="text-yellow-300" />
                      <span>{text}</span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
}

