import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NavLink, Link } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Why Appoint UKA", "/why-uka"],
  ["Coverage", "/coverage"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const activeClass = ({ isActive }) => isActive ? "active" : "";

  return (
    <header className="site-header">
      <nav className="nav-shell">
        <Link to="/" className="brand" aria-label="UKA Energy home" onClick={close}>
          <span className="brand-symbol">
            <img src="/images/uka-logo.png" alt="UKA Energy Logo" />
          </span>
          <span>
            <b>UKA ENERGY</b>
            <small>GLOBAL RESOURCES LTD.</small>
          </span>
        </Link>

        <div className="desktop-nav">
          {links.map(([label, to]) => (
            <NavLink
              end={to === "/"}
              className={activeClass}
              key={label}
              to={to}
            >
              {label}
            </NavLink>
          ))}
          <NavLink className="nav-cta" to="/contact">
            Request a Survey
          </NavLink>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {links.map(([label, to]) => (
              <NavLink
                end={to === "/"}
                key={label}
                to={to}
                onClick={close}
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              className="mobile-menu-cta"
              to="/contact"
              onClick={close}
            >
              Request a Survey
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}