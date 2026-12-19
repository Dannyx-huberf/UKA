import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div className="loader-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}>
      <motion.div className="loader-mark" initial={{ scale: 0.86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55 }}>
        <span>UKA</span>
        <i />
      </motion.div>
      <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>ENERGY GLOBAL RESOURCES</motion.p>
      <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.05, ease: "easeInOut" }} /></div>
    </motion.div>
  );
}
