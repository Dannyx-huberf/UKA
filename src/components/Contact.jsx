import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const WHATSAPP_NUMBER = "2348109333969";

const contactInfo = [
  {
    label: "Email",
    value: "info@ukaenergyglobal.com",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+234 (0) 800 000 0000",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Lagos / Port Harcourt, Nigeria",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useScrollReveal({ threshold: 0.1 });

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello UKA Energy Global Resources Limited,

I would like to make an enquiry regarding your services.

Name: ${form.name}
Email: ${form.email}
Service of Interest: ${form.service}

Message:
${form.message}

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    // Open WhatsApp with the prepared message
    window.open(whatsappUrl, "_blank");

    // Show success notification
    setSubmitted(true);

    // Clear form
    setForm({
      name: "",
      email: "",
      service: "",
      message: "",
    });

    // Hide notification after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-uka-navy relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-uka-sky/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-uka-gold/10 rounded-full blur-3xl" />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* =========================
              LEFT — CONTACT INFO
          ========================== */}
          <div className="reveal-left">
            <span className="text-uka-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
              Get in Touch
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
              Let's Discuss Your{" "}
              <span className="text-uka-gold">
                Next Project
              </span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-10">
              Whether you need energy consultancy, logistics support,
              or construction services, our team is ready to provide
              tailored solutions for your business.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-uka-gold group-hover:bg-uka-gold group-hover:text-uka-navy transition-all duration-300 shrink-0">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-1">
                      {item.label}
                    </p>

                    <p className="text-white font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Hint */}
            <div className="mt-10 flex items-center gap-3 text-white/50 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />

              <span>
                Quick enquiries are handled directly via WhatsApp.
              </span>
            </div>
          </div>

          {/* =========================
              RIGHT — CONTACT FORM
          ========================== */}
          <div className="reveal-right">
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 space-y-5"
            >
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-uka-gold focus:ring-1 focus:ring-uka-gold transition-all text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-uka-gold focus:ring-1 focus:ring-uka-gold transition-all text-sm"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
                  Service of Interest
                </label>

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-uka-gold focus:ring-1 focus:ring-uka-gold transition-all text-sm appearance-none"
                >
                  <option value="" className="text-uka-navy">
                    Select a service
                  </option>

                  <option value="Oil & Gas" className="text-uka-navy">
                    Oil & Gas
                  </option>

                  <option value="Estate Agent" className="text-uka-navy">
                    Estate Agent
                  </option>

                  <option value="Marine Consultant" className="text-uka-navy">
                    Marine Consultant
                  </option>

                  <option value="General Merchandise" className="text-uka-navy">
                    General Merchandise
                  </option>

                  <option
                    value="Cargo Superintendent"
                    className="text-uka-navy"
                  >
                    Cargo Superintendent
                  </option>

                  <option
                    value="Cargo Survey Inspections"
                    className="text-uka-navy"
                  >
                    Cargo Survey Inspections
                  </option>

                  <option
                    value="Clearing & Forwarding"
                    className="text-uka-navy"
                  >
                    Clearing & Forwarding
                  </option>

                  <option
                    value="Furniture Design & Buildings"
                    className="text-uka-navy"
                  >
                    Furniture Design & Buildings
                  </option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-uka-gold focus:ring-1 focus:ring-uka-gold transition-all text-sm resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-uka-gold hover:bg-uka-gold/90 text-uka-navy font-bold py-4 rounded-lg transition-all hover:shadow-lg hover:shadow-uka-gold/30 hover:-translate-y-0.5 text-sm tracking-wide flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    Message Ready!
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.67-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    </svg>

                    Send via WhatsApp
                  </>
                )}
              </button>

              {/* Success Notification */}
              {submitted && (
                <div className="flex items-start gap-3 bg-green-500/10 border border-green-400/20 rounded-xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-green-400 font-semibold text-sm">
                      WhatsApp message prepared!
                    </p>

                    <p className="text-white/50 text-xs mt-1 leading-relaxed">
                      Your message has been prepared in WhatsApp.
                      Simply tap send to complete your enquiry.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}