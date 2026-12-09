import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, Menu, Moon, Sun, X } from "lucide-react";
import "./App.css";

const projects = [
  { title:"VedaSphere", category:"AI / Web Application", description:"A modern web platform for exploring Vedic knowledge through an accessible interface and AI-powered conversation.", stack:["React","Tailwind CSS","AI API"], github:"https://github.com/Sumatrapal/VedaSphere", live:"https://veda-sphere.vercel.app/", image:"/images/projects/vedasphere.png" },
  { title:"CineMuse", category:"Full Stack / Movie Discovery", description:"A cinematic movie discovery experience with TMDB data, mood-based browsing, and a responsive interface.", stack:["JavaScript","TMDB API","CSS"], github:"https://github.com/Sumatrapal/CineMuse", live:"https://cine-muse-henna.vercel.app/", image:"/images/projects/cinemuse.png" },
  { title:"Expense Tracker", category:"Desktop Application", description:"A practical desktop application for recording and organizing expenses with persistent SQLite storage.", stack:["Python","Tkinter","SQLite"], github:"https://github.com/Sumatrapal/Expense-tracker" },
  { title:"Hospital Webpage", category:"Web Development", description:"A responsive hospital website presenting services and healthcare information through a clear, accessible layout.", stack:["HTML","CSS","JavaScript"], github:"https://github.com/Sumatrapal/Hospital-webpage", live:"https://hospital-webpage-six.vercel.app/", image:"/images/projects/hospital.png" },
];

const skills = [
  { number:"01", title:"Software Engineering", items:["C++","Data Structures","Algorithms","OOP","Problem Solving"] },
  { number:"02", title:"Full Stack", items:["JavaScript","TypeScript","React","Next.js","Angular","Node.js","Express","REST APIs","SQL"] },
  { number:"03", title:"Applied AI", items:["Python","Machine Learning Fundamentals","Data Analysis","AI API Integration","Model Integration"] },
];

const experience = [
  { company:"SACARES Pharmaceuticals", role:"Software Development Intern", period:"18 May 2026 — 2 Jul 2026", mode:"On-site · 45 days", description:"Contributed to website development and an internal workflow management system.", stack:["JavaScript","HTML","CSS","MySQL"] },
  { company:"DAS Solutions", role:"Web Development Intern", period:"8 May 2025 — 8 May 2026", mode:"Internship", description:"Built modern web application features using Angular, React, and REST APIs.", stack:["Angular","React","TypeScript","Node.js","REST APIs","Git"] },
];

const achievements = [
  { rank:"27", suffix:"/149", title:"HackNation 2.0", detail:"Placement among participating teams" },
  { rank:"96", suffix:"/693", title:"IIT Ropar Hackathon", detail:"Selected participant" },
  { rank:"Top 10", suffix:"", title:"Tekathon 3.0", detail:"Competition placement" },
  { rank:"SIH", suffix:"", title:"Smart India Hackathon", detail:"Technical team involvement" },
];

const navItems = [["About","about"],["Expertise","expertise"],["Work","projects"],["Experience","experience"],["Research","research"],["Contact","contact"]];
const currentYear = new Date().getFullYear();

function ThemeToggle({ dark, setDark }) {
  return <button className="icon-button" type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setDark((value) => !value)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>;
}

