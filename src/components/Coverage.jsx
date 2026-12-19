import { Link } from "react-router-dom";
import { Anchor, ArrowUpRight, MapPin, RadioTower } from "lucide-react";
import { countries, ports } from "../data/siteData";
import Reveal from "./Reveal";

export default function Coverage() {
 return <section id="coverage" className="section coverage-section"><div className="container">
  <Reveal><div className="section-kicker">03 / OPERATIONAL RESPONSE</div><h2 className="section-title">On the ground.<br/><em>Across the region.</em></h2><p className="coverage-lead">The our team outlines emergency reporting coverage at major Nigerian ports and terminals, with regional reach through offices and representatives.</p></Reveal>
  <div className="coverage-grid">
   <Reveal className="coverage-panel"><div className="coverage-panel-head"><span className="coverage-icon"><RadioTower size={21}/></span><div><small>24/7 EMERGENCY REPORTING</small><h3>Nigeria port coverage</h3></div></div><div className="port-list">{ports.map((p,i)=><div key={p}><span>0{i+1}</span><b>{p}</b><MapPin size={15}/></div>)}</div></Reveal>
   <Reveal delay={.12} className="region-panel"><div className="region-orbit orbit-one"/><div className="region-orbit orbit-two"/><div className="region-content"><span className="coverage-icon"><Anchor size={21}/></span><small>REGIONAL NETWORK</small><h3>West & Central<br/>Africa reach</h3><p>Through our offices and representatives, we cover:</p><div className="country-tags">{countries.map(c=><span key={c}>{c}</span>)}</div><Link to="/contact" className="text-link">Coordinate an assignment <ArrowUpRight size={16}/></Link></div></Reveal>
  </div>
 </div></section>;
}
