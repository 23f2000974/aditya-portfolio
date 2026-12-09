'use client';

import { MouseEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Sun, X, ExternalLink, Code2, BrainCircuit, Database } from 'lucide-react';

const projects = [
  { n:'01', title:'SurfaceGuard AI', type:'COMPUTER VISION · DEEP LEARNING', desc:'An industrial surface-defect segmentation pipeline spanning four defect classes, model benchmarking and ensemble experimentation.', details:['14,393 images across 4 defect types','FPN–ResNet50 and U-Net EfficientNet-B4','BCE + Dice + Lovász loss experiments','12,000-row Kaggle RLE submission'], stack:['PyTorch','U-Net','FPN','Computer Vision'], repo:'', live:'https://huggingface.co/spaces/23f2000974/surfaceguard-ai', featured:true, art:'surface' },
  { n:'02', title:'Comment Category Prediction', type:'NLP · MACHINE LEARNING', desc:'A multi-class text-classification pipeline combining word and character TF-IDF with engineered metadata and an ensemble of classifiers.', details:['Word-level + character-level TF-IDF','24 engineered metadata features','Weighted soft-voting ensemble','Threshold tuning for minority-class recall'], stack:['Python','Scikit-learn','LightGBM','NLP'], repo:'https://github.com/23f2000974/Comment-Category-Prediction-Challenge', live:'', art:'nlp' },
  { n:'03', title:'MediCore Plus', type:'FULL-STACK · HEALTHCARE', desc:'A hospital-management platform with role-aware dashboards, appointment workflows and asynchronous background jobs.', details:['Admin, doctor and patient roles','Conflict-aware 30-minute appointment slots','Redis caching and Celery background jobs','Flask + Vue.js application architecture'], stack:['Flask','Vue.js','SQLAlchemy','Redis','Celery'], repo:'https://github.com/23f2000974/MediCore_Plus', live:'', art:'med' },
  { n:'04', title:'OTP Verification Platform', type:'BACKEND · APPLICATION SECURITY', desc:'An email-based OTP verification system designed around expiry, resend controls, attempt limits and HMAC-protected verification.', details:['Gmail SMTP delivery','OTP expiry and attempt limits','Resend cooldowns','FastAPI backend and web interface'], stack:['Python','FastAPI','HMAC','SMTP'], repo:'https://github.com/23f2000974/Otp-verification-system', live:'', art:'otp' },
  { n:'05', title:'Quiz Master', type:'FULL-STACK · WEB APPLICATION', desc:'A quiz-management application for organizing learning content, handling authentication and presenting performance insights.', details:['Subject, chapter and quiz management','Hashed-password authentication','Admin content management','Performance dashboards'], stack:['Flask','SQLite','SQLAlchemy','JavaScript'], repo:'https://github.com/23f2000974/Appdev2_QuizMaster', live:'', art:'quiz' }
];
const skills = [
  {title:'Programming', items:['Python','Java','SQL','JavaScript']},
  {title:'Data & Analytics', items:['Pandas','NumPy','EDA','Matplotlib','Seaborn','Power BI','Excel']},
  {title:'Machine Learning', items:['Scikit-learn','PyTorch','LightGBM','NLP','Feature Engineering','Model Evaluation']},
  {title:'Development', items:['Flask','FastAPI','Vue.js','REST APIs','SQLAlchemy','Redis','Celery']}
];
const fade = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1] as const}} };

