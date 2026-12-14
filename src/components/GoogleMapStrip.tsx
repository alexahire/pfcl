import { MapPin, ExternalLink, Clock, Phone } from "lucide-react";
import { useCms } from "@/cms/CmsContext";

export default function GoogleMapStrip() {
  const { data } = useCms();
  const settings = data.siteSettings;
  const gmbUrl =
    settings.gmbProfileUrl || "https://maps.app.goo.gl/539QiZ4Hwnh4htSb9";
  const embedUrl =
    settings.googleMapEmbedUrl ||
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37897.476130643474!2d76.03141540686241!3d22.949500142012358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631960988b3d6f%3A0x48a3d011210ee383!2spest%20control%20and%20fumigation%20lab!5e0!3m2!1sen!2sus!4v1778407411166!5m2!1sen!2sus";

  return (
    <section className="bg-slate-50 border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl overflow-hidden shadow-md border border-green-100 grid lg:grid-cols-12">
          {/* Left Office Details */}
          <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between bg-gradient-to-br from-green-900 to-green-950 text-white">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 px-3.5 py-1 rounded-full text-xs font-bold mb-4">
                <MapPin size={13} />
                Verified Google Business Location
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mb-2 leading-tight">
                Pest Control &amp; Fumigation Lab
              </h2>
              <p className="text-green-200 text-sm leading-relaxed mb-6">
                Visit our registered head office or book doorstep pest control inspection across Madhya Pradesh &amp; Odisha.
              </p>

              <div className="space-y-3 text-sm text-green-100">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-yellow-400 flex-shrink-0" />
                  <span>Mon – Sun: 8:00 AM – 8:00 PM</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={16} className="text-yellow-400 flex-shrink-0" />
                  <a
                    href={`tel:${settings.phone}`}
                    className="font-bold text-yellow-400 hover:text-yellow-300"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-7">
              <a
                href={gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow transition-colors"
              >
                Open in Google Maps <ExternalLink size={14} />
              </a>
              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl border border-white/25 transition-colors"
              >
                <Phone size={14} /> Call Office
              </a>
            </div>
          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-7 min-h-[300px] sm:min-h-[340px] bg-gray-100">
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              className="w-full h-full min-h-[300px] sm:min-h-[340px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PCFL Pest Control and Fumigation Lab Google Map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
