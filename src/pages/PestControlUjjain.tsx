import { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
    Phone,
    MapPin,
    Star,
    Shield,
    Clock,
    CheckCircle,
    ArrowRight,
    ArrowLeft,
    ChevronRight,
    Bug,
    Rat,
    Home,
    Building2,
    Factory,
    Bed,
    Leaf,
    SprayCan,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─── TYPES ───
interface SliderService {
    id: number;
    title: string;
    description: string;
    image: string;
    icon: React.ReactNode;
}

interface GridService {
    id: number;
    title: string;
    description: string;
    image: string;
    icon: React.ReactNode;
    idealFor: string[];
}

interface Review {
    name: string;
    area: string;
    text: string;
    rating: number;
}

// ─── SLIDER DATA ───
const sliderServices: SliderService[] = [
    {
        id: 1,
        title: "Industrial Pest Control",
        description:
            "Preventing the pest before it becomes a big problem is smart business. PCFL Pest Control offers specialized services for factories, warehouses, and food processing units across Ujjain and nearby industrial zones. We provide complete eradication of insects, pests, mosquitoes and customized solutions that prevent future infestation with minimal downtime.",
        image: "/images/pests/industrial-pest-control.png",
        icon: <Factory size={28} />,
    },
    {
        id: 2,
        title: "Commercial Pest Control",
        description:
            "PCFL Pest Control is designed to treat current pest problems quickly and provide immediate pest control in Ujjain without inconveniencing your normal business operations. We serve restaurants, hotels, dharamshalas, shops, malls, and offices with FSSAI-compliant documentation and discreet, odorless treatments.",
        image: "/images/pests/commercial-pest-control.png",
        icon: <Building2 size={28} />,
    },
    {
        id: 3,
        title: "Residential Pest Control",
        description:
            "We believe in treating you the way we like to be treated. Our residential service in Ujjain includes industry-acclaimed procedures — Fumigation, prevention of ants and rodents, thermal fogging, gel treatment and herbal treatment. From ancient havelis to modern apartments, PCFL maintains its position as the best residential pest control in Ujjain.",
        image: "/images/pests/residential-pest-control.png",
        icon: <Home size={28} />,
    },
];

// ─── GRID SERVICES DATA ───
const gridServices: GridService[] = [
    {
        id: 1,
        title: "General Pest Control",
        description:
            "Our general pest control service targets cockroaches, ants, spiders, silverfish and other common household insects. Using lab-tested, odorless chemicals, we ensure complete elimination without any harm to your family or pets.",
        image: "/images/pests/general-pest.png",
        icon: <SprayCan size={24} />,
        idealFor: ["Homes", "Apartments", "Offices"],
    },
    {
        id: 2,
        title: "Termite Control Service",
        description:
            "Termites can destroy your property silently. Our anti-termite treatment includes both pre-construction and post-construction solutions. We use chemical barriers and baiting systems approved by government authorities to protect Ujjain's heritage structures.",
        image: "/images/pests/termite.png",
        icon: <Bug size={24} />,
        idealFor: ["Homes", "Buildings", "Temples", "Offices"],
    },
    {
        id: 3,
        title: "Rodent Control",
        description:
            "Rodents carry dangerous diseases and damage property, wiring, and stored grains. Our rodent control service uses safe trapping methods and rodenticides to eliminate rats and mice from your premises effectively and permanently.",
        image: "/images/pests/rodent.png",
        icon: <Rat size={24} />,
        idealFor: ["Homes", "Warehouses", "Restaurants", "Dharamshalas"],
    },
    {
        id: 4,
        title: "Cockroach Control",
        description:
            "Cockroaches spread germs and trigger allergies. Our cockroach control uses gel baiting + residual spray in cracks, kitchen areas and drains to remove hidden breeding sites and stop re-infestation completely.",
        image: "/images/pests/cockroach.png",
        icon: <Bug size={24} />,
        idealFor: ["Homes", "Restaurants", "Hotels", "Kitchens"],
    },
    {
        id: 5,
        title: "Ant Control",
        description:
            "Ant trails usually indicate a hidden nest. We identify the nesting area and use targeted gel baits and perimeter barrier treatment to stop ants at the source — especially important in Ujjain's sweet shops and temple prasad areas.",
        image: "/images/pests/ant.png",
        icon: <Bug size={24} />,
        idealFor: ["Homes", "Shops", "Temples", "Offices"],
    },
    {
        id: 6,
        title: "Bed Bug Control",
        description:
            "Bed bugs hide in mattresses, sofas, bed frames and wall cracks. We use a combination of deep inspection, targeted chemical/steam treatment and follow-up visits to break the life cycle — critical for Ujjain's dharamshalas and guest houses.",
        image: "/images/pests/bedbug.png",
        icon: <Bed size={24} />,
        idealFor: ["Homes", "Hostels", "Hotels", "Dharamshalas"],
    },
];

// ─── REVIEWS DATA ───
const reviews: Review[] = [
    {
        name: "Pandit Ramesh Sharma",
        area: "Mahakal Area, Ujjain",
        text: "They used herbal treatment for our temple premises. No chemical smell, completely safe for devotees. Very respectful and professional team. The termite problem in our 200-year-old structure was handled with extreme care. Har Har Mahadev!",
        rating: 5,
    },
    {
        name: "Sunita Joshi",
        area: "Freeganj, Ujjain",
        text: "Termites were destroying our old family home near Tower Chowk. PCFL team came the same day, inspected everything thoroughly, and saved our wooden doors and ancestral furniture. Very affordable rates. Grateful for their service!",
        rating: 5,
    },
    {
        name: "Vikram Singh",
        area: "Agar Road, Ujjain",
        text: "Running a dharamshala near Mahakal temple. Their AMC plan keeps our 50+ rooms pest-free throughout the year, even during Kumbh and Sawan season rush. Bed bug problem completely solved. Excellent long-term partner!",
        rating: 5,
    },
    {
        name: "Dr. Meena Patel",
        area: "Nanakheda, Ujjain",
        text: "I run a clinic and hygiene is paramount. PCFL provides monthly pest control with proper documentation. Their chemicals are odorless and safe for patients. Very professional, always on time. Best in Ujjain!",
        rating: 5,
    },
    {
        name: "Rajendra Yadav",
        area: "Maksi Road, Ujjain",
        text: "Cockroach and ant problem in our sweet shop was affecting business. PCFL used food-safe gel treatment and the results were visible within 2 days. No smell, no disruption to business. Highly recommend for food businesses!",
        rating: 5,
    },
    {
        name: "Anita Gupta",
        area: "Indore Road, Ujjain",
        text: "We had a severe rat problem in our warehouse. PCFL team sealed all entry points and placed safe traps. Within a week, the problem was completely gone. They also gave us prevention tips. Very knowledgeable team!",
        rating: 5,
    },
];

// ─── WHY CHOOSE US DATA ───
const whyChooseUs = [
    {
        icon: <Shield size={24} />,
        title: "Government Authorized",
        desc: "Licensed and GeM portal registered pest control contractor in Madhya Pradesh",
    },
    {
        icon: <Leaf size={24} />,
        title: "Herbal Options Available",
        desc: "Eco-friendly, chemical-free treatments perfect for temples and sensitive areas",
    },
    {
        icon: <Clock size={24} />,
        title: "Same Day Service",
        desc: "Emergency pest control available across Ujjain — call before 2 PM for same day visit",
    },
    {
        icon: <CheckCircle size={24} />,
        title: "Warranty & Follow-up",
        desc: "Free follow-up visits included. Complete satisfaction guarantee on all treatments",
    },
    {
        icon: <Star size={24} />,
        title: "1000+ Happy Customers",
        desc: "Trusted by homes, temples, dharamshalas and businesses across Ujjain since years",
    },
    {
        icon: <SprayCan size={24} />,
        title: "Safe Chemicals Only",
        desc: "WHO-approved, CPCB-compliant chemicals safe for children, elderly and pets",
    },
];

// ─── AREAS COVERED ───
const areasCovered = [
    "Freeganj",
    "Tower Chowk",
    "Nanakheda",
    "Mahakal Area",
    "Agar Road",
    "Indore Road",
    "Maksi Road",
    "Dewas Gate",
    "Neelganga",
    "Bharatpuri",
    "Subhash Nagar",
    "Vikram University Area",
    "Sethi Nagar",
    "Madhav Nagar",
    "Shipra River Belt",
];

// ─── FADE ANIMATION VARIANTS ───
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 },
    }),
};