export default function Home() {
  const [theme,setTheme] = useState<'dark'|'light'>('dark');
  const [menu,setMenu] = useState(false);
  const [scrollProgress,setScrollProgress] = useState(0);
  const [activeSection,setActiveSection] = useState('home');
  const [signalBurst,setSignalBurst] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(()=>{ const saved=localStorage.getItem('aditya-theme'); if(saved==='light'||saved==='dark') setTheme(saved); },[]);
  useEffect(()=>{ document.documentElement.dataset.theme=theme; localStorage.setItem('aditya-theme',theme); },[theme]);
  useEffect(()=>{ const els=document.querySelectorAll<HTMLElement>('[data-reveal]'); const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12}); els.forEach(el=>io.observe(el)); return ()=>io.disconnect(); },[]);
  useEffect(()=>{ const move=(event:PointerEvent)=>{ const x=event.clientX/window.innerWidth-.5, y=event.clientY/window.innerHeight-.5; document.documentElement.style.setProperty('--mouse-x',`${event.clientX}px`); document.documentElement.style.setProperty('--mouse-y',`${event.clientY}px`); document.documentElement.style.setProperty('--hero-x',`${x*6}deg`); document.documentElement.style.setProperty('--hero-y',`${y*-4}deg`); document.documentElement.style.setProperty('--grid-x',`${x*14}px`); document.documentElement.style.setProperty('--grid-y',`${y*14}px`); }; window.addEventListener('pointermove',move,{passive:true}); return()=>window.removeEventListener('pointermove',move); },[]);
  useEffect(()=>{ const updateScroll=()=>{ const max=document.documentElement.scrollHeight-window.innerHeight; const progress=max>0?window.scrollY/max:0; setScrollProgress(progress); document.documentElement.style.setProperty('--scroll-shift',`${Math.min(window.scrollY*.045,44)}px`); }; updateScroll(); window.addEventListener('scroll',updateScroll,{passive:true}); return()=>window.removeEventListener('scroll',updateScroll); },[]);
  useEffect(()=>{ const sections=document.querySelectorAll<HTMLElement>('main section[id]'); const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting) setActiveSection(entry.target.id)}),{rootMargin:'-35% 0px -55% 0px',threshold:0}); sections.forEach(section=>io.observe(section)); return()=>io.disconnect(); },[]);
  const activateSignal=()=>{ if(signalBurst) return; setSignalBurst(true); window.setTimeout(()=>setSignalBurst(false),1450); };
  const tilt = (event:MouseEvent<HTMLElement>)=>{ const card=event.currentTarget; const rect=card.getBoundingClientRect(); card.style.setProperty('--tilt-x',`${((event.clientY-rect.top)/rect.height-.5)*-9}deg`); card.style.setProperty('--tilt-y',`${((event.clientX-rect.left)/rect.width-.5)*9}deg`); card.style.setProperty('--glow-x',`${((event.clientX-rect.left)/rect.width)*100}%`); card.style.setProperty('--glow-y',`${((event.clientY-rect.top)/rect.height)*100}%`); };
  const resetTilt = (event:MouseEvent<HTMLElement>)=>{ const card=event.currentTarget; card.style.setProperty('--tilt-x','0deg'); card.style.setProperty('--tilt-y','0deg'); };
  const nav=[['About','#about'],['Work','#work'],['Stack','#stack'],['Education','#education'],['Contact','#contact']];
  return <main>
    <div className="scroll-progress" style={{transform:`scaleX(${scrollProgress})`}} aria-hidden="true"/>
    <div className="grain" aria-hidden="true"/><div className="cursor-aura" aria-hidden="true"/>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Aditya home">A<span>.</span></a>
      <nav className="desktop-nav">{nav.map(([label,href])=><a key={href} href={href} className={activeSection===href.slice(1)?'is-active':''}>{label}</a>)}</nav>
      <div className="nav-actions"><button className="theme-toggle" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle colour theme">{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}<span>{theme==='dark'?'LIGHT':'DARK'}</span></button><button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
    </header>
    {menu&&<nav className="mobile-nav">{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}<ArrowUpRight size={16}/></a>)}</nav>}

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div initial={reduceMotion?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></motion.div>
        <motion.p className="hero-kicker" initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} transition={{delay:.12}}>DATA SCIENCE & MACHINE LEARNING · IIT MADRAS</motion.p>
        <motion.h1 initial={reduceMotion?false:{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.16,ease:[.22,1,.36,1]}}>Building intelligent<br/><em>things that matter.</em></motion.h1>
        <motion.p className="hero-intro" initial={reduceMotion?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.3,duration:.7}}>I’m ADITYA — a data science student and developer exploring the space between machine learning, software and real-world problem solving.</motion.p>
        <motion.div className="hero-ctas" initial={reduceMotion?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.42}}><a className="button button-solid" href="#work">Explore selected work <ArrowUpRight size={17}/></a><a className="text-link" href="/Aditya_Yash_Raj_Resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowDown size={15}/></a><a className="text-link" href="mailto:23f2000974@ds.study.iitm.ac.in">Let’s talk <ArrowUpRight size={15}/></a></motion.div>
        <motion.div className="hero-meta" initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}><div><b>BS</b><span>Data Science & Applications</span></div><i/><div><b>PYTHON</b><span>Machine learning & systems</span></div><i/><div><b>INDIA</b><span>Building from curiosity</span></div></motion.div>
      </div>
      <motion.div className={`hero-art ${signalBurst?'signal-burst':''}`} initial={reduceMotion?false:{opacity:0,scale:.88}} animate={{opacity:1,scale:1}} transition={{duration:1.2,delay:.2,ease:[.16,1,.3,1]}} aria-label="Abstract animated orbital sculpture representing data and intelligence">
        <div className="art-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><button className="core" onClick={activateSignal} aria-label="Activate signal" aria-pressed={signalBurst}><div className="core-inner"/><span className="core-glint"/></button><div className="signal-status" aria-live="polite">{signalBurst?'SIGNAL / ONLINE':'CLICK CORE / ACTIVATE'}</div><div className="orbit-node node-a"/><div className="orbit-node node-b"/><div className="orbit-node node-c"/><div className="float-label label-ai"><BrainCircuit size={15}/> INTELLIGENCE</div><div className="float-label label-code"><Code2 size={15}/> SYSTEMS</div><div className="float-label label-data"><Database size={15}/> DATA</div><div className="art-index">FIG. 001 <span>—</span> SIGNAL / SYSTEM</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    </section>

    <div className="signal-tape" aria-label="Core practice areas">
      <div className="signal-track">
        <div className="signal-set"><span>DATA → DECISIONS</span><i>✦</i><span>MODELS → MEANING</span><i>✦</i><span>CODE → CRAFT</span><i>✦</i><span>CURIOUS BY DEFAULT</span><i>✦</i><span>BUILDING IN PUBLIC</span><i>✦</i></div>
        <div className="signal-set" aria-hidden="true"><span>DATA → DECISIONS</span><i>✦</i><span>MODELS → MEANING</span><i>✦</i><span>CODE → CRAFT</span><i>✦</i><span>CURIOUS BY DEFAULT</span><i>✦</i><span>BUILDING IN PUBLIC</span><i>✦</i></div>
      </div>
    </div>

    <section className="intro-band section-wrap" id="about"><div className="section-label"><span>01 / ABOUT</span><span className="label-rule"/></div><div className="intro-grid"><h2 data-reveal>Curiosity is the<br/><em>starting point.</em></h2><div className="intro-body" data-reveal><p>I’m pursuing a <strong>BS in Data Science and Applications at IIT Madras</strong>. I enjoy turning raw data and complex ideas into useful systems — from training computer-vision models to building backend applications.</p><p>My work moves across experimentation, engineering and deployment. I value thoughtful problem-solving, measurable evaluation and making technology useful beyond the notebook.</p><a className="text-link" href="https://github.com/23f2000974" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15}/></a></div></div></section>

    <section className="work-section section-wrap" id="work"><div className="section-head"><div><div className="section-label"><span>02 / SELECTED WORK</span><span className="label-rule"/></div><h2 data-reveal>Things I’ve <em>built.</em></h2></div><a className="text-link all-work" href="https://github.com/23f2000974" target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={15}/></a></div>
      <div className="project-list">{projects.map((p,i)=><motion.article key={p.n} className={`project-card ${p.featured?'project-featured':''}`} onMouseMove={tilt} onMouseLeave={resetTilt} initial={reduceMotion?false:{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.7,delay:i*.06,ease:[.22,1,.36,1]}}>
        <div className={`project-art art-${p.art}`}><div className="art-no">{p.n}</div>{p.art==='surface'?<><div className="scan-lines"/><div className="surface-slab"><span/></div><div className="surface-mask"/></>:p.art==='nlp'?<><div className="word-cloud"><b>text</b><span>signal</span><i>classify</i><small>features</small><strong>TF–IDF</strong></div><div className="mini-bars"><i/><i/><i/><i/><i/></div></>:p.art==='med'?<><div className="med-cross">+</div><div className="med-window"><span/><span/><span/><b>CARE / FLOW</b></div></>:p.art==='otp'?<><div className="otp-lock">⌑</div><div className="otp-digits"><i/><i/><i/><i/><i/><i/></div><div className="otp-caption">VERIFY / ACCESS</div></>:<><div className="quiz-rings"/><div className="quiz-tile">Q<span>?</span></div></>}</div>
        <div className="project-info"><div className="project-topline"><span>{p.type}</span>{p.featured&&<span className="featured-tag">FEATURED</span>}</div><h3>{p.title}</h3><p className="project-desc">{p.desc}</p><ul className="project-details">{p.details.map(d=><li key={d}>{d}</li>)}</ul><div className="project-bottom"><div className="tag-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links">{p.repo&&<a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`}><Github size={17}/></a>}{p.live&&<a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}><ExternalLink size={17}/></a>}</div></div></div>
      </motion.article>)}</div>
    </section>

    <section className="stack-section section-wrap" id="stack"><div className="section-label"><span>03 / TOOLKIT</span><span className="label-rule"/></div><div className="stack-heading"><h2 data-reveal>Tools of the <em>trade.</em></h2><p data-reveal>A growing toolkit for exploring ideas, building models and shipping applications.</p></div><div className="skill-grid">{skills.map((s,i)=><div className="skill-card" data-reveal key={s.title}><div className="skill-card-head"><span>0{i+1}</span><h3>{s.title}</h3><ArrowUpRight size={16}/></div><div className="skill-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></section>

    <section className="education-section section-wrap" id="education"><div className="section-label"><span>04 / EDUCATION & RECOGNITION</span><span className="label-rule"/></div><div className="education-grid"><div><h2 data-reveal>Learning in<br/><em>progress.</em></h2><p className="edu-note" data-reveal>Building strong foundations while putting ideas into practice.</p></div><div className="edu-record" data-reveal><div className="edu-date">SEP 2023 — DEC 2027</div><h3>Bachelor of Science</h3><p>Data Science and Applications</p><p className="edu-school">Indian Institute of Technology Madras</p><div className="edu-chips"><span>Python · S Grade Department Topper</span><span>GPA 6.61 · as listed in resume</span></div></div></div><div className="cert-row" data-reveal><span>CERTIFICATIONS</span><p>SQL (Basic & Intermediate) · HackerRank</p><p>Data Analytics Job Simulation · Deloitte Australia</p><p>Foundation Certificate · IIT Madras</p></div></section>

    <section className="contact-section section-wrap" id="contact"><div className="contact-orb"/><div className="section-label"><span>05 / CONTACT</span><span className="label-rule"/></div><div className="contact-content"><p className="contact-kicker">HAVE A PROJECT, ROLE OR IDEA?</p><h2>Let’s make<br/><em>something matter.</em></h2><a className="button button-solid contact-button" href="mailto:23f2000974@ds.study.iitm.ac.in">Start a conversation <ArrowUpRight size={18}/></a></div><div className="contact-bottom"><span>BASED IN INDIA · OPEN TO GLOBAL COLLABORATION</span><a href="mailto:23f2000974@ds.study.iitm.ac.in">23f2000974@ds.study.iitm.ac.in</a></div></section>

    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home">A<span>.</span></a><span className="footer-note">DESIGNED TO EVOLVE. BUILT WITH INTENT.</span><div className="socials"><a href="https://github.com/23f2000974" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/mythylpink7yash" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:23f2000974@ds.study.iitm.ac.in" aria-label="Email"><Mail size={17}/></a></div><span className="copyright">© {new Date().getFullYear()} ADITYA</span></footer>
    <a className={`back-to-top ${scrollProgress>.12?'is-visible':''}`} href="#home" aria-label="Back to top"><ArrowUp size={17}/><span>TOP</span></a>
  </main>;
}
