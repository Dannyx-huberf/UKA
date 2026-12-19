import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "../data/siteData";
import Reveal from "./Reveal";

export default function Services() {
  return <section id="services" className="section services-section">
    <div className="container">
      <Reveal><div className="section-kicker section-kicker-light">02 / OUR EXPERTISE</div><div className="services-heading"><h2 className="section-title light">Specialist support<br/>for <em>complex claims.</em></h2><p>From first attendance to final report, our services help clients establish facts, assess exposure and make informed decisions.</p></div></Reveal>
      <div className="service-grid">{services.map((service,i)=><Reveal key={service.number} delay={i*.08}>
        <article className="service-card">
          <div className="service-image"><img src={service.image} alt={service.title}/><span>{service.number}</span></div>
          <div className="service-body"><h3>{service.title}</h3><p>{service.description}</p><ul>{service.items.slice(0,4).map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul><Link to={`/services/${service.number}`} className="service-link">Explore service details <ArrowUpRight size={16}/></Link></div>
        </article>
      </Reveal>)}</div>
    </div>
  </section>;
}
