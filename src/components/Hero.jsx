import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-grid" />
      <div className="container hero-content">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .25 }}>
          <span className="eyebrow eyebrow-light"><i/> MARINE SURVEY & CLAIMS SUPPORT <i/></span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .38 }}>
          Clarity at sea.<br/><em>Confidence</em> on shore.
        </motion.h1>
        <motion.p className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .52 }}>
          Independent marine consultancy, cargo survey and claims investigation across Nigeria and the wider West Africa region.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .68 }}>
          <a href="#contact" className="button button-primary">Discuss an Assignment <ArrowUpRight size={17}/></a>
          <a href="#services" className="button button-ghost">Explore our expertise <ArrowDown size={16}/></a>
        </motion.div>
        <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <ShieldCheck size={17}/><span>Independent marine expertise</span><b>·</b><span>RC 1839833</span>
        </motion.div>
      </div>
      <div className="hero-side-note">NIGERIA <span>·</span> WEST AFRICA</div>
      <div className="hero-bottom"><span>01 / 05</span><span>BUILT ON EXPERIENCE. DRIVEN BY EVIDENCE.</span></div>
    </section>
  );
}
