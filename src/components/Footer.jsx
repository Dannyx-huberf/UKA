import services from '../data/servicesData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-uka-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-uka-sky to-uka-gold flex items-center justify-center font-bold text-white text-lg">
                UKA
              </div>
              <div>
                <p className="text-white font-bold text-sm">UKA ENERGY</p>
                <p className="text-uka-gold text-[10px] tracking-widest uppercase">Global Resources Ltd</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              A diversified Nigerian company delivering excellence across energy,
              logistics, maritime, real estate, and construction sectors.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-white/40 hover:text-uka-gold text-sm transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">More</h4>
            <ul className="space-y-3">
              {services.slice(4).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-white/40 hover:text-uka-gold text-sm transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} UKA Energy Global Resources Limited. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            RC: [Company Registration Number] | Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}