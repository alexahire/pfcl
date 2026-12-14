import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, Shield, Target, Eye } from "lucide-react";
import { motion } from "framer-motion";


const milestones = [
  { year: "2013", event: "Company founded in Dewas, Madhya Pradesh" },
  { year: "2016", event: "Expanded services to Indore & Bhopal" },
  { year: "2018", event: "Received Government Authorization for pest control" },
  { year: "2020", event: "Registered on GeM Portal as verified vendor" },
  { year: "2023", event: "Crossed 3000+ satisfied customers milestone" },
  { year: "2026", event: "5000+ customers served across 15+ MP cities" },
];

const team = [
  { name: "Ramesh Patidar", role: "Founder & Director", exp: "10+ Years" },
  { name: "Sunil Verma", role: "Operations Head", exp: "8+ Years" },
  { name: "Amit Sharma", role: "Senior Technician", exp: "8+ Years" },
  { name: "Deepak Yadav", role: "Field Supervisor", exp: "7+ Years" },
];

export default function About() {
  return (
    <><motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.4 }}
    >
      <Helmet>
        <title>About Us – PCFL Pest Control Company in Dewas | Government Authorized</title>
        <meta
          name="description"
          content="About PCFL Pest Control Service – Government authorized pest control company in Dewas, MP. GeM registered vendor with 10+ years experience serving Indore, Bhopal, Ujjain and nearby areas."
        />
        <meta
          name="keywords"
          content="pest control company dewas, government pest control contractor MP, termite treatment experts madhya pradesh, about pcfl pest control"
        />
      </Helmet>

      {/* Page Header */}
      <section
        className="py-16 text-white"
        style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Shield size={14} />
            Government Authorized Company
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">
            About Our Pest Control Company in Dewas
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            10+ years of trusted pest management service across Madhya Pradesh
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-5">
                Your Trusted <span className="text-green-700">Pest Control Partner</span> in Madhya Pradesh
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong>PCFL Pest Control Service Pvt. Ltd.</strong> is a government authorized and GeM portal
                registered pest control company headquartered in <strong>Dewas, Madhya Pradesh</strong>.
                Established with a mission to provide safe, effective and affordable pest management
                solutions, we have been serving residential, commercial and industrial clients across MP.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                As a <strong>government authorized pest control contractor</strong>, we maintain the highest
                standards of service quality using WHO-approved, lab-tested chemicals that are safe for
                humans, children and pets. Our team of <strong>certified technicians</strong> undergoes
                regular training to stay updated with the latest pest control techniques.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We proudly serve <strong>Dewas, Indore, Bhopal, Ujjain, Sehore</strong> and all nearby
                areas in Madhya Pradesh. With 5000+ satisfied customers and a 100% satisfaction guarantee,
                PCFL is the most trusted name in pest control in MP.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:7415200070"
                  className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg font-bold transition-colors shadow"
                >
                  <Phone size={16} />
                  Call 7415200070
                </a>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 px-5 py-3 rounded-lg font-bold transition-colors"
                >
                  Get Free Inspection
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {/* Registration Info */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <h3 className="font-black text-green-900 text-lg mb-4 flex items-center gap-2">
                  <Shield size={20} className="text-green-700" />
                  Official Registrations & Certifications
                </h3>
                <div className="space-y-3">
                  {[
                    "->Government Authorized Pest Control Company",
                    "->GeM Portal Registered Vendor (GeM-1-XXXXX)",
                    "->Registered with Madhya Pradesh Government",
                    "->Lab Tested & WHO Approved Chemicals",
                    "->Safe for Kids & Pets – Certified",
                  ].map((item) => (
                    <div key={item} className="text-green-800 font-medium text-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "10+", label: "Years Experience" },
                  { value: "5000+", label: "Happy Customers" },
                  { value: "15+", label: "Cities in MP" },
                  { value: "6+", label: "Services Offered" },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-4 shadow border border-gray-100 text-center">
                    <div className="text-3xl font-black text-green-700">{s.value}</div>
                    <div className="text-gray-600 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Target size={24} className="text-green-700" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide safe, effective and affordable pest control solutions to every home,
                office and industry in Madhya Pradesh. We are committed to using eco-friendly,
                lab-tested chemicals that protect people, pets and the environment while
                eliminating all pest infestations effectively.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow border border-gray-100">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                <Eye size={24} className="text-yellow-700" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the most trusted and leading pest control company in Madhya Pradesh,
                known for government-standard quality, transparent pricing and exceptional
                customer service. We aim to make every property in MP pest-free and safe for
                families and businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-gray-900 text-center mb-12">
            Our <span className="text-green-700">Journey</span>
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-green-200" />
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`flex items-center gap-6 mb-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div className="bg-white rounded-xl p-4 shadow border border-gray-100 inline-block">
                    <div className="text-green-700 font-black text-lg">{m.year}</div>
                    <div className="text-gray-700 text-sm">{m.event}</div>
                  </div>
                </div>
                <div className="w-4 h-4 bg-green-700 rounded-full z-10 flex-shrink-0 shadow-lg border-2 border-white" />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-3">
              Our <span className="text-green-700">Expert Team</span>
            </h2>
            <p className="text-gray-600">
              Trained & certified pest control professionals serving Madhya Pradesh
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 text-center shadow border border-gray-100">
                <div className="w-16 h-16 bg-green-700 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-black text-2xl">
                  {member.name[0]}
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-green-700 text-sm font-medium">{member.role}</p>
                <p className="text-gray-500 text-xs mt-1">Experience: {member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-white text-center"
        style={{ background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)" }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black mb-4">Ready to Get Rid of Pests?</h2>
          <p className="text-green-200 mb-8">
            Call us for a free inspection. Government authorized service. Same day available.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:7415200070"
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-900 px-8 py-4 rounded-xl font-black text-lg shadow-lg transition-all"
            >
              <Phone size={20} />
              Call 7415200070
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 border-2 border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              Free Inspection Form
            </Link>
          </div>
        </div>
      </section>
    </motion.div>

    </>
  );
}
