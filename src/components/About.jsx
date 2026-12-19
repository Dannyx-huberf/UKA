import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, FileCheck2, Globe2 } from "lucide-react";
import Reveal from "./Reveal";

const pillars = [
  { icon: Compass, title: "Local knowledge", text: "On-the-ground understanding of Nigeria's ports, terminals and maritime operating environment." },
  { icon: FileCheck2, title: "Evidence-led reports", text: "Photographic documentation, preserved evidence and structured reporting for claims handlers." },
  { icon: Globe2, title: "Regional reach", text: "A network of offices and representatives supporting assignments across West and Central Africa." }
];

export default function About() {
  return <section id="about" className="section about-section">
    <div className="container">
      <div className="about-top">
        <Reveal><div className="section-kicker">01 / WHO WE ARE</div><h2 className="section-title">Independent insight.<br/><em>Practical maritime</em> experience.</h2></Reveal>
        <Reveal delay={.12}><div className="about-intro"><p>UKA Energy Global Resources Ltd. is an independent marine consultancy and marine survey company incorporated in Nigeria on 13 September 2021.</p><p>We support loss adjusters, P&I clubs, H&M underwriters and cargo insurers with responsive local attendance, investigation and technically grounded reporting.</p><Link to="/contact" className="text-link">Talk to our team <ArrowUpRight size={16}/></Link></div></Reveal>
      </div>
      <div className="about-lower">
        <Reveal className="about-photo-wrap"><img src="/images/profile-01.jpeg" alt="Cargo operations at a marine terminal"/><span className="photo-caption">MARINE OPERATIONS · NIGERIA</span></Reveal>
        <div className="pillar-list">{pillars.map(({icon:Icon,title,text},i)=><Reveal key={title} delay={i*.1}><div className="pillar"><span className="pillar-icon"><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div><span className="pillar-index">0{i+1}</span></div></Reveal>)}</div>
      </div>
    </div>
  </section>;
}
