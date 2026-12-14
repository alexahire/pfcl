import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, MapPin, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import ServicesSection from "@/components/ServicesSection";
import { pestServices, cleaningServices } from "../data/serviceSection";

export default function PestControlIndore() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-50"
        >
            <Helmet>
                <title>Pest Control Service in Indore | Top Rated & Authorized Exterminators</title>
                <meta
                    name="description"
                    content="Premium pest control services in Indore. Protect your home and business in MP's commercial capital. Termite, cockroach, rodent & mosquito treatments. Call 7415200070."
                />
                <meta
                    name="keywords"
                    content="pest control indore, best pest control in indore, commercial pest control indore, termite treatment vijay nagar, cockroach control palasia, exterminator indore"
                />
            </Helmet>

            {/* ── Header Section (Corporate Royal yellow Theme) ── */}
            <section className="relative py-20 overflow-hidden bg-gradient-to-br from-green-900 via-green-900 to-green-950 text-white">
                {/* Subtle background grid pattern */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 px-4 py-1.5 rounded-md text-xs font-bold tracking-wider uppercase mb-6">
                            <MapPin size={14} className="animate-bounce" />
                            Serving Greater Indore & Pithampur
                        </div>

                        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                            Advanced Pest Control Solutions in <span className="text-amber-400 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-200">Indore</span>
                        </h1>

                        <p className="text-yellow-100 text-lg sm:text-xl mb-8 leading-relaxed font-light">
                            Aligning with India's cleanest city standards. We deliver industrial-grade, eco-friendly pest management for commercial hubs, IT parks, and premium residential townships across Indore. Guaranteed eradication with zero hassle.
                        </p>

                        <div className="flex flex-wrap gap-4 items-center">
                            <a
                                href="tel:7415200070"
                                className="flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-amber-400/20 transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <Phone size={20} className="fill-current" />
                                Call 7415200070
                            </a>
                            <a
                                href="https://wa.me/917415200070"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 border border-yellow-400/40 bg-yellow-500/10 backdrop-blur-sm hover:bg-yellow-500/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
                            >
                                Request Quick Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Local Info Section (Clean Modern Blocks) ── */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-12 items-center">

                        <div className="lg:col-span-7">
                            <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 block mb-2">Authorized Quality</span>
                            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-6">
                                Protecting Indore's High-Rises, Homes & <span className="text-yellow-600">Commercial Hubs</span>
                            </h2>

                            <p className="text-slate-600 leading-relaxed mb-4 text-base sm:text-lg">
                                As the financial powerhouse of Madhya Pradesh, Indore requires highly responsive, modern pest mitigation. <strong>PCFL Pest Control</strong> is deeply integrated into the local ecosystem, providing urgent treatments to premium residential corridors like <strong>Vijay Nagar, Nipania, and Palasia</strong>.
                            </p>

                            <p className="text-slate-600 leading-relaxed mb-6 text-base sm:text-lg">
                                From strict compliance services for food processing units around <strong>Sanwer Road</strong> and commercial spaces in the <strong>Super Corridor</strong>, to deep anti-termite piping installations in upcoming real estate, our GeM-registered experts provide unmatched technical excellence.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 pt-2">
                                {[
                                    { title: "Odorless Gel Treatments", desc: "Perfect for food joints & corporate pantries" },
                                    { title: "Pre/Post Construction", desc: "Advanced termite barriers for new developments" },
                                    { title: "Vector Management", desc: "Thermal fogging for large housing societies" },
                                    { title: "Audit-Ready Reports", desc: "Complete documentation for commercial clients" },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                        <CheckCircle2 className="text-yellow-600 shrink-0 mt-0.5" size={18} />
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                                            <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Visual Callout Box */}
                        <div className="lg:col-span-5 bg-gradient-to-br from-yellow-50 to-indigo-50 p-8 rounded-3xl border border-yellow-100/80 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <ShieldCheck className="text-yellow-600" /> Dedicated Indore Sectors
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { icon: "🏢", title: "Corporate & Tech Parks", desc: "Targeted sanitization without workflow disruption." },
                                    { icon: "🏪", title: "Hospitality & Retail", desc: "Keeping Chappan Dukan & malls pest-free." },
                                    { icon: "🏡", title: "Premium Townships", desc: "Child-safe chemical formulations for peace of mind." },
                                    { icon: "🏭", title: "Pithampur Industries", desc: "Heavy-duty rodent and warehouse pest control." },
                                ].map((sector) => (
                                    <div key={sector.title} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-xs transition-transform hover:scale-[1.01]">
                                        <div>
                                            <div className="font-bold text-slate-900 text-sm">{sector.title}</div>
                                            <div className="text-slate-500 text-xs mt-1">{sector.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Integrated Services Section ── */}
            <div className="py-8 bg-slate-50">
                <ServicesSection
                    badgeText="Extermination Solutions"
                    title="Targeted Pest Treatments for Indore Environments"
                    subtitle="Tackling everything from structural termites to fast-breeding urban pests:"
                    services={pestServices}
                    viewAllText="Explore All Extermination Plans"
                    viewAllLink="/services"
                />

                <div className="mt-12">
                    <ServicesSection
                        badgeText="Hygiene & Maintenance"
                        title="Deep Disinfection & Maintenance Services"
                        subtitle="Complementary deep hygiene solutions tailored for demanding properties:"
                        services={cleaningServices}
                        viewAllText="View Comprehensive Packages"
                        viewAllLink="/cleaning-services"
                    />
                </div>
            </div>

            {/* ── Testimonials (Indore Clients) ── */}
            <section className="py-16 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                            Trusted by Indore's Finest
                        </h2>
                        <p className="text-slate-500 mt-2 text-sm sm:text-base">Real reviews from our verifiable commercial and residential client base.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Rajesh Mehta", area: "Vijay Nagar", text: "Moving into our new duplex, we noticed severe termite activity. PCFL's drill-and-fill treatment was highly methodical. Absolute professionals." },
                            { name: "Anjali Deshmukh", area: "Palasia", text: "Running a cloud kitchen means zero tolerance for pests. Their monthly odorless gel treatment keeps our facility compliant and completely cockroach-free." },
                            { name: "Vikram Rathore", area: "Sanwer Road Ind. Area", text: "Excellent industrial pest management. The AMC service is highly accountable, and the emergency response time is top-tier. Highly advised for factories." },
                        ].map((review, idx) => (
                            <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-200/60 flex flex-col justify-between shadow-xs">
                                <div>
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <p className="text-slate-700 text-sm leading-relaxed mb-6">"{review.text}"</p>
                                </div>

                                <div className="flex items-center gap-3 pt-4 border-t border-slate-200/50">
                                    <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0">
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                                        <div className="text-xs text-yellow-600 font-medium flex items-center gap-1 mt-0.5">
                                            <MapPin size={12} />
                                            {review.area}, Indore
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            

            {/* ── CTA Section ── */}
            <section className="py-20 bg-gradient-to-r from-green-950 via-green-900 to-slate-900 text-white text-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-600/10 via-transparent to-transparent" />
                <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
                        Ready for a Pest-Free Facility?
                    </h2>
                    <p className="text-yellow-200 mb-8 text-base sm:text-lg max-w-xl mx-auto font-light">
                        Secure same-day dispatch anywhere in Indore Municipal limits. Government-accredited compounds only.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="tel:7415200070"
                            className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-4 rounded-xl font-black text-lg shadow-lg transition-all transform hover:scale-105"
                        >
                            <Phone size={20} className="fill-current" />
                            Book Inspection - 7415200070
                        </a>
                        <Link
                            to="/contact"
                            className="flex items-center gap-2 border border-white/30 bg-white/5 backdrop-blur-xs hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all"
                        >
                            Online Portal Booking
                        </Link>
                    </div>
                </div>
            </section>
        </motion.div>
    );
}