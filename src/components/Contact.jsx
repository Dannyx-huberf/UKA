import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { company, services } from "../data/siteData";
import Reveal from "./Reveal";

export default function Contact() {
 const [searchParams] = useSearchParams();
 const [form,setForm] = useState({name:"",email:"",company:"",service:searchParams.get("service") || "",message:""});
 const [sent,setSent] = useState(false);
 useEffect(()=>{ const requestedService=searchParams.get("service"); if(requestedService) setForm(current=>({...current,service:requestedService})); },[searchParams]);
 const update = (e)=>setForm({...form,[e.target.name]:e.target.value});
 const whatsappNumber = `234${company.phones[0].replace(/\D/g, "").replace(/^0/, "")}`;
 const whatsappMessage = encodeURIComponent(`Hello ${company.name}\n\nName: ${form.name || "Not provided"}\nCompany: ${form.company || "Not provided"}\nService: ${form.service || "General enquiry"}\n\n${form.message || "I would like to discuss your services."}`);
 const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
 const submit = (e)=>{
  e.preventDefault();
  const subject=encodeURIComponent(`Website enquiry — ${form.service || "General enquiry"}`);
  const body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "Not provided"}\nService: ${form.service || "General enquiry"}\n\n${form.message}`);
  window.location.href=`mailto:${company.emails[0]}?subject=${subject}&body=${body}`;
  setSent(true);
 };
 return <section id="contact" className="contact-section">
  <div className="container contact-container">
   <Reveal><div className="section-kicker section-kicker-light">05 / LET'S CONNECT</div></Reveal>
   <div className="contact-layout">
    <Reveal className="contact-copy"><h2>Have a claim<br/>to <em>investigate?</em></h2><p className="contact-lead">Tell us what you need. Our team is ready to discuss survey attendance, claims investigation and local correspondent support.</p>
     <div className="contact-details">
      <div><span><MapPin size={18}/></span><p><small>HEAD OFFICE</small>{company.address}</p></div>
      <div><span><Phone size={18}/></span><p><small>CALL OUR OFFICE</small>{company.phones.map((p,i)=><a key={p} href={`tel:${p}`}>{p}{i===0?"":" "}</a>)}</p></div>
      <div><span><Mail size={18}/></span><p><small>EMAIL</small>{company.emails.map(email=><a key={email} href={`mailto:${email}`}>{email}</a>)}</p></div>
     </div>
     <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-7 flex items-center gap-4 rounded-2xl border border-green-200/20 bg-[#25D366]/10 p-4 text-white transition hover:bg-[#25D366]/15 focus:outline-none focus:ring-2 focus:ring-[#25D366]">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white"><MessageCircle size={23}/></span>
      <span className="min-w-0 flex-1"><strong className="block text-sm">Chat with us on WhatsApp</strong><small className="mt-1 block text-white/65">Send your enquiry directly to our team.</small></span>
      <span className="text-xs font-semibold text-[#6be49a]">WhatsApp</span>
     </a>
     <div className="contact-note"> <i/> Direct communication with your claims handler throughout the assignment.</div>
    </Reveal>
    <Reveal delay={.12} className="contact-form-wrap">
     <div className="form-heading"><div><small>START A CONVERSATION</small><h3>Send an enquiry</h3></div><span><Send size={19}/></span></div>
     <form onSubmit={submit} className="contact-form">
      <div className="form-row"><label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your full name" required autoComplete="name"/></label><label>Work email<input name="email" type="email" value={form.email} onChange={update} placeholder="name@company.com" required autoComplete="email"/></label></div>
      <label>Company <span className="optional">(optional)</span><input name="company" value={form.company} onChange={update} placeholder="Company / organisation"/></label>
      <label>Service required<select name="service" value={form.service} onChange={update}><option value="">Select a service</option>{services.map(s=><option key={s.number}>{s.title}</option>)}</select></label>
      <label>How can we help?<textarea name="message" value={form.message} onChange={update} placeholder="Briefly describe the assignment, location and support required..." rows="4" required/></label>
      <button className="button button-submit" type="submit">Prepare email enquiry <ArrowUpRight size={17}/></button>
      <p className="form-footnote">Your email application will open with the enquiry details ready to send.</p>
      <AnimatePresence>{sent&&<motion.div className="form-success" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}><CheckCircle2 size={17}/> Email draft prepared. Complete sending from your email app.</motion.div>}</AnimatePresence>
     </form>
    </Reveal>
   </div>
  </div>
 </section>;
}
