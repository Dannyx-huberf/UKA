import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ClipboardCheck, ShieldCheck } from "lucide-react";
import { services } from "../data/siteData";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";

export default function ServiceDetailsPage(){
  const { serviceId } = useParams();
  const service = services.find(item => item.number === serviceId || item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === serviceId);
  if (!service) return <Navigate to="/services" replace/>;
  const related = services.filter(item => item.number !== service.number);
  return <>
    <PageIntro eyebrow={`SERVICE ${service.number} / UKA CAPABILITIES`} title={service.title} accent="& specialist support." description={service.description}/>
    <section className="section service-detail-section" id="page-content"><div className="container">
      <Link to="/services" className="detail-back"><ArrowLeft size={16}/> All services</Link>
      <div className="service-detail-layout">
        <Reveal className="service-detail-visual"><img src={service.image} alt={`${service.title} inspection and marine operations`}/><span>UKA ENERGY GLOBAL RESOURCES LTD.</span></Reveal>
        <div className="service-detail-copy"><Reveal><div className="section-kicker">WHAT WE DO</div><h2 className="section-title">Specialist attention.<br/><em>Documented findings.</em></h2><p className="service-detail-lead">{service.description}</p></Reveal>
          <Reveal delay={.08}><div className="detail-list-heading"><span><ClipboardCheck size={19}/></span><div><small>SERVICE SCOPE</small><h3>Areas of support</h3></div></div><ul className="detail-items">{service.items.map((item,i)=><li key={item}><CheckCircle2 size={17}/><span>{item}</span></li>)}</ul></Reveal>
          <Reveal delay={.14}><div className="detail-assurance"><ShieldCheck size={20}/><p>Our work is supported by photographic documentation, preserved survey evidence and communication with the appointed claims handler.</p></div><Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="button button-primary detail-cta">Discuss this service <ArrowUpRight size={17}/></Link></Reveal>
        </div>
      </div>
    </div></section>
    <section className="section related-services"><div className="container"><Reveal><div className="section-kicker">MORE FROM UKA</div><h2 className="section-title">Other areas of <em>expertise.</em></h2></Reveal><div className="related-grid">{related.map((item,i)=><Reveal key={item.number} delay={i*.06}><Link to={`/services/${item.number}`} className="related-card"><span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><b>View service <ArrowUpRight size={15}/></b></Link></Reveal>)}</div></div></section>
  </>;
}
