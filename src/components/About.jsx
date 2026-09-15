import useScrollReveal from "../hooks/useScrollReveal";

const values = [
  {
    title: "Integrity",
    text: "We conduct every operation with transparency, honesty, and the highest ethical standards.",
    icon: "🤝",
  },
  {
    title: "Excellence",
    text: "We pursue superior quality and continuous improvement in everything we deliver.",
    icon: "⭐",
  },
  {
    title: "Reliability",
    text: "We are dependable partners, delivering on our promises consistently and on time.",
    icon: "🛡️",
  },
  {
    title: "Innovation",
    text: "We embrace modern solutions and forward-thinking approaches to solve complex challenges.",
    icon: "💡",
  },
];

export default function About() {
  // Main About content
  const ref = useScrollReveal({ threshold: 0.1 });

  // Core Values
  const valuesRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* =========================
            TOP: IMAGE + TEXT
        ========================== */}
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24"
        >
          {/* Image Side */}
          <div className="reveal-left relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80"
                alt="Global logistics operations"
                className="w-full h-[500px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-uka-navy/60 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 md:right-8 bg-uka-navy text-white rounded-2xl p-6 shadow-xl">
              <p className="text-3xl font-bold text-uka-gold">
                UKA
              </p>

              <p className="text-xs tracking-widest uppercase text-white/60 mt-1">
                Global Resources
              </p>
            </div>
          </div>

          {/* Text Side */}
          <div className="reveal-right">
            <span className="text-uka-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
              Who We Are
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-uka-navy mb-6 leading-tight">
              Your Strategic Partner in{" "}
              <span className="text-uka-blue">
                Energy &amp; Logistics
              </span>
            </h2>

            <p className="text-gray-500 leading-relaxed mb-5">
              UKA Energy Global Resources Limited is a diversified Nigerian
              company delivering specialized services across the oil and gas
              sector, maritime consultancy, real estate, general merchandise,
              cargo supervision and inspection, clearing and forwarding, and
              furniture design and building construction.
            </p>

            <p className="text-gray-500 leading-relaxed mb-8">
              We combine deep industry expertise with a commitment to
              operational excellence, helping our clients navigate complex
              regulatory environments and achieve their strategic objectives.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-uka-gold pl-4">
                <p className="text-2xl font-bold text-uka-navy">
                  8+
                </p>

                <p className="text-sm text-gray-500">
                  Specialized Services
                </p>
              </div>

              <div className="border-l-4 border-uka-blue pl-4">
                <p className="text-2xl font-bold text-uka-navy">
                  360°
                </p>

                <p className="text-sm text-gray-500">
                  Industry Coverage
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            CORE VALUES HEADER
        ========================== */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-uka-gold text-xs font-bold tracking-[0.3em] uppercase">
            Our Foundation
          </span>

          <h3 className="text-2xl md:text-3xl font-extrabold text-uka-navy mt-3">
            Core Values
          </h3>
        </div>

        {/* =========================
            CORE VALUES CARDS
        ========================== */}
        <div
          ref={valuesRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, i) => (
            <div
              key={value.title}
              className={`reveal-scale delay-${(i + 1) * 100} bg-uka-light rounded-2xl p-8 hover:bg-uka-navy group transition-all duration-500 hover:-translate-y-2 hover:shadow-xl`}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-white group-hover:bg-white/10 flex items-center justify-center text-2xl mb-5 shadow-sm transition-colors">
                {value.icon}
              </div>

              {/* Title */}
              <h4 className="text-lg font-bold text-uka-navy group-hover:text-white mb-2 transition-colors">
                {value.title}
              </h4>

              {/* Description */}
              <p className="text-sm text-gray-500 group-hover:text-white/60 leading-relaxed transition-colors">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}