function App() {
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const entrance = reducedMotion ? {} : { initial:{ opacity:0, y:24 }, animate:{ opacity:1, y:0 } };

  return (
    <>
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="wordmark" href="#top" aria-label="Sumatra Pal, top">SUMATRA PAL<span>.</span></a>
          <div className="nav-links">{navItems.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
          <div className="nav-actions"><ThemeToggle dark={dark} setDark={setDark}/><button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen((value)=>!value)}>{menuOpen?<X size={20}/>:<Menu size={20}/>}</button></div>
        </nav>
        {menuOpen && <div className="mobile-menu">{navItems.map(([label,id]) => <a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}</div>}
      </header>
      <main id="top">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <motion.div className="hero-copy" {...entrance} transition={{duration:0.7}}>
            <p className="eyebrow">HELLO, I'M SUMATRA</p>
            <h1 id="hero-title">Building ideas into intelligent <em>software.</em></h1>
            <p className="hero-intro">Computer Science engineer focused on software development, full-stack engineering and practical AI applications.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16}/></a><a className="button button-secondary" href="/resume.pdf" download>Download resume <Download size={16}/></a></div>
            <div className="role-list" aria-label="Professional positioning"><span>SOFTWARE ENGINEER</span><i/><span>FULL STACK</span><i/><span>APPLIED AI</span></div>
          </motion.div>
          <motion.div className="portrait-placeholder" aria-label="Portrait photograph placeholder" {...entrance} transition={{duration:0.8,delay:0.12}}>
            <div className="portrait-index">SP / 01</div><div className="portrait-monogram">SP</div><p>Portrait photograph<br/>to be added</p>
          </motion.div>
        </section>

        <section id="about" className="about section-pad">
          <p className="section-index">01 / INTRODUCTION</p>
          <div className="about-grid"><h2>I’m a Computer Science Engineering student who enjoys turning complex problems into useful digital products.</h2><div className="about-copy"><p>My experience spans full-stack development, software engineering, application development and early-stage AI/ML exploration.</p><p>I enjoy understanding how products work beneath the interface—from architecture and APIs to data, algorithms and user experience.</p></div></div>
        </section>

        <section id="expertise" className="expertise section-pad">
          <div className="section-heading"><p className="section-index">02 / EXPERTISE</p><h2>Three areas.<br/>One engineering practice.</h2></div>
          <div className="skill-grid">{skills.map((group)=><motion.article className="skill-card" key={group.title} initial={reducedMotion?false:{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}}><div className="skill-number">{group.number}</div><h3>{group.title}</h3><ul>{group.items.map((item)=><li key={item}>{item}</li>)}</ul></motion.article>)}</div>
        </section>

        <section id="projects" className="projects section-pad">
          <div className="section-heading projects-heading"><p className="section-index">03 / SELECTED WORK</p><h2>Projects built to<br/><em>solve problems.</em></h2></div>
          <div className="project-grid">{projects.map((project,index)=><motion.article className={`project-card project-card-${index+1}`} key={project.title} initial={reducedMotion?false:{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}}><div className="project-media">{project.image?<img src={project.image} alt={`${project.title} application screenshot`} loading="lazy"/>:<div className="desktop-placeholder"><span>PY</span><p>Desktop application</p></div>}<span className="project-number">{String(index+1).padStart(2,"0")}</span></div><div className="project-body"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tech-list">{project.stack.map((tech)=><span key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>{project.live&&<a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}</div></div></motion.article>)}</div>
        </section>

        <section id="experience" className="experience section-pad">
          <div className="section-heading"><p className="section-index">04 / EXPERIENCE</p><h2>Learning through<br/>real work.</h2></div>
          <div className="timeline">{experience.map((item)=><article className="timeline-item" key={item.company}><div className="timeline-meta"><p>{item.period}</p><span>{item.mode}</span></div><div className="timeline-content"><p className="company">{item.company}</p><h3>{item.role}</h3><p>{item.description}</p><div className="tech-list">{item.stack.map((tech)=><span key={tech}>{tech}</span>)}</div></div></article>)}</div>
        </section>

        <section id="research" className="research section-pad">
          <div className="research-mark">RESEARCH / 01</div>
          <div className="research-grid"><div><p className="section-index">05 / RESEARCH</p><h2>FoodChain <em>AI</em></h2></div><div className="research-copy"><p className="research-title">Context-Aware Prioritization for Efficient First-Claim Surplus Food Redistribution</p><p>A community-focused research concept exploring how context-aware prioritization could help redistribute surplus food more efficiently.</p><div className="research-method"><span>Swift / SwiftUI</span><span>Firebase</span><span>Classification concepts</span><span>Context prioritization</span></div><p className="status"><strong>Presentation status:</strong> Accepted for online presentation at ARISE-2026 and selected for IMPACT 2026. Publication status should be confirmed before citation.</p></div></div>
        </section>

        <section id="achievements" className="achievements section-pad">
          <div className="section-heading"><p className="section-index">06 / ACHIEVEMENTS</p><h2>Beyond the<br/>classroom.</h2></div>
          <div className="achievement-grid">{achievements.map((item)=><article className="achievement" key={item.title}><div className="achievement-rank">{item.rank}<small>{item.suffix}</small></div><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
        </section>

        <section className="education section-pad"><p className="section-index">07 / EDUCATION</p><div className="education-row"><h2>Chandigarh University</h2><div><h3>Bachelor of Engineering</h3><p>Computer Science Engineering · Expected 2028</p></div></div></section>

        <section id="contact" className="contact section-pad"><p className="section-index">08 / CONTACT</p><h2>Let’s build<br/><em>something meaningful.</em></h2><a className="contact-email" href="mailto:sumatrapal10@gmail.com">sumatrapal10@gmail.com <ArrowUpRight size={22}/></a><div className="contact-links"><a href="https://github.com/Sumatrapal" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sumatrapal/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:sumatrapal10@gmail.com"><Mail size={18}/> Email</a></div></section>
      </main>
      <footer className="footer section-pad"><a className="wordmark" href="#top">SUMATRA PAL<span>.</span></a><p>© {currentYear} Sumatra Pal</p><a href="#top">Back to top <ArrowDown size={14}/></a></footer>
    </>
  );
}

export default App;