const slideVariants = {
    enter: (dir: number) => ({
        x: dir > 0 ? 600 : -600,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (dir: number) => ({
        x: dir < 0 ? 600 : -600,
        opacity: 0,
    }),
};

// ══════════════════════════════════════════════
// COMPONENT
// ══════════════════════════════════════════════
export default function PestControlUjjain() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentSlide((prev) => (prev + 1) % sliderServices.length);
    }, []);

    const prevSlide = useCallback(() => {
        setDirection(-1);
        setCurrentSlide(
            (prev) => (prev - 1 + sliderServices.length) % sliderServices.length
        );
    }, []);

    // Auto-play
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [isPaused, nextSlide]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Helmet>
                <title>
                    Best Pest Control Service in Ujjain | Affordable & Trusted Pest
                    Control Ujjain MP
                </title>
                <meta
                    name="description"
                    content="Top-rated pest control service in Ujjain, Madhya Pradesh. Government authorized. Termite, cockroach, bed bug, rodent & ant control. Herbal options for temples. Same day service. Call 7415200070."
                />
                <meta
                    name="keywords"
                    content="pest control ujjain, best pest control in ujjain, pest control service ujjain MP, termite control ujjain, cockroach control ujjain, bed bug control ujjain, temple pest control ujjain, herbal pest control ujjain, rodent control ujjain, ant control ujjain, fumigation ujjain"
                />
                <link
                    rel="canonical"
                    href="https://www.pcflpestcontrol.com/pest-control-ujjain"
                />
                <meta
                    property="og:title"
                    content="Best Pest Control Service in Ujjain | PCFL Pest Control"
                />
                <meta
                    property="og:description"
                    content="Government authorized pest control in Ujjain. Termite, cockroach, bed bug & rodent control. Herbal options available. Call 7415200070."
                />
                <meta property="og:type" content="website" />
            </Helmet>

            {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
            <section className="relative py-20 lg:py-28 text-white overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-yellow-400/5 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-3xl" />
                <div className="absolute top-20 left-10 w-24 h-24 border border-yellow-400/20 rounded-full" />
                <div className="absolute bottom-10 right-20 w-16 h-16 border border-white/10 rounded-full" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                            >
                                <MapPin size={14} />
                                Ujjain, Madhya Pradesh
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight"
                            >
                                Pest Control
                                <br />
                                Service in{" "}
                                <span className="text-yellow-400 relative">
                                    Ujjain
                                    <svg
                                        className="absolute -bottom-2 left-0 w-full"
                                        viewBox="0 0 200 12"
                                        fill="none"
                                    >
                                        <path
                                            d="M2 8 C50 2, 150 2, 198 8"
                                            stroke="#facc15"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-green-200/90 text-lg mb-8 leading-relaxed max-w-xl"
                            >
                                The holy city of Mahakal deserves the purest protection. PCFL
                                Pest Control delivers government-authorized, eco-friendly pest
                                management for Ujjain's homes, temples, ashrams, dharamshalas
                                and businesses. Herbal options available!
                            </motion.p>

                            {/* Trust Badges */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap gap-3 mb-8"
                            >
                                {[
                                    {
                                        icon: <Shield size={13} />,
                                        label: "Govt. Authorized",
                                    },
                                    { icon: <Leaf size={13} />, label: "Herbal Options" },
                                    {
                                        icon: <Clock size={13} />,
                                        label: "Same Day Service",
                                    },
                                    {
                                        icon: <CheckCircle size={13} />,
                                        label: "1000+ Customers",
                                    },
                                ].map((b) => (
                                    <span
                                        key={b.label}
                                        className="flex items-center gap-1.5 text-xs font-medium bg-white/10 backdrop-blur-sm px-3 py-2 rounded-full border border-white/15"
                                    >
                                        {b.icon}
                                        {b.label}
                                    </span>
                                ))}
                            </motion.div>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="flex flex-wrap gap-3"
                            >
                                <a
                                    href="tel:7415200070"
                                    className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-7 py-3.5 rounded-xl font-black shadow-lg shadow-yellow-400/25 transition-all hover:scale-105 active:scale-95"
                                >
                                    <Phone size={18} />
                                    Call 7415200070
                                </a>
                                <a
                                    href="https://wa.me/917415200070"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 px-7 py-3.5 rounded-xl font-bold transition-all"
                                >
                                    💬 WhatsApp Now
                                </a>
                                <Link
                                    to="/contact"
                                    className="flex items-center gap-2 border-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10 px-7 py-3.5 rounded-xl font-bold transition-all"
                                >
                                    Free Inspection
                                    <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        </div>

                        {/* Right - Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="hidden lg:block"
                        >
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                                <div className="grid grid-cols-2 gap-6">
                                    {[
                                        { number: "1000+", label: "Customers Served" },
                                        { number: "15+", label: "Areas Covered" },
                                        { number: "4.8★", label: "Google Rating" },
                                        { number: "Same Day", label: "Service Available" },
                                    ].map((stat) => (
                                        <div key={stat.label} className="text-center p-4">
                                            <div className="text-3xl font-black text-yellow-400 mb-1">
                                                {stat.number}
                                            </div>
                                            <div className="text-sm text-green-200/80">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-6 border-t border-white/15 text-center">
                                    <p className="text-sm text-green-200/70 mb-2">
                                        Serving Ujjain Since Day One
                                    </p>
                                    <div className="flex justify-center gap-1">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <Star
                                                key={s}
                                                size={16}
                                                fill="#facc15"
                                                className="text-yellow-400"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          SERVICES SLIDER
      ════════════════════════════════════════ */}
            <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-14">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 rounded-full border border-emerald-400/20">
                            Pest Control
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                            Our Specialized Pest Management Services
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            We provide comprehensive coverage for all types of infestations
                            across Ujjain
                        </p>
                        <div className="mt-5 flex items-center justify-center gap-2">
                            <span className="w-12 h-1 rounded-full bg-yellow-400" />
                            <span className="w-3 h-3 rounded-full bg-yellow-400" />
                            <span className="w-12 h-1 rounded-full bg-yellow-400" />
                        </div>
                    </div>

                    {/* Slider */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 min-h-[420px] sm:min-h-[350px]">
                            <AnimatePresence initial={false} custom={direction} mode="wait">
                                <motion.div
                                    key={currentSlide}
                                    custom={direction}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    className="grid lg:grid-cols-2 gap-0"
                                >
                                    {/* Image Side */}
                                    <div className="relative h-64 lg:h-auto overflow-hidden">
                                        <img
                                            src={sliderServices[currentSlide].image}
                                            alt={sliderServices[currentSlide].title}
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/50 lg:block hidden" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent lg:hidden" />

                                        {/* Slide Number */}
                                        <div className="absolute top-6 left-6 w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400 text-green-900 text-lg font-black shadow-lg">
                                            {String(currentSlide + 1).padStart(2, "0")}
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                                        <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 mb-6 border border-emerald-500/30">
                                            {sliderServices[currentSlide].icon}
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">
                                            {sliderServices[currentSlide].title}
                                        </h3>

                                        <p className="text-slate-400 leading-relaxed mb-8 text-sm sm:text-base">
                                            {sliderServices[currentSlide].description}
                                        </p>

                                        <div>
                                            <Link
                                                to="/contact"
                                                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-6 py-3 rounded-xl font-black shadow-lg shadow-yellow-400/20 transition-all hover:scale-105 active:scale-95"
                                            >
                                                Book Now
                                                <ArrowRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center justify-between mt-6">
                            {/* Dots */}
                            <div className="flex gap-2">
                                {sliderServices.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            setDirection(i > currentSlide ? 1 : -1);
                                            setCurrentSlide(i);
                                        }}
                                        className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide
                                                ? "w-8 bg-yellow-400"
                                                : "w-2 bg-white/30 hover:bg-white/50"
                                            }`}
                                        aria-label={`Go to slide ${i + 1}`}
                                    />
                                ))}
                            </div>

                            {/* Arrows */}
                            <div className="flex gap-2">
                                <button
                                    onClick={prevSlide}
                                    className="w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
                                    aria-label="Previous slide"
                                >
                                    <ArrowLeft size={18} />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="w-11 h-11 flex items-center justify-center rounded-full bg-yellow-400 hover:bg-yellow-300 text-green-900 transition-all"
                                    aria-label="Next slide"
                                >
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          GRID SERVICES
      ════════════════════════════════════════ */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-14">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-green-700 uppercase bg-green-100 rounded-full border border-green-200">
                            What We Offer
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
                            Complete Pest Solutions in Ujjain
                        </h2>
                        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                            From residential homes to large industrial facilities, temples to
                            dharamshalas — we have the expertise to handle every pest challenge
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {gridServices.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                variants={fadeUp}
                                custom={index}
                                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-green-300 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                                    {/* Icon */}
                                    <div className="absolute bottom-4 left-4 w-11 h-11 flex items-center justify-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/30 group-hover:scale-110 transition-transform duration-300">
                                        {service.icon}
                                    </div>

                                    {/* Number */}
                                    <div className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold border border-white/30">
                                        {String(service.id).padStart(2, "0")}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                                        {service.description}
                                    </p>

                                    {/* Ideal For Tags */}
                                    <div className="mb-5">
                                        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                            Ideal for:
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {service.idealFor.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-200 font-medium"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                                        <Link
                                            to="/contact"
                                            className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-bold py-2.5 rounded-lg transition-colors"
                                        >
                                            Book Now
                                        </Link>
                                        <a
                                            href="tel:7415200070"
                                            className="flex-1 flex items-center justify-center gap-1.5 bg-yellow-400 hover:bg-yellow-300 text-green-900 text-sm font-bold py-2.5 rounded-lg transition-colors"
                                        >
                                            Get Quote
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* View All */}
                    <div className="mt-12 text-center">
                        <Link
                            to="/services"
                            className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl font-black shadow-lg shadow-green-700/20 transition-all hover:scale-105 active:scale-95"
                        >
                            View All Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          ABOUT / LOCAL INFO
      ════════════════════════════════════════ */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Left - Content */}
                        <div className="lg:col-span-3">
                            <motion.h2
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={0}
                                className="text-3xl font-black text-gray-900 mb-6"
                            >
                                Why Ujjain Trusts{" "}
                                <span className="text-green-700">PCFL Pest Control</span>
                            </motion.h2>

                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={1}
                                className="text-gray-600 leading-relaxed mb-4"
                            >
                                Ujjain — the city of Mahakal — has a unique blend of ancient
                                heritage structures, temples, and modern residential areas.{" "}
                                <strong>PCFL Pest Control</strong> offers specialized pest
                                management that respects the cultural sensitivity of this holy
                                city while providing effective pest elimination.
                            </motion.p>

                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={2}
                                className="text-gray-600 leading-relaxed mb-4"
                            >
                                Our Ujjain team covers all key localities and provides{" "}
                                <strong>herbal pest control options</strong> specifically
                                designed for temples, ashrams, food preparation areas, and homes
                                near the Shipra river where humidity attracts pests. We
                                understand Ujjain's unique pest patterns — from Kumbh season
                                surges to monsoon termite swarms.
                            </motion.p>

                            <motion.p
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={3}
                                className="text-gray-600 leading-relaxed mb-6"
                            >
                                With over <strong>1000+ successful treatments in Ujjain</strong>
                                , our AMC plans for dharamshalas and hotels ensure year-round
                                protection for Ujjain's thriving pilgrimage tourism industry. We
                                are <strong>GeM portal registered</strong> and serve government
                                institutions across the city.
                            </motion.p>

                            {/* Service Types Grid */}
                            <div className="grid sm:grid-cols-2 gap-3">
                                {[
                                    {
                                        icon: "🏠",
                                        title: "Residential Pest Control",
                                        desc: "Traditional homes, flats & modern apartments",
                                    },
                                    {
                                        icon: "🛕",
                                        title: "Temple & Ashram Pest Control",
                                        desc: "Eco-friendly herbal treatments for sacred spaces",
                                    },
                                    {
                                        icon: "🏨",
                                        title: "Hotel & Dharamshala",
                                        desc: "Hospitality pest management for tourism",
                                    },
                                    {
                                        icon: "🌿",
                                        title: "Herbal Pest Control",
                                        desc: "100% natural, chemical-free options available",
                                    },
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.title}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        variants={fadeUp}
                                        custom={i}
                                        className="flex items-start gap-3 bg-green-50 rounded-xl p-4 border border-green-100"
                                    >
                                        <span className="text-2xl">{item.icon}</span>
                                        <div>
                                            <div className="font-bold text-gray-900 text-sm">
                                                {item.title}
                                            </div>
                                            <div className="text-gray-600 text-xs">{item.desc}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Areas Covered */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            custom={0}
                            className="lg:col-span-2"
                        >
                            <div className="bg-gradient-to-br from-green-800 to-emerald-900 rounded-2xl p-8 text-white sticky top-8">
                                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                                    <MapPin size={20} className="text-yellow-400" />
                                    Areas We Cover in Ujjain
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {areasCovered.map((area) => (
                                        <span
                                            key={area}
                                            className="text-xs bg-white/10 border border-white/20 px-3 py-1.5 rounded-full font-medium"
                                        >
                                            {area}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-6 pt-6 border-t border-white/20">
                                    <p className="text-sm text-green-200/80 mb-4">
                                        Can't find your area? We likely cover it too!
                                    </p>
                                    <a
                                        href="tel:7415200070"
                                        className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 w-full py-3 rounded-xl font-black transition-all"
                                    >
                                        <Phone size={16} />
                                        Call & Check
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════════ */}
            <section className="py-16 bg-gradient-to-b from-green-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-black text-gray-900 mb-3">
                            Why Choose PCFL for Pest Control in Ujjain?
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Trusted by 1000+ customers across Ujjain. Here's what makes us
                            different.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyChooseUs.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={i}
                                className="flex items-start gap-4 bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-green-100 text-green-700">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════ */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-yellow-700 uppercase bg-yellow-100 rounded-full border border-yellow-200">
                            Testimonials
                        </span>
                        <h2 className="text-3xl font-black text-gray-900 mb-3">
                            What Ujjain Customers Say About Us
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Real reviews from real customers across Ujjain city
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviews.map((review, i) => (
                            <motion.div
                                key={review.name}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeUp}
                                custom={i}
                                className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
                            >
                                {/* Quote */}
                                <span className="absolute top-4 right-5 text-5xl text-green-100 font-serif leading-none select-none">
                                    "
                                </span>

                                {/* Stars */}
                                <div className="flex gap-0.5 mb-3">
                                    {Array.from({ length: review.rating }).map((_, s) => (
                                        <Star
                                            key={s}
                                            size={14}
                                            fill="#facc15"
                                            className="text-yellow-400"
                                        />
                                    ))}
                                </div>

                                <p className="text-gray-700 text-sm italic leading-relaxed mb-5 relative z-10">
                                    "{review.text}"
                                </p>

                                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                                    <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-sm">
                                            {review.name}
                                        </div>
                                        <div className="text-xs text-gray-500 flex items-center gap-1">
                                            <MapPin size={10} />
                                            {review.area}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
          FAQ SCHEMA (hidden but SEO)
      ════════════════════════════════════════ */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-black text-gray-900 mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-gray-500">
                            Common questions about pest control services in Ujjain
                        </p>
                    </div>

                    {[
                        {
                            q: "What is the cost of pest control in Ujjain?",
                            a: "Pest control in Ujjain starts from ₹699 for general treatment. The exact cost depends on property size, type of pest, and treatment required. We offer free inspection and quotation.",
                        },
                        {
                            q: "Do you provide herbal pest control in Ujjain?",
                            a: "Yes! We provide 100% herbal pest control options ideal for temples, ashrams, kitchens, and homes with children or pets. These treatments are completely chemical-free and safe.",
                        },
                        {
                            q: "How quickly can you come for pest control in Ujjain?",
                            a: "We offer same-day service in Ujjain. Call before 2 PM and our technician will visit the same day for inspection and treatment.",
                        },
                        {
                            q: "Is PCFL Pest Control government authorized?",
                            a: "Yes, PCFL Pest Control is fully government authorized and registered on the GeM (Government e-Marketplace) portal. We serve government offices, schools, and hospitals across Madhya Pradesh.",
                        },
                        {
                            q: "Which areas do you cover in Ujjain?",
                            a: "We cover all areas of Ujjain including Freeganj, Tower Chowk, Nanakheda, Mahakal Area, Agar Road, Indore Road, Maksi Road, Dewas Gate, and all surrounding localities.",
                        },
                        {
                            q: "Do you provide AMC for dharamshalas and hotels?",
                            a: "Yes, we offer Annual Maintenance Contracts (AMC) specifically designed for dharamshalas, hotels, and guest houses in Ujjain. This includes monthly visits and emergency support during peak seasons.",
                        },
                    ].map((faq, i) => (
                        <motion.details
                            key={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            custom={i}
                            className="group mb-3 bg-white rounded-xl border border-gray-200 overflow-hidden"
                        >
                            <summary className="flex items-center justify-between cursor-pointer p-5 font-bold text-gray-900 text-sm hover:bg-gray-50 transition-colors list-none">
                                <span className="flex items-center gap-3">
                                    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-green-100 text-green-700 text-xs font-black">
                                        Q
                                    </span>
                                    {faq.q}
                                </span>
                                <ChevronRight
                                    size={16}
                                    className="text-gray-400 transition-transform duration-300 group-open:rotate-90 flex-shrink-0 ml-2"
                                />
                            </summary>
                            <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                {faq.a}
                            </div>
                        </motion.details>
                    ))}
                </div>
            </section>

            {/* ════════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════════ */}
            <section className="relative py-20 text-white text-center overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
                <div className="absolute top-[-60px] left-[-60px] w-48 h-48 rounded-full bg-yellow-400/10 blur-2xl" />
                <div className="absolute bottom-[-60px] right-[-60px] w-56 h-56 rounded-full bg-emerald-500/10 blur-2xl" />

                <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={0}
                    >
                        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-yellow-400 uppercase bg-yellow-400/10 rounded-full border border-yellow-400/20">
                            Get Started Today
                        </span>
                    </motion.div>

                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={1}
                        className="text-3xl sm:text-4xl font-black mb-4"
                    >
                        Keep Ujjain Pest-Free & Pure!
                    </motion.h2>

                    <motion.p
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={2}
                        className="text-green-200/80 mb-10 text-lg"
                    >
                        Eco-friendly pest control for the holy city. Free inspection. Herbal
                        options available. Government authorized.
                    </motion.p>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={3}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <a
                            href="tel:7415200070"
                            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-8 py-4 rounded-xl font-black text-lg shadow-lg shadow-yellow-400/25 transition-all hover:scale-105 active:scale-95"
                        >
                            <Phone size={20} />
                            7415200070
                        </a>
                        <a
                            href="https://wa.me/917415200070"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 px-8 py-4 rounded-xl font-bold text-lg transition-all"
                        >
                            💬 WhatsApp
                        </a>
                        <Link
                            to="/contact"
                            className="flex items-center gap-2 border-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10 px-8 py-4 rounded-xl font-bold text-lg transition-all"
                        >
                            Free Inspection
                            <ArrowRight size={18} />
                        </Link>
                    </motion.div>

                    {/* Trust line */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        custom={4}
                        className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-green-200/60"
                    >
                        <span className="flex items-center gap-1.5">
                            <Shield size={14} /> Govt. Authorized
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Leaf size={14} /> Herbal Options
                        </span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle size={14} /> GeM Registered
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} /> Same Day Service
                        </span>
                    </motion.div>
                </div>
            </section>

            {/* ─── JSON-LD Schema ─── */}
            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "LocalBusiness",
                        name: "PCFL Pest Control - Ujjain",
                        description:
                            "Best pest control service in Ujjain, Madhya Pradesh. Government authorized. Termite, cockroach, bed bug, rodent & herbal pest control.",
                        telephone: "+917415200070",
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Ujjain",
                            addressRegion: "Madhya Pradesh",
                            addressCountry: "IN",
                        },
                        geo: {
                            "@type": "GeoCoordinates",
                            latitude: "23.1765",
                            longitude: "75.7885",
                        },
                        areaServed: "Ujjain",
                        priceRange: "₹₹",
                        aggregateRating: {
                            "@type": "AggregateRating",
                            ratingValue: "4.8",
                            reviewCount: "156",
                        },
                    })}
                </script>

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: [
                            {
                                "@type": "Question",
                                name: "What is the cost of pest control in Ujjain?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Pest control in Ujjain starts from ₹699 for general treatment. The exact cost depends on property size, type of pest, and treatment required.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "Do you provide herbal pest control in Ujjain?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Yes! We provide 100% herbal pest control options ideal for temples, ashrams, kitchens, and homes with children or pets.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "Is PCFL Pest Control government authorized?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Yes, PCFL Pest Control is fully government authorized and registered on the GeM portal.",
                                },
                            },
                        ],
                    })}
                </script>
            </Helmet>
        </motion.div>
    );
}