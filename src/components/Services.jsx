import useScrollReveal from '../hooks/useScrollReveal';
import services from '../data/servicesData';

function ServiceCard({ service, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`reveal group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
        index % 3 === 1 ? 'md:translate-y-8' : ''
      }`}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
        <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl border border-white/30">
          {service.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-uka-navy mb-3 group-hover:text-uka-blue transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {service.description}
        </p>
        
      </div>

      {/* Bottom accent */}
      <div className={`h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${service.color}`} />
    </div>
  );
}

export default function Services() {
  const headerRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="services" className="py-24 md:py-32 bg-uka-light relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-uka-sky/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-uka-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="reveal inline-block text-uka-gold text-xs font-bold tracking-[0.3em] uppercase mb-4">
            What We Do
          </span>
          <h2 className="reveal delay-100 text-3xl md:text-5xl font-extrabold text-uka-navy mb-6">
            Our Core Services
          </h2>
          <p className="reveal delay-200 text-gray-500 text-lg leading-relaxed">
            From energy resources to construction, we provide integrated solutions
            that keep industries moving and businesses growing.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}