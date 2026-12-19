import { Clock3, FileCheck2, ShieldCheck, Ship, ClipboardCheck, Scale } from "lucide-react";
import Reveal from "./Reveal";

const cases = [
  ["Cargo wet damage", "Steel coil", "Apapa, Tin Can Island & Port Harcourt", Ship],
  ["Container shortage", "Pilferage investigation", "Apapa, Tin Can Island & Onne", ClipboardCheck],
  ["Reefer temperature claims", "Perishable cargo", "Apapa, Tin Can Island & Port Harcourt", FileCheck2],
  ["H&M grounding survey", "Offshore incident", "Offshore Nigeria", Scale],
  ["Project cargo damage", "Heavy / project cargo", "Onne / Federal Ocean Terminal & Apapa", Ship],
  ["Bulk liquid dispute", "Quantity investigation", "Warri Port", ClipboardCheck]
];
const standards = [
  [Clock3, "Responsive reporting", "Preliminary advice within 24 hours of attendance, with interim updates during ongoing investigations."],
  [FileCheck2, "Evidence-led documentation", "Photographs, survey notes and supporting evidence preserved and shared confidentially."],
  [ShieldCheck, "Professional standards", "HSE compliance, confidentiality protocols and familiarity with relevant maritime frameworks."]
];

export default function Experience() {
  return <section id="experience" className="section experience-section experience-editorial">
    <div className="container">
      <Reveal><div className="section-kicker">SELECTED EXPERIENCE</div><div className="experience-editorial-head"><div><h2 className="section-title">Practical experience.<br/><em>Documented clearly.</em></h2></div><p>Selected anonymised assignments done by our team. Full case studies and references are available on request.</p></div></Reveal>
      <div className="experience-feature"><div className="experience-feature-image"><img src="/images/profile-09.jpeg" alt="Marine hull inspection"/><span>FIELD EXPERIENCE · NIGERIA</span></div><div className="experience-feature-copy"><small>OUR WORK IN CONTEXT</small><h3>From first attendance to a clear record of findings.</h3><p>UKA's selected assignments span cargo wet damage, container shortage, reefer temperature claims, grounding surveys, project cargo damage and bulk liquid quantity disputes.</p><div className="experience-stats"><div><b>06</b><span>Assignment categories</span></div><div><b>24h</b><span>Preliminary advice target</span></div></div></div></div>
      <div className="experience-list">{cases.map(([title, detail, location, Icon], i) => <Reveal key={title} delay={i*.045}><article className="experience-item"><span className="experience-item-number">0{i+1}</span><span className="experience-item-icon"><Icon size={19}/></span><div className="experience-item-main"><h3>{title}</h3><p>{detail}</p></div><span className="experience-item-location">{location}</span></article></Reveal>)}</div>
      <div className="standards-grid">{standards.map(([Icon,title,copy],i)=><Reveal key={title} delay={i*.08}><div className="standard-card"><Icon size={22}/><h3>{title}</h3><p>{copy}</p></div></Reveal>)}</div>
    </div>
  </section>;
}
