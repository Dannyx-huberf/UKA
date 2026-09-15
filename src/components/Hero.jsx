import useScrollReveal from '../hooks/useScrollReveal';

export default function Hero() {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1597334948330-38795f25d05d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Oil and gas industry"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-uka-navy/90 via-uka-navy/75 to-uka-navy/95" />
      </div>

      {/* Content */}
      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="reveal">
          <span className="inline-block bg-uka-gold/20 border border-uka-gold/40 text-uka-gold text-xs font-semibold tracking-[0.3em] uppercase px-6 py-2 rounded-full mb-8">
            Trusted Since Inception
          </span>
        </div>

        <h1 className="reveal delay-100 text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
          UKA ENERGY
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-uka-gold to-uka-sky">
            GLOBAL RESOURCES
          </span>
        </h1>

        <p className="reveal delay-200 text-white/70 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Delivering excellence across Oil &amp; Gas, Maritime Consultancy,
          Logistics, Real Estate, and Construction — one trusted partner for
          Nigeria's most demanding industries.
        </p>

        <div className="reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="bg-uka-gold hover:bg-uka-gold/90 text-uka-navy px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all hover:shadow-xl hover:shadow-uka-gold/30 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Explore Our Services
          </a>
          <a
            href="#contact"
            className="border border-white/30 hover:border-uka-gold text-white hover:text-uka-gold px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-all w-full sm:w-auto"
          >
            Contact Us
          </a>
        </div>

        {/* Stats Bar */}
        <div className="reveal delay-400 mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '8+', label: 'Core Services' },
            { value: '100%', label: 'Client Focused' },
            { value: '24/7', label: 'Support' },
            { value: 'NG', label: 'Nationwide Reach' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-uka-gold">{stat.value}</p>
              <p className="text-white/50 text-xs uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-uka-gold rounded-full" />
        </div>
      </div>
    </section>
  );
}