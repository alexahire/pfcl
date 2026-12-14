import { Helmet } from "react-helmet-async";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Shield,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Building2,
  User,
  Smartphone,
  AtSign,
  Navigation,
  Ruler,
  FileText,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const serviceOptions = [
  "General Pest Control",
  "Termite Control",
  "Rodent Control",
  "Mosquito Control",
  "Commercial Pest Control",
  "Fumigation Service",
  "Annual Maintenance Contract",
  "Other",
];

const propertyTypes = [
  "Home / Apartment",
  "Office / Commercial",
  "Warehouse / Industrial",
  "Restaurant / Hotel",
  "Hospital / School",
  "Other",
];

const contactCards = [
  {
    icon: Phone,
    title: "Call Us Now",
    subtitle: "7415200070",
    detail: "Mon–Sat: 8AM – 8PM",
    href: "tel:7415200070",
    gradient: "from-green-600 to-green-800",
    hoverGradient: "hover:from-green-700 hover:to-green-900",
  },
  {
    icon: null, // WhatsApp uses custom SVG
    isWhatsApp: true,
    title: "WhatsApp Chat",
    subtitle: "Instant Reply",
    detail: "Auto reply in 5 minutes",
    href: "https://wa.me/917415200070?text=Hello%20%F0%9F%91%8B%20I%20need%20pest%20control%20service.%20Please%20provide%20details%20for%20free%20inspection.",
    gradient: "from-green-500 to-emerald-600",
    hoverGradient: "hover:from-green-600 hover:to-emerald-700",
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "pcfl.pestcontrol@gmail.com",
    detail: "Response within 2 hours",
    href: "mailto:Pcfl.pestcontrol@gmail.com",
    gradient: "from-yellow-500 to-yellow-600",
    hoverGradient: "hover:from-yellow-600 hover:to-yellow-700",
    textDark: true,
  },
];

