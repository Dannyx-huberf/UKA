import { ArrowUpRight, Clock3, Globe2, ShieldCheck, FileCheck2, Users2, Wallet, MapPinned } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const reasons = [
  { icon: Clock3, number: "01", title: "Fast mobilisation", text: "Surveyors on standby in Lagos, Port Harcourt and Warri ports, supporting prompt attendance when an assignment arises." },
  { icon: ShieldCheck, number: "02", title: "Insurance-focused capability", text: "Experience supporting P&I clubs, H&M underwriters, cargo insurers, loss adjusters and claims handlers." },
  { icon: MapPinned, number: "03", title: "Local port knowledge", text: "Operational knowledge across Nigerian ports and terminals, including Apapa, Tin Can Island, Onne, Port Harcourt and Warri." },
  { icon: Users2, number: "04", title: "International standards", text: "Expatriate master mariners supported by a team of trained local surveyors." },
  { icon: FileCheck2, number: "05", title: "Timely, clear reporting", text: "Preliminary advice within 24 hours of attendance, with interim updates and final reports prepared in the required format." },
  { icon: ShieldCheck, number: "06", title: "Confidentiality and compliance", text: "Confidential handling of claim evidence and documentation, supported by data protection and HSE protocols." },
  { icon: Wallet, number: "07", title: "Cost control", text: "Competitive local rates with a transparent fee structure." },
];

export default function WhyWorkWithUs() {
  return <section className="section why-section" id="why-uka">
    <div className="container">
      <Reveal><div className="section-kicker">WHY APPOINT UKA ENERGY</div><div className="why-heading"><h2 className="section-title">A capable local partner.<br/><em>Clear accountability.</em></h2><p>When a claim needs local attention, sound documentation and clear communication, we bring practical maritime knowledge to the assignment.</p></div></Reveal>
      <div className="why-grid why-grid-seven">{reasons.map(({icon:Icon,number,title,text},i)=><Reveal key={number} delay={i*.05}><article className="why-card"><div className="why-card-top"><span>{number}</span><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div>
      <Reveal><div className="why-bottom"><span>Need a local marine survey or claims correspondent?</span><Link to="/contact" className="text-link">Speak with our team <ArrowUpRight size={16}/></Link></div></Reveal>
    </div>
  </section>;
}
