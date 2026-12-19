import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function PageIntro({ eyebrow, title, accent, description }) {
  return <section className="page-intro">
    <div className="page-intro-image" />
    <div className="page-intro-shade" />
    <motion.div className="container page-intro-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
      <span className="eyebrow eyebrow-light">{eyebrow}</span>
      <h1>{title} <em>{accent}</em></h1>
      <p>{description}</p>
      <a className="button button-primary" href="#page-content">Explore page <ArrowDown size={16}/></a>
    </motion.div>
  </section>;
}
