'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Instagram, Menu, X, Play, Clapperboard, WandSparkles, AudioLines, MonitorPlay, MessageCircle, Mail, Send, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const wa = '919944755795';
const instagram = 'https://www.instagram.com/the_so_called_editor/';
const skills = ['Video Editing', 'Motion Graphics', '2.5D Parallax', 'Sound Design', 'Visual Storytelling', 'Color Grading', 'Typography Animation', 'Promotional Content'];
const services = [
  { icon: Clapperboard, title: 'Video Editing', text: 'Purposeful edits shaped around pace, emotion and story.' },
  { icon: WandSparkles, title: 'Motion Graphics', text: 'Dynamic typography, transitions and designed movement.' },
  { icon: MonitorPlay, title: '2.5D Parallax', text: 'Layered depth and camera movement for still visuals.' },
  { icon: AudioLines, title: 'Sound Design', text: 'Sound effects and audio details that add impact.' }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', type: '', budget: '', details: '', consent: false });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target;
    setForm(p => ({ ...p, [target.name]: target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value }));
  };

  async function submitEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setNotice('');
    if (!form.consent) { setNotice('Please agree to be contacted about this enquiry.'); return; }
    if (!/^[0-9+\s()-]{8,18}$/.test(form.phone)) { setNotice('Please enter a valid mobile number.'); return; }
    setSending(true);
    if (!supabase) { setNotice('Demo mode: connect Supabase using the setup guide before accepting live enquiries.'); setSending(false); return; }
    const { error } = await supabase.from('enquiries').insert([{ full_name: form.name, mobile: form.phone, email: form.email || null, company: form.company || null, project_type: form.type, budget: form.budget || null, requirements: form.details, status: 'New' }]);
    if (error) setNotice('Could not submit right now. Please try WhatsApp instead.');
    else {
      await fetch('/api/notify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }).catch(() => null);
      setNotice('Thanks! Your enquiry has been sent successfully.');
      setForm({ name:'', phone:'', email:'', company:'', type:'', budget:'', details:'', consent:false });
    }
    setSending(false);
  }

  const closeMenu = () => setMenuOpen(false);
  return <main>
    <header className="nav-wrap"><a className="brand" href="#home" aria-label="The So Called Editor home"><Image src="/images/the-so-called-editor-logo.webp" alt="The So Called Editor logo" width={210} height={80} priority /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}><a onClick={closeMenu} href="#home">HOME</a><a onClick={closeMenu} href="#about">ABOUT</a><a onClick={closeMenu} href="#work">WORK</a><a onClick={closeMenu} href="#services">SERVICES</a><a onClick={closeMenu} href="#contact" className="nav-cta">LET’S TALK <ArrowUpRight size={14}/></a></nav>
    </header>

    <section id="home" className="hero section-pad">
      <div className="hero-noise"/><div className="hero-glow"/>
      <div className="hero-copy"><motion.p className="eyebrow" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2}}>INDEPENDENT CREATIVE PORTFOLIO <span/></motion.p>
        <motion.h1 initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.3}}>I MAKE<br/><span>VISUALS</span><br/>MOVE<span className="red-dot">.</span></motion.h1>
        <motion.p className="hero-sub" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>Video Editor <b>·</b> Motion Designer <b>·</b> Visual Storyteller</motion.p>
        <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1}}><a className="button button-red" href="#work">EXPLORE MY WORLD <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">START A PROJECT <ArrowDown size={15}/></a></motion.div>
      </div>
      <motion.div className="hero-portrait" initial={{opacity:0,x:50,scale:.96}} animate={{opacity:1,x:0,scale:1}} transition={{duration:1,delay:.25}}><div className="portrait-frame"><Image src="/images/arun-portrait.png" alt="Portrait of Arun Kumar" fill priority sizes="(max-width: 800px) 85vw, 48vw" style={{objectFit:'contain',objectPosition:'bottom center'}}/></div><div className="portrait-label"><span>CREATIVE MIND</span><span>INDIA · AVAILABLE FOR PROJECTS</span></div></motion.div>
      <div className="hero-index">01 <span/> 04</div><a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    </section>

    <section id="about" className="about section-pad"><div className="section-kicker"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE FRAMES</span></div><div className="about-grid"><h2>NOT JUST<br/>CUTTING CLIPS.<br/><em>CREATING</em><br/>FEELING.</h2><div className="about-text"><p className="lead">I’m Arun Kumar — a video editor and motion designer driven by visual storytelling.</p><p>I bring together editing, motion design, sound and rhythm to turn ideas into engaging visual experiences. I’m always exploring new ways to make every frame feel intentional.</p><div className="stat-line"><div><strong>15 WEEKS</strong><span>PRO EDITOR CLUB · COMPLETED</span></div><div><strong>ONE GOAL</strong><span>MAKE EVERY FRAME MATTER</span></div></div></div></div></section>

    <section id="work" className="work section-pad"><div className="section-kicker"><span>02 / SELECTED WORK</span><span>THE NEXT FRAME IS LOADING</span></div><div className="work-heading"><h2>THE WORK<br/><span>WILL SPEAK.</span></h2><p>My creative showcase is being prepared.<br/>Come back soon to explore the work.</p></div><div className="coming-card"><div className="coming-orbit orbit-one"/><div className="coming-orbit orbit-two"/><div className="coming-center"><Play size={25} fill="currentColor"/><span>SHOWREEL / 001</span></div><div className="coming-bottom"><span>PROJECTS COMING SOON</span><span>IN THE EDIT SUITE <i/></span></div></div></section>

    <section className="skills section-pad"><div className="section-kicker"><span>03 / TOOLKIT</span><span>IDEAS TO EXECUTION</span></div><h2>TOOLS ARE<br/><span>MY LANGUAGE.</span></h2><div className="skill-list">{skills.map((s,i)=><div className="skill-item" key={s}><span className="skill-no">0{i+1}</span><span>{s}</span><ArrowUpRight size={17}/></div>)}</div><p className="software">WORKING WITH <b>PREMIERE PRO</b> / <b>AFTER EFFECTS</b> / <b>DAVINCI RESOLVE</b> / <b>PHOTOSHOP</b></p></section>

    <section id="services" className="services section-pad"><div className="section-kicker"><span>04 / WHAT I DO</span><span>CREATIVE SERVICES</span></div><h2>BUILT TO MAKE<br/><em>AN IMPACT.</em></h2><div className="service-grid">{services.map(({icon:Icon,title,text},i)=><article className="service-card" key={title}><span className="service-no">0{i+1}</span><Icon size={28}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>

    <section id="contact" className="contact section-pad"><div className="section-kicker"><span>05 / CONTACT</span><span>HAVE A GOOD ONE IN MIND?</span></div><div className="contact-head"><h2>LET’S MAKE<br/><span>IT HAPPEN.</span></h2><p>Tell me what you’re creating. Share a few details and I’ll get back to you.</p></div><div className="contact-grid"><form className="enquiry-form" onSubmit={submitEnquiry}><div className="form-row"><label>YOUR NAME *<input name="name" value={form.name} onChange={update} required placeholder="Full name" maxLength={100}/></label><label>MOBILE NUMBER *<input name="phone" value={form.phone} onChange={update} required placeholder="+91 98765 43210" inputMode="tel" maxLength={18}/></label></div><div className="form-row"><label>EMAIL ADDRESS<input name="email" value={form.email} onChange={update} type="email" placeholder="you@example.com" maxLength={160}/></label><label>COMPANY (OPTIONAL)<input name="company" value={form.company} onChange={update} placeholder="Your company" maxLength={120}/></label></div><div className="form-row"><label>PROJECT TYPE *<select name="type" value={form.type} onChange={update} required><option value="">Select a service</option><option>Video Editing</option><option>Motion Graphics</option><option>2.5D Parallax</option><option>Promotional Video</option><option>Sound Design</option><option>Other</option></select></label><label>ESTIMATED BUDGET<select name="budget" value={form.budget} onChange={update}><option value="">Select budget</option><option>Under ₹5,000</option><option>₹5,000 – ₹15,000</option><option>₹15,000 – ₹30,000</option><option>₹30,000 – ₹50,000</option><option>₹50,000+</option><option>Let’s discuss</option></select></label></div><label>PROJECT REQUIREMENTS *<textarea name="details" value={form.details} onChange={update} required rows={5} placeholder="Tell me about your idea, timeline and expectations..." maxLength={4000}/></label><label className="consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update}/> I agree to be contacted about this project enquiry.</label><button className="button button-red submit-btn" disabled={sending}>{sending ? 'SENDING...' : 'SEND ENQUIRY'} <Send size={16}/></button>{notice && <p className="form-notice" role="status">{notice}</p>}</form><aside className="contact-aside"><div className="availability"><i/> OPEN FOR SELECT PROJECTS</div><h3>Prefer a direct conversation?</h3><a className="contact-channel" href={`https://wa.me/${wa}?text=${encodeURIComponent('Hi Arun, I would like to discuss a project.')}`} target="_blank" rel="noreferrer"><MessageCircle/> WHATSAPP <ArrowUpRight/></a><a className="contact-channel" href={instagram} target="_blank" rel="noreferrer"><Instagram/> INSTAGRAM <ArrowUpRight/></a><a className="contact-channel" href="mailto:Akpgy10@gmail.com"><Mail/> EMAIL <ArrowUpRight/></a><p className="privacy-note">Your enquiry details are used only to respond to your project request.</p></aside></div></section>

    <footer className="footer"><a href="#home" className="footer-logo"><Image src="/images/the-so-called-editor-logo.webp" alt="The So Called Editor" width={170} height={65}/></a><p>MADE WITH INTENTION. FRAME BY FRAME.</p><a href="#home" className="back-top">BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} ARUN KUMAR</span></footer>
    <a className="floating-wa" href={`https://wa.me/${wa}?text=${encodeURIComponent('Hi Arun, I would like to discuss a project.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23}/></a>
  </main>;
}
