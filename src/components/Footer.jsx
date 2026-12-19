import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-symbol">
                <img src="/images/uka-logo.png" alt="UKA Energy Logo" />
              </span>
              <span>
                <b>UKA ENERGY</b>
                <small>GLOBAL RESOURCES LTD.</small>
              </span>
            </Link>

            <p>
              Independent marine consultancy, cargo survey and claims
              investigation support across Nigeria and West Africa.
            </p>

            <span className="footer-rc">RC NO. {company.rc}</span>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About the company</Link>
            <Link to="/services">Our services</Link>
            <Link to="/why-uka">Why appoint UKA</Link>
            <Link to="/coverage">Operational coverage</Link>
            <Link to="/gallery">Inspection gallery</Link>
          </div>

          <div>
            <h4>CONTACT</h4>
            <p><MapPin size={15} />{company.address}</p>

            {company.phones.map((p) => (
              <a key={p} href={`tel:${p}`}>
                <Phone size={15} />{p}
              </a>
            ))}

            {company.emails.map((e) => (
              <a key={e} href={`mailto:${e}`}>
                <Mail size={15} />{e}
              </a>
            ))}
          </div>

          <div className="footer-cta">
            <span>NEED LOCAL MARINE SUPPORT?</span>
            <h3>Let's get to work.</h3>
            <Link to="/contact">Contact our team</Link>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © {year} UKA Energy Global Resources Ltd. All rights reserved.
          </span>
          <span>Plot 1200 · Festac · Lagos · Nigeria</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}