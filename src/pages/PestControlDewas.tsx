import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import ServicesSection from "@/components/ServicesSection";
import {
  pestServices,
  cleaningServices,
} from "../data/serviceSection";

export default function PestControlDewas() {
  return (
    <><motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.4 }}
    >
      <Helmet>
        <title>Pest Control Service in Dewas | Best & Affordable Pest Control Dewas MP</title>
        <meta
          name="description"
          content="Best pest control service in Dewas, Madhya Pradesh. Government authorized company. Termite control, cockroach control, rodent control & fumigation in Dewas. Call 7415200070."
        />
        <meta
          name="keywords"
          content="pest control dewas, best pest control in dewas, pest control service dewas MP, termite control dewas, cockroach control dewas, fumigation dewas"
        />
      </Helmet>

      {/* Header */}
      <section
        className="py-16 text-white"
        style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <MapPin size={14} />
              Dewas, Madhya Pradesh
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              Best Pest Control Service in{" "}
              <span className="text-yellow-400">Dewas</span>
            </h1>
            <p className="text-green-200 text-lg mb-6">
              Government authorized pest control company headquartered in Dewas. Professional termite
              control, cockroach control, rodent control & fumigation services for Dewas residents.
              Same day service available!
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:7415200070"
                className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-6 py-3 rounded-xl font-black shadow-lg transition-all"
              >
                <Phone size={18} />
                Call 7415200070
              </a>
              <a
                href="https://wa.me/917415200070"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-2 border-white/50 text-white hover:bg-white/10 px-6 py-3 rounded-xl font-bold transition-all"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Info */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-gray-900 mb-5">
            Pest Control Service in <span className="text-green-700">Dewas, MP</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            PCFL Pest Control is the leading and most trusted <strong>pest control company in Dewas</strong>.
            We are a government authorized company providing professional pest management services to homes,
            offices, industries and commercial establishments across Dewas city and nearby areas.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            With our headquarters in Dewas, we offer <strong>same-day pest control service in Dewas</strong>
            for all types of pest problems including termites, cockroaches, rats, mosquitoes, bedbugs and more.
            Our certified technicians are available 6 days a week and carry all equipment for on-site treatment.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            As a <strong>GeM portal registered vendor</strong> and <strong>government authorized pest control
              contractor in Madhya Pradesh</strong>, we maintain the highest quality standards. Our lab-tested
            chemicals are safe for your family, children and pets.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: "🏠", title: "Residential Pest Control Dewas", desc: "Homes, flats, bungalows & housing societies" },
              { icon: "🏢", title: "Commercial Pest Control Dewas", desc: "Offices, shops, restaurants & hotels" },
              { icon: "🏭", title: "Industrial Pest Control Dewas", desc: "Factories, warehouses & storage units" },
              { icon: "🏫", title: "Institutional Pest Control", desc: "Schools, hospitals & government buildings" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 bg-green-50 rounded-xl p-4 border border-green-100">
                <div>
                  <div className="font-bold text-gray-900 text-sm">{item.title}</div>
                  <div className="text-gray-600 text-xs">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div>
          {/* ── Section 1 : Pest Control ── */}
          <ServicesSection
            badgeText="Pest Control"
            title="Our Specialized Pest Management Services"
            subtitle="We provide comprehensive coverage for all types of infestations:"
            services={pestServices}
            viewAllText="View All Pest Services"
            viewAllLink="/services"
          />

          {/* ── Section 2 : Cleaning ── */}
          <ServicesSection
            badgeText="Cleaning Solutions"
            title="Custom and Professional Pest Services"
            subtitle="Choose from a variety of cleaning solutions for your home and office:"
            services={cleaningServices}
            viewAllText="Explore Cleaning Services"
            viewAllLink="/cleaning-services"
          />
        </div>
      </section>


      {/* Testimonials from Dewas */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-gray-900 text-center mb-10">
            What Dewas Customers Say
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: "Mahesh Chouhan", area: "Dewas", text: "Best pest control in Dewas! Got same day service. Cockroach problem solved within 24 hours. Very professional team." },
              { name: "Savita Patidar", area: "Dewas Nagar", text: "Termite treatment done perfectly. Government authorized company gives trust. Price also very reasonable. Highly recommended!" },
              { name: "Kishore Yadav", area: "Industrial Area Dewas", text: "We used their commercial pest control for our factory. Excellent service, proper documentation provided. Will continue with AMC." },
            ].map((review) => (
              <div key={review.name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="#facc15" className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm italic mb-4">"{review.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-green-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{review.name}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={10} />
                      {review.area}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-12 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-3">Pest Control Price in Dewas</h2>
          <p className="text-gray-600 mb-6">
            Affordable pest control services in <strong className="text-green-700">Affordable Price</strong>.
            Call for free inspection and exact quote.
          </p>
          <div className="grid sm:grid-cols-4 gap-4">
            {[
              { service: "General Pest Control", price: "₹799+" },
              { service: "Termite Treatment", price: "₹5/sq.ft" },
              { service: "Rodent Control", price: "₹1,499+" },
              { service: "Fumigation and many more", price: "Custom" },
            ].map((item) => (
              <div key={item.service} className="bg-white text-5xl rounded-xl p-4 shadow border border-green-100">
                <div className="text-gray-700 text-xs font-medium mt-1">{item.service}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4 italic">*Prices may vary based on property size & inspection. GST extra.</p>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-white text-center"
        style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black mb-4">
            Book Pest Control in Dewas Today!
          </h2>
          <p className="text-green-200 mb-8">
            Same day service available. Government authorized. Call or WhatsApp now!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:7415200070"
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-8 py-4 rounded-xl font-black text-lg shadow-lg transition-all"
            >
              <Phone size={20} />
              7415200070
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 border-2 border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              Free Inspection Form
            </Link>
          </div>
        </div>
      </section>    </motion.div>

    </>
  );
}