const serviceAreas = [
  "Dewas",
  "Indore",
  "Bhopal",
  "Ujjain",
  "Guna",
  "Sehore",
  "Hosangabad",
  "Shajapur",
  "Rajgarh",
  "Harda",
  "Raisen",
  "Vidisha",
  "All Nearby Cities",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    service: "",
    propertyType: "",
    areaSize: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Helmet>
          <title>
            Contact Us – Free Pest Inspection in Dewas, Indore & Bhopal | PCFL
            Pest Control
          </title>
          <meta
            name="description"
            content="Contact PCFL Pest Control for free pest inspection in Dewas, Indore & Bhopal. Call 7415200070, WhatsApp or fill our enquiry form. Same day service available."
          />
          <meta
            name="keywords"
            content="contact pest control dewas, pest control enquiry indore, free pest inspection bhopal, call pest control MP"
          />
        </Helmet>

        {/* ==================== HERO SECTION ==================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-950">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-600/5 rounded-full blur-3xl" />
          </div>

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23eab308' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm"
              >
                <MessageCircle size={16} />
                We Reply Within 30 Minutes
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight"
              >
                Get Your{" "}
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                  Free Inspection
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-green-100 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
              >
                Call, WhatsApp or fill the form below. Our expert team will
                reach out to you within 30 minutes!
              </motion.p>

              {/* Quick Contact Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
              >
                {contactCards.map((card) => (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.isWhatsApp ? "_blank" : undefined}
                    rel={card.isWhatsApp ? "noopener noreferrer" : undefined}
                    className={`group relative bg-gradient-to-br ${card.gradient} ${card.hoverGradient} rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden`}
                  >
                    {/* Glow effect */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all" />

                    <div className="relative">
                      <div
                        className={`w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                      >
                        {card.isWhatsApp ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="white"
                            className="w-6 h-6"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        ) : (
                          card.icon && (
                            <card.icon
                              size={22}
                              className={
                                card.textDark ? "text-green-900" : "text-white"
                              }
                            />
                          )
                        )}
                      </div>
                      <h3
                        className={`font-bold text-base mb-0.5 ${card.textDark ? "text-green-900" : "text-white"}`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`text-sm font-medium ${card.textDark ? "text-green-800" : "text-white/80"}`}
                      >
                        {card.subtitle}
                      </p>
                      <p
                        className={`text-xs mt-1 ${card.textDark ? "text-green-700" : "text-white/60"}`}
                      >
                        {card.detail}
                      </p>
                    </div>
                  </a>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg
              viewBox="0 0 1440 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 80L48 74.7C96 69.3 192 58.7 288 53.3C384 48 480 48 576 53.3C672 58.7 768 69.3 864 69.3C960 69.3 1056 58.7 1152 53.3C1248 48 1344 48 1392 48L1440 48V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z"
                fill="#f8fafc"
              />
            </svg>
          </div>
        </section>

        {/* ==================== MAIN CONTENT ==================== */}
        <section className="py-16 lg:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              {/* ===== LEFT SIDEBAR ===== */}
              <div className="lg:col-span-2 space-y-6">
                {/* Office Info Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-green-700 to-green-900 px-6 py-5">
                    <h2 className="text-xl font-black text-white flex items-center gap-2">
                      <Building2 size={20} className="text-yellow-300" />
                      Our Office
                    </h2>
                    <p className="text-green-200 text-sm mt-1">
                      Visit us or reach out anytime
                    </p>
                  </div>

                  {/* Info Items */}
                  <div className="p-6 space-y-5">
                    <div className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                        <MapPin size={18} className="text-green-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">
                          Address
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          57, Shreenath Residency, Gautam Nagar, Dewas, Madhya
                          Pradesh, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                        <Mail size={18} className="text-green-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">
                          Email
                        </h4>
                        <a
                          href="mailto:Pcfl.pestcontrol@gmail.com"
                          className="text-green-700 text-sm hover:underline font-medium"
                        >
                          pcfl.pestcontrol@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                        <Clock size={18} className="text-green-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">
                          Working Hours
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Mon – Sat: 8:00 AM – 8:00 PM
                        </p>
                        <p className="text-gray-400 text-xs mt-0.5">
                          Sunday: Emergency Only
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                        <Phone size={18} className="text-green-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">
                          Phone
                        </h4>
                        <a
                          href="tel:7415200070"
                          className="text-green-700 text-sm hover:underline font-bold"
                        >
                          7415200070
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Service Areas */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-3xl p-6 border border-green-200 shadow-sm"
                >
                  <h3 className="font-black text-green-900 mb-4 flex items-center gap-2 text-lg">
                    <Navigation size={18} className="text-yellow-600" />
                    Service Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="bg-white text-green-800 text-xs font-semibold px-3 py-2 rounded-xl border border-green-200 hover:bg-green-100 hover:border-green-300 transition-all cursor-default shadow-sm"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Google Map */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="rounded-3xl overflow-hidden shadow-lg border-2 border-green-100 hover:border-green-300 transition-colors"
                >
                  <div className="bg-gradient-to-r from-green-700 to-green-900 px-5 py-3 flex items-center gap-2">
                    <MapPin size={16} className="text-yellow-300" />
                    <span className="text-white text-sm font-bold">
                      Find Us on Google Maps
                    </span>
                  </div>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37897.476130643474!2d76.03141540686241!3d22.949500142012358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631960988b3d6f%3A0x48a3d011210ee383!2spest%20control%20and%20fumigation%20lab!5e0!3m2!1sen!2sus!4v1778407411166!5m2!1sen!2sus"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="PCFL Pest Control Dewas Location"
                  />
                </motion.div>


                {/* Trust Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                      <Shield size={20} className="text-yellow-600" />
                    </div>
                    <h3 className="font-black text-gray-900">Why Choose Us?</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "Government Authorized Service",
                      "WHO Approved Chemicals",
                      "Same Day Service Available",
                      "10+ Years of Experience",
                      "5,000+ Satisfied Customers",
                      "Free Pest Inspection",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-gray-700"
                      >
                        <CheckCircle
                          size={15}
                          className="text-green-600 flex-shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* ===== RIGHT: FORM ===== */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3"
              >
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                  {/* Form Header */}
                  <div className="bg-gradient-to-r from-green-700 via-green-800 to-green-900 px-8 py-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl" />
                    <div className="relative">
                      <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        <Sparkles size={12} />
                        Free Service
                      </div>
                      <h2 className="text-2xl font-black text-white">
                        Get Free Pest Inspection
                      </h2>
                      <p className="text-green-200 text-sm mt-1">
                        Fill the form below — We'll call you within 30 minutes!
                      </p>
                    </div>
                  </div>

                  <div className="p-8">
                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="text-center py-12"
                        >
                          {/* Success Animation */}
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 200,
                              damping: 15,
                            }}
                            className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg shadow-green-100"
                          >
                            <CheckCircle
                              size={48}
                              className="text-green-600"
                            />
                          </motion.div>

                          <h3 className="text-2xl font-black text-gray-900 mb-3">
                            Enquiry Submitted Successfully!
                          </h3>
                          <p className="text-gray-600 mb-2 max-w-sm mx-auto">
                            Thank you! Our team will contact you within 30
                            minutes.
                          </p>
                          <p className="text-green-700 font-semibold text-sm mb-8">
                            For instant response, call us:{" "}
                            <a href="tel:7415200070" className="underline">
                              7415200070
                            </a>
                          </p>

                          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <button
                              onClick={() => {
                                setSubmitted(false);
                                setForm({
                                  name: "",
                                  phone: "",
                                  email: "",
                                  city: "",
                                  service: "",
                                  propertyType: "",
                                  areaSize: "",
                                  message: "",
                                });
                              }}
                              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-800 text-white px-6 py-3 rounded-xl font-bold hover:from-green-700 hover:to-green-900 transition-all shadow-lg"
                            >
                              <Send size={16} />
                              Submit Another Enquiry
                            </button>
                            <a
                              href="tel:7415200070"
                              className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold hover:bg-green-50 transition-all"
                            >
                              <Phone size={16} />
                              Call Now
                            </a>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="form"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleSubmit}
                          className="space-y-5"
                        >
                          {/* Row 1: Name + Phone */}
                          <div className="grid sm:grid-cols-2 gap-5">
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <User size={14} className="text-green-600" />
                                Full Name{" "}
                                <span className="text-red-400">*</span>
                              </label>
                              <input
                                type="text"
                                name="name"
                                required
                                value={form.name}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("name")}
                                onBlur={() => setFocusedField(null)}
                                placeholder="Enter your name"
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${focusedField === "name"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                              />
                            </div>
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <Smartphone
                                  size={14}
                                  className="text-green-600"
                                />
                                Phone Number{" "}
                                <span className="text-red-400">*</span>
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                required
                                value={form.phone}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("phone")}
                                onBlur={() => setFocusedField(null)}
                                placeholder="10-digit mobile number"
                                pattern="[0-9]{10}"
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${focusedField === "phone"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                              />
                            </div>
                          </div>

                          {/* Row 2: Email + City */}
                          <div className="grid sm:grid-cols-2 gap-5">
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <AtSign size={14} className="text-green-600" />
                                Email{" "}
                                <span className="text-gray-400 font-normal text-xs">
                                  (Optional)
                                </span>
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("email")}
                                onBlur={() => setFocusedField(null)}
                                placeholder="your@email.com"
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${focusedField === "email"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                              />
                            </div>
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <MapPin size={14} className="text-green-600" />
                                City{" "}
                                <span className="text-red-400">*</span>
                              </label>
                              <input
                                type="text"
                                name="city"
                                required
                                value={form.city}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("city")}
                                onBlur={() => setFocusedField(null)}
                                placeholder="e.g. Dewas, Indore, Bhopal"
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${focusedField === "city"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                              />
                            </div>
                          </div>

                          {/* Row 3: Service + Property */}
                          <div className="grid sm:grid-cols-2 gap-5">
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <Shield size={14} className="text-green-600" />
                                Type of Service{" "}
                                <span className="text-red-400">*</span>
                              </label>
                              <select
                                name="service"
                                required
                                value={form.service}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("service")}
                                onBlur={() => setFocusedField(null)}
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none appearance-none bg-no-repeat bg-[right_12px_center] bg-[length:16px] ${focusedField === "service"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                                style={{
                                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                }}
                              >
                                <option value="">Select Service</option>
                                {serviceOptions.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="group">
                              <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                                <Building2
                                  size={14}
                                  className="text-green-600"
                                />
                                Property Type{" "}
                                <span className="text-red-400">*</span>
                              </label>
                              <select
                                name="propertyType"
                                required
                                value={form.propertyType}
                                onChange={handleChange}
                                onFocus={() => setFocusedField("propertyType")}
                                onBlur={() => setFocusedField(null)}
                                className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none appearance-none bg-no-repeat bg-[right_12px_center] bg-[length:16px] ${focusedField === "propertyType"
                                  ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                  : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                  }`}
                                style={{
                                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                }}
                              >
                                <option value="">Select Property Type</option>
                                {propertyTypes.map((p) => (
                                  <option key={p} value={p}>
                                    {p}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Row 4: Area Size */}
                          <div>
                            <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                              <Ruler size={14} className="text-green-600" />
                              Area Size (sq.ft){" "}
                              <span className="text-gray-400 font-normal text-xs">
                                (Optional)
                              </span>
                            </label>
                            <input
                              type="text"
                              name="areaSize"
                              value={form.areaSize}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("areaSize")}
                              onBlur={() => setFocusedField(null)}
                              placeholder="e.g. 1000 sq.ft"
                              className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none ${focusedField === "areaSize"
                                ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                }`}
                            />
                          </div>

                          {/* Row 5: Message */}
                          <div>
                            <label className="flex items-center gap-1.5 text-sm font-bold text-gray-700 mb-2">
                              <FileText size={14} className="text-green-600" />
                              Message / Additional Details
                            </label>
                            <textarea
                              name="message"
                              value={form.message}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("message")}
                              onBlur={() => setFocusedField(null)}
                              rows={4}
                              placeholder="Describe your pest problem in detail..."
                              className={`w-full border-2 rounded-xl px-4 py-3.5 text-sm transition-all duration-300 outline-none resize-none ${focusedField === "message"
                                ? "border-green-500 shadow-lg shadow-green-500/10 bg-green-50/30"
                                : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                                }`}
                            />
                          </div>

                          {/* Submit Button */}
                          <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: loading ? 1 : 1.01 }}
                            whileTap={{ scale: loading ? 1 : 0.98 }}
                            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 disabled:from-green-400 disabled:to-green-500 text-white py-4.5 rounded-xl font-black text-lg transition-all duration-300 shadow-xl shadow-green-700/20 hover:shadow-2xl hover:shadow-green-700/30 relative overflow-hidden group"
                          >
                            {/* Shimmer effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                            {loading ? (
                              <>
                                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Submitting...</span>
                              </>
                            ) : (
                              <>
                                <Send size={20} />
                                <span>Submit Free Inspection Request</span>
                                <ArrowRight
                                  size={18}
                                  className="group-hover:translate-x-1 transition-transform"
                                />
                              </>
                            )}
                          </motion.button>

                          {/* Security Note */}
                          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 pt-2">
                            <Shield size={12} />
                            <span>
                              Your information is 100% secure. We never spam or
                              share your data.
                            </span>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Quick Stats below form */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-3 gap-4 mt-6"
                >
                  {[
                    {
                      number: "30",
                      unit: "min",
                      label: "Response Time",
                      icon: Clock,
                    },
                    {
                      number: "5K+",
                      unit: "",
                      label: "Happy Clients",
                      icon: CheckCircle,
                    },
                    {
                      number: "10+",
                      unit: "yrs",
                      label: "Experience",
                      icon: Shield,
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white rounded-2xl p-5 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-3">
                        <stat.icon size={18} className="text-green-700" />
                      </div>
                      <div className="text-2xl font-black text-gray-900">
                        {stat.number}
                        <span className="text-green-600 text-sm font-bold">
                          {stat.unit}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 font-medium mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ==================== BOTTOM CTA ==================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-950 py-16">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 tracking-tight">
                Still Have Questions?{" "}
                <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                  Call Us Now!
                </span>
              </h2>
              <p className="text-green-200 mb-8 max-w-lg mx-auto">
                Our pest control experts are available Monday to Saturday, 8 AM
                to 8 PM. Get instant answers to all your questions.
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
                <a
                  href="https://wa.me/917415200070?text=Hello%20%F0%9F%91%8B%20I%20need%20pest%20control%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-yellow-300/60 text-yellow-200 hover:bg-yellow-400/10 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  WhatsApp Us
                  <ChevronRight size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
}

// import { Helmet } from "react-helmet-async";
// import { useState } from "react";
// import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
// import { motion } from "framer-motion";


// const serviceOptions = [
//   "General Pest Control",
//   "Termite Control",
//   "Rodent Control",
//   "Mosquito Control",
//   "Commercial Pest Control",
//   "Fumigation Service",
//   "Annual Maintenance Contract",
//   "Other",
// ];

// const propertyTypes = ["Home / Apartment", "Office / Commercial", "Warehouse / Industrial", "Restaurant / Hotel", "Hospital / School", "Other"];

// export default function Contact() {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     city: "",
//     service: "",
//     propertyType: "",
//     areaSize: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     // Simulate form submission
//     await new Promise((r) => setTimeout(r, 1500));
//     setLoading(false);
//     setSubmitted(true);
//   };

//   return (
//     <><motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -40 }}
//       transition={{ duration: 0.4 }}
//     >
//       <Helmet>
//         <title>Contact Us – Free Pest Inspection in Dewas, Indore & Bhopal | PCFL Pest Control</title>
//         <meta
//           name="description"
//           content="Contact PCFL Pest Control for free pest inspection in Dewas, Indore & Bhopal. Call 7415200070, WhatsApp or fill our enquiry form. Same day service available."
//         />
//         <meta
//           name="keywords"
//           content="contact pest control dewas, pest control enquiry indore, free pest inspection bhopal, call pest control MP"
//         />
//       </Helmet>

//       {/* Header */}
//       <section
//         className="py-16 text-white"
//         style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl sm:text-5xl font-black mb-4">
//             Contact Us for{" "}
//             <span className="text-yellow-400">Free Pest Inspection</span>
//           </h1>
//           <p className="text-green-200 text-lg max-w-xl mx-auto">
//             Call, WhatsApp or fill the form. Our team will contact you within 30 minutes!
//           </p>
//         </div>
//       </section>

//       {/* Contact Info + Form */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid lg:grid-cols-5 gap-10">
//             {/* Contact Info */}
//             <div className="lg:col-span-2 space-y-6">
//               <div>
//                 <h2 className="text-2xl font-black text-gray-900 mb-6">Get In Touch</h2>

//                 {/* Call */}
//                 <a
//                   href="tel:7415200070"
//                   className="flex items-center gap-4 bg-green-700 text-white rounded-2xl p-5 mb-4 hover:bg-green-800 transition-colors shadow-lg"
//                 >
//                   <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
//                     <Phone size={24} />
//                   </div>
//                   <div>
//                     <div className="font-black text-lg">Call Now</div>
//                     <div className="text-green-200 text-sm">7415200070</div>
//                     <div className="text-green-300 text-xs">Mon–Sat: 8AM – 8PM</div>
//                   </div>
//                 </a>

//                 {/* WhatsApp */}
//                 <a
//                   href="https://wa.me/917415200070?text=Hello%20%F0%9F%91%8B%20I%20need%20pest%20control%20service.%20Please%20provide%20details%20for%20free%20inspection."
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-4 rounded-2xl p-5 mb-4 hover:opacity-90 transition-opacity shadow-lg text-white"
//                   style={{ backgroundColor: "#25D366" }}
//                 >
//                   <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
//                     <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
//                       <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <div className="font-black text-lg">WhatsApp</div>
//                     <div className="text-green-100 text-sm">Click to Chat Instantly</div>
//                     <div className="text-green-200 text-xs">Auto reply in 5 minutes</div>
//                   </div>
//                 </a>

//                 {/* Email & Address */}
//                 <div className="bg-white rounded-2xl p-5 shadow border border-gray-100 space-y-4">
//                   <div className="flex items-start gap-3">
//                     <Mail size={18} className="text-green-700 flex-shrink-0 mt-0.5" />
//                     <div>
//                       <div className="font-bold text-gray-900 text-sm">Email</div>
//                       <a href="mailto:Pcfl.pestcontrol@gmail.com" className="text-green-700 text-sm hover:underline">
//                         pcfl.pestcontrol@gmail.com
//                       </a>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <MapPin size={18} className="text-green-700 flex-shrink-0 mt-0.5" />
//                     <div>
//                       <div className="font-bold text-gray-900 text-sm">Address</div>
//                       <div className="text-gray-600 text-sm">57, Shreenath Recidency Gautam Nagar, Dewas, Madhya Pradesh, India</div>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-3">
//                     <Clock size={18} className="text-green-700 flex-shrink-0 mt-0.5" />
//                     <div>
//                       <div className="font-bold text-gray-900 text-sm">Working Hours</div>
//                       <div className="text-gray-600 text-sm">Mon–Sat: 8:00 AM – 8:00 PM</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Service Areas */}
//               <div className="bg-green-50 rounded-2xl p-5 border border-green-200">
//                 <h3 className="font-black text-green-900 mb-3">📍 Service Areas</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {["Dewas", "Indore", "Bhopal", "Ujjain", "Guna", "Sehore", "Hosangabad", "Shajapur", "Rajgarh", "Harda", "Raisen", "Vidisha", " all nearby cities"].map((area) => (
//                     <span key={area} className="bg-white text-green-800 text-xs font-medium px-3 py-1.5 rounded-full border border-green-200">
//                       {area}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Google Map */}
//               <div className="rounded-2xl overflow-hidden shadow border border-gray-200">
//                 <iframe
//                   src="https://www.google.com/maps?q=pest+control+and+fumigation+lab,+57,+Shreenath+Residency,+Gautam+Nagar,+Dewas,+Madhya+Pradesh+455001&output=embed"
//                   width="100%"
//                   height="200"
//                   style={{ border: 0 }}
//                   allowFullScreen
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                   title="PCFL Pest Control Dewas Location"
//                 />
//               </div>
//             </div>

//             {/* Enquiry Form */}
//             <div className="lg:col-span-3">
//               <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
//                 {submitted ? (
//                   <div className="text-center py-12">
//                     <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
//                       <CheckCircle size={40} className="text-green-600" />
//                     </div>
//                     <h3 className="text-2xl font-black text-gray-900 mb-3">
//                       🎉 Enquiry Submitted Successfully!
//                     </h3>
//                     <p className="text-gray-600 mb-2">
//                       Thank you! Our team will contact you within 30 minutes.
//                     </p>
//                     <p className="text-green-700 font-semibold text-sm mb-6">
//                       For instant response, call us: <a href="tel:7415200070" className="underline">7415200070</a>
//                     </p>
//                     <button
//                       onClick={() => setSubmitted(false)}
//                       className="bg-green-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-800 transition-colors"
//                     >
//                       Submit Another Enquiry
//                     </button>
//                   </div>
//                 ) : (
//                   <>
//                     <h2 className="text-2xl font-black text-gray-900 mb-2">
//                       📩 Get Free Pest Inspection
//                     </h2>
//                     <p className="text-gray-600 text-sm mb-6">
//                       Fill the form below. We'll call you within 30 minutes!
//                     </p>

//                     <form onSubmit={handleSubmit} className="space-y-4">
//                       <div className="grid sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             Full Name *
//                           </label>
//                           <input
//                             type="text"
//                             name="name"
//                             required
//                             value={form.name}
//                             onChange={handleChange}
//                             placeholder="Your name"
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             Phone Number *
//                           </label>
//                           <input
//                             type="tel"
//                             name="phone"
//                             required
//                             value={form.phone}
//                             onChange={handleChange}
//                             placeholder="10-digit mobile number"
//                             pattern="[0-9]{10}"
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             Email (Optional)
//                           </label>
//                           <input
//                             type="email"
//                             name="email"
//                             value={form.email}
//                             onChange={handleChange}
//                             placeholder="your@email.com"
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             City *
//                           </label>
//                           <input
//                             type="text"
//                             name="city"
//                             required
//                             value={form.city}
//                             onChange={handleChange}
//                             placeholder="e.g. Dewas, Indore, Bhopal"
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid sm:grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             Type of Service *
//                           </label>
//                           <select
//                             name="service"
//                             required
//                             value={form.service}
//                             onChange={handleChange}
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors bg-white"
//                           >
//                             <option value="">Select Service</option>
//                             {serviceOptions.map((s) => (
//                               <option key={s} value={s}>{s}</option>
//                             ))}
//                           </select>
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-gray-700 mb-1">
//                             Property Type *
//                           </label>
//                           <select
//                             name="propertyType"
//                             required
//                             value={form.propertyType}
//                             onChange={handleChange}
//                             className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors bg-white"
//                           >
//                             <option value="">Select Property Type</option>
//                             {propertyTypes.map((p) => (
//                               <option key={p} value={p}>{p}</option>
//                             ))}
//                           </select>
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-1">
//                           Area Size (sq.ft) – Optional
//                         </label>
//                         <input
//                           type="text"
//                           name="areaSize"
//                           value={form.areaSize}
//                           onChange={handleChange}
//                           placeholder="e.g. 1000 sq.ft"
//                           className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-1">
//                           Message / Additional Details
//                         </label>
//                         <textarea
//                           name="message"
//                           value={form.message}
//                           onChange={handleChange}
//                           rows={3}
//                           placeholder="Describe your pest problem..."
//                           className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition-colors resize-none"
//                         />
//                       </div>

//                       <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white py-4 rounded-xl font-black text-lg transition-colors shadow-lg"
//                       >
//                         {loading ? (
//                           <>
//                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                             Submitting...
//                           </>
//                         ) : (
//                           <>
//                             <Send size={18} />
//                             Submit Free Inspection Request
//                           </>
//                         )}
//                       </button>

//                       <p className="text-xs text-gray-500 text-center">
//                         🔒 Your information is secure. We don't spam.
//                         By submitting, you agree to be contacted by our team.
//                       </p>
//                     </form>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>    </motion.div>

//     </>
//   );
// }
