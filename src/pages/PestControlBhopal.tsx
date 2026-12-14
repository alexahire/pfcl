

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, MapPin, Star, Sparkles, ShieldAlert, Home, Droplets } from "lucide-react";
import { motion } from "framer-motion";
import ServicesSection from "@/components/ServicesSection";
import { pestServices, cleaningServices } from "../data/serviceSection";

export default function PestControlBhopal() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="bg-stone-50"
        >
            <Helmet>
                <title>Best Pest Control Service in Bhopal | Safe & Government Registered</title>
                <meta
                    name="description"
                    content="Government authorized pest control services in Bhopal, MP. Expert termite, mosquito, cockroach and rodent treatments tailored for lakeside properties. Call 7415200070."
                />
                <meta
                    name="keywords"
                    content="pest control bhopal, best pest control in bhopal, termite control arera colony, mosquito control bhopal, pest control mp nagar, fumigation bhopal"
                />
            </Helmet>

            {/* ── Header Section (Regal Teal Theme) ── */}
            <section className="relative py-20 bg-gradient-to-r from-teal-950 via-emerald-950 to-slate-950 text-white overflow-hidden">
                {/* Abstract lake ripple vectors / radial gradient */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl border-l-4 border-amber-400 pl-6 sm:pl-8 py-2">
                        <div className="inline-flex items-center gap-2 bg-white/10 text-amber-300 px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-xs">
                            <MapPin size={14} />
                            Serving Bhopal, Kolar & Mandideep
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 tracking-tight leading-none">
                            Elite Pest Management in <span className="text-emerald-400">Bhopal</span>
                        </h1>

                        <p className="text-teal-100/90 text-lg sm:text-xl mb-8 leading-relaxed">
                            Tailored environmental sanitization protecting the City of Lakes. We offer specialized defenses against moisture-driven pests, subterranean termites, and severe vector threats using highly targeted, government-approved chemical formulations.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="tel:7415200070"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-teal-950 px-8 py-4 rounded-lg font-black text-lg shadow-lg transition-all"
                            >
                                <Phone size={18} />
                                Connect With Expert: 7415200070
                            </a>
                            <a
                                href="https://wa.me/917415200070"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-teal-800/40 hover:bg-teal-800/60 border border-teal-600/50 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
                            >
                                WhatsApp Inspection Desk
                            </a>
                        </div>
                    </div>
                </div>
            </section>



            {/* Two Column Layout for Bhopal */}
            <section className="py-16 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div>
                                <h2 className="text-3xl font-black text-stone-900 mb-4">
                                    Understanding Bhopal's Unique Pest Challenges
                                </h2>
                                <div className="w-20 h-1 bg-orange-600 rounded-full mb-6" />
                            </div>

                            <div className="prose prose-stone max-w-none">
                                <p className="text-stone-700 leading-relaxed text-lg">
                                    Bhopal's identity as the <strong>City of Lakes</strong> brings specific pest control challenges.
                                    The high humidity levels around <strong>Shahpura Lake</strong> and <strong>Lower Lake</strong>
                                    create perfect breeding grounds for mosquitoes and moisture-seeking termites. Our
                                    <strong>lake-adjacent treatment protocols</strong> specifically target these environmental factors.
                                </p>

                                <p className="text-stone-700 leading-relaxed">
                                    From the narrow lanes of <strong>Peer Gate Area</strong> and <strong>Chowk Bazaar</strong>
                                    to modern apartments in <strong>Arera Colony</strong> and <strong>Shahpura</strong>,
                                    we understand Bhopal's architectural diversity. Our heritage building specialists use
                                    gentle, non-invasive methods suitable for Old City's historical structures while ensuring
                                    modern apartments get maximum protection.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 mt-8">
                                <div className="bg-white p-5 rounded-xl border-l-4 border-orange-500 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-2 flex items-center gap-2">
                                        <Droplets size={18} className="text-orange-600" />
                                        Moisture Control
                                    </h4>
                                    <p className="text-sm text-stone-600">
                                        Specialized dehumidifying treatments for lakeside homes in Koh-e-Fiza and Prempura.
                                    </p>
                                </div>
                                <div className="bg-white p-5 rounded-xl border-l-4 border-amber-500 shadow-sm">
                                    <h4 className="font-bold text-stone-900 mb-2 flex items-center gap-2">
                                        <Home size={18} className="text-amber-600" />
                                        Heritage Safe
                                    </h4>
                                    <p className="text-sm text-stone-600">
                                        Non-corrosive treatments for Taj-ul-Masajid vicinity and old city havelis.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 sticky top-8">
                                <h3 className="font-black text-stone-900 text-xl mb-4">Areas We Cover</h3>
                                <div className="space-y-3">
                                    {[
                                        "Arera Colony", "Shahpura", "BHEL", "Kolar Road",
                                        "Airport Road", "MP Nagar", "Peer Gate", "TT Nagar",
                                        "Hoshangabad Road", "Ayodhya Bypass", "Bittan Market", "Piplani"
                                    ].map((area) => (
                                        <div key={area} className="flex items-center gap-2 text-stone-700 text-sm">
                                            <MapPin size={14} className="text-orange-600" />
                                            {area}
                                        </div>
                                    ))}
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>








            {/* ── Local Info Section (Asymmetric Editorial Layout) ── */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12">

                        <div className="lg:w-2/3">
                            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm uppercase tracking-wider mb-2">
                                <Sparkles size={16} /> Specialized Local Expertise
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6 leading-snug">
                                Combatting Bhopal's High-Moisture <span className="underline decoration-emerald-500 decoration-4">Pest Challenges</span>
                            </h2>

                            <p className="text-slate-600 leading-relaxed mb-4 text-base sm:text-lg">
                                Bhopal’s unique topography—surrounded by expansive lakes and dense greenery—naturally invites high ambient moisture, creating prime breeding grounds for wood-boring bugs, heavy mosquito populations, and persistent rodents.
                            </p>

                            <p className="text-slate-600 leading-relaxed mb-6 text-base sm:text-lg">
                                <strong>PCFL Pest Control</strong> operates extensively across prominent institutional zones and administrative centers. From massive governmental infrastructure and VIP properties in <strong>Arera Colony</strong> to highly dense commercial networks in <strong>MP Nagar</strong> and residential corridors along <strong>Kolar Road</strong>, our pest eradication protocols are unmatched.
                            </p>

                            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100/80 mb-6">
                                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-base">
                                    <ShieldAlert className="text-emerald-700 shrink-0" size={18} /> Government-Authorized Standards
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Being fully vetted contractors on the GeM portal, our treatments strictly abide by health ministry safety indexes. We use highly potent, lab-tested compounds that are structurally lethal to infestations but remain completely non-toxic to your household staff, young children, and pets.
                                </p>
                            </div>
                        </div>

                        {/* Grid blocks specific to Bhopal */}
                        <div className="lg:w-1/3 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                            {[
                                { label: "VIP Corridors", title: "Arera & Kolar Residences", desc: "Odorless premium anti-termite shields." },
                                { label: "Commercial Hubs", title: "MP Nagar Offices", desc: "Discreet weekend extermination schedules." },
                                { label: "Industrial Base", title: "Govindpura & Mandideep", desc: "Heavy mechanical rodent baiting systems." },
                                { label: "Public Health", title: "Lakeside Fogging AMC", desc: "Comprehensive larval & vector suppression." },
                            ].map((bhopalSector, idx) => (
                                <div key={idx} className="bg-stone-50 p-5 rounded-xl border-l-4 border-emerald-600 shadow-xs">
                                    <span className="text-xs font-bold tracking-wider text-emerald-700 block uppercase">{bhopalSector.label}</span>
                                    <h4 className="font-bold text-slate-900 text-base mt-1">{bhopalSector.title}</h4>
                                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">{bhopalSector.desc}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Services Section Wrapper ── */}
            <div className="py-12 bg-gradient-to-b from-stone-100 to-stone-50">
                <ServicesSection
                    badgeText="Eradication Services"
                    title="Bhopal Pest Management Inventory"
                    subtitle="Tackling wood destruction, food storage contamination, and structural vectors:"
                    services={pestServices}
                    viewAllText="Review All Options"
                    viewAllLink="/services"
                />

                <div className="mt-12">
                    <ServicesSection
                        badgeText="Advanced Cleaning"
                        title="Institutional Hygiene & Deep Cleanings"
                        subtitle="Premium disinfection upgrades securing completely healthy breathing spaces:"
                        services={cleaningServices}
                        viewAllText="Review Disinfection Plans"
                        viewAllLink="/cleaning-services"
                    />
                </div>
            </div>

            {/* ── Testimonials (Bhopal Clients) ── */}
            <section className="py-16 bg-white border-t border-stone-200/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl mb-12">
                        <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest block mb-1">Authentic Experiences</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                            Verified Feedback from Bhopal
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { name: "Dr. Alok Verma", area: "Arera Colony", text: "Living near the water bodies makes subterranean termites a nightmare here. PCFL created a multi-year chemical barrier around our foundation. Superb work ethic and highly effective." },
                            { name: "Priya Nair", area: "Kolar Road", text: "Got an herbal gel treatment for our kitchen cabinets. Not a single roach seen since last summer. It's safe, didn't leave any weird chemical smells, and the technician was polite." },
                            { name: "Sunita Sharma", area: "MP Nagar Zone-1", text: "We manage an educational institute. Their team completed full-premises fumigation over a weekend without disrupting classes. Exceptional documentation provided for our compliance." },
                        ].map((review, idx) => (
                            <div key={idx} className="bg-stone-50 p-6 rounded-xl border border-stone-200/50 flex flex-col justify-between">
                                <div>
                                    <div className="flex gap-1 mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className="fill-emerald-600 text-emerald-600" />
                                        ))}
                                    </div>
                                    <p className="text-slate-700 text-sm italic leading-relaxed mb-6">"{review.text}"</p>
                                </div>

                                <div className="flex items-center gap-3 pt-3 border-t border-stone-200">
                                    <div className="w-9 h-9 bg-teal-900 rounded-full flex items-center justify-center text-amber-400 font-bold text-sm shrink-0">
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                                            <MapPin size={10} className="text-emerald-600" />
                                            {review.area}, Bhopal
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Pricing Section (Fixed Bug: Renders Price clearly) ── */}
            <section className="py-16 bg-teal-900/5 border-t border-b border-teal-900/10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Bhopal Extermination Tariffs</h2>
                        <p className="text-slate-600 text-sm sm:text-base">Affordable government-authorized pricing with zero hidden surcharges.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { service: "Residential General Treatment", price: "₹799", sub: "Standard base" },
                            { service: "Deep Termite Injection", price: "₹5.5", sub: "per sq.ft" },
                            { service: "Rodent Baiting Setup", price: "₹1,499", sub: "Complete cycle" },
                            { service: "Institutional AMC Agreements", price: "Custom", sub: "On-site Quote" },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-5 shadow-xs border border-teal-100 text-center flex flex-col justify-between">

                                <div className="text-slate-700 font-semibold text-xs mt-0 pt-2 border-t border-stone-100">{item.service}</div>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs text-slate-400 mt-6 text-center italic">
                        * Base estimates for residential apartments. Large commercial properties require customized site surveys. Taxes applicable.
                    </p>
                </div>
            </section>

            {/* ── CTA Section ── */}
            <section className="py-16 bg-gradient-to-br from-teal-950 via-emerald-950 to-slate-900 text-white text-center">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
                        Secure Your Free Site Audit Today
                    </h2>
                    <p className="text-teal-200 mb-8 max-w-xl mx-auto text-base">
                        Professional mobile dispatch covering Old Bhopal, New City zones, and industrial outposts. Guaranteed rapid solutions.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="tel:7415200070"
                            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-teal-950 px-8 py-4 rounded-lg font-black text-lg shadow-md transition-all"
                        >
                            <Phone size={18} />
                            Call Dispatch: 7415200070
                        </a>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 border-2 border-teal-600 hover:border-teal-500 bg-teal-900/40 hover:bg-teal-900/80 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
                        >
                            Request Digital Assessment
                        </Link>
                    </div>
                </div>
            </section>
        </motion.div>
    );
}