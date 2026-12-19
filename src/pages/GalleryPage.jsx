import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageIntro from "../components/PageIntro";

const gallery = [
  { src: "/images/profile-03.jpeg", title: "Cargo condition inspection", type: "Cargo surveys" },
  { src: "/images/profile-09.jpeg", title: "Marine damage assessment", type: "Marine surveys" },
  { src: "/images/profile-11.jpeg", title: "Cargo salvage monitoring", type: "Cargo surveys" },
  { src: "/images/profile-14.jpeg", title: "Pre-loading inspection", type: "Cargo operations" },
  { src: "/images/profile-02.jpeg", title: "Project cargo handling", type: "Cargo operations" },
  { src: "/images/profile-04.jpeg", title: "Port cargo inspection", type: "Cargo surveys" },
  { src: "/images/profile-08.jpeg", title: "Vessel and cargo operations", type: "Marine surveys" },
  { src: "/images/profile-10.jpeg", title: "Cargo discharge supervision", type: "Cargo operations" },
  { src: "/images/profile-12.jpeg", title: "Perishable cargo assessment", type: "Cargo surveys" },
  { src: "/images/profile-13.jpeg", title: "Warehouse cargo review", type: "Cargo operations" },
  { src: "/images/profile-15.jpeg", title: "Marine field assignment", type: "Marine surveys" },
  { src: "/images/profile-16.jpeg", title: "Survey documentation", type: "Cargo operations" },
];

const filters = ["All", "Cargo surveys", "Marine surveys", "Cargo operations"];

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const visible =
    active === "All"
      ? gallery
      : gallery.filter((item) => item.type === active);

  return (
    <>
      <PageIntro
        eyebrow="FIELD WORK & DOCUMENTATION"
        title="Work in the field."
        accent="Evidence in focus."
        description="A selection of cargo, vessel, inspection and operational photographs done by our team."
      />

      <section className="section gallery-page">
        <div className="container">

          <div className="gallery-toolbar">
            <p>Selected inspection and cargo operation photographs</p>

            <div className="gallery-filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={active === filter ? "active" : ""}
                  onClick={() => setActive(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((item, index) => (
                <motion.div
                  key={item.src}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.035,
                  }}
                >
                  <button
                    className="gallery-tile"
                    onClick={() => setSelected(item)}
                    aria-label={`View ${item.title}`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                    />

                    <span className="gallery-tile-caption">
                      <small>{item.type}</small>
                      <b>{item.title}</b>
                    </span>

                    <span className="gallery-count">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button
              className="gallery-close"
              onClick={() => setSelected(null)}
              aria-label="Close image"
            >
              ×
            </button>

            <motion.img
              src={selected.src}
              alt={selected.title}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            />

            <p>{selected.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}