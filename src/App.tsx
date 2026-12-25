const skills = ['React','Next.js','TypeScript','Node.js','NestJS','PostgreSQL','MongoDB','Prisma','Docker','WordPress','Shopify','Tailwind CSS']
const projects = [
 {name:'ShebaCare', desc:'Doctor appointment platform with patient, doctor and admin roles, OTP/Google login, Stripe booking, double-booking protection, dashboards and email notifications.', stack:'Next.js · NestJS · PostgreSQL · Prisma · Stripe', links:[['Live site','https://shebacare-frontend.vercel.app'],['Frontend repo','https://github.com/mahammadshariaralamsarker/shebacare-frontend'],['Backend repo','https://github.com/mahammadshariaralamsarker/shebacare-backend']]},
 {name:'SupportOS', desc:'AI support system for online shops: COD confirmation, fake-order detection and Messenger/WhatsApp customer support in one admin + shop panel.', stack:'Next.js · NestJS · PostgreSQL · Prisma · Docker', links:[['GitHub','https://github.com/mahammadshariaralamsarker']]},
 {name:'Medi-Mart', desc:'Medicine e-commerce application with product catalogue, cart, orders and role-based management.', stack:'React · Node.js · Express · MongoDB', links:[['GitHub','https://github.com/mahammadshariaralamsarker']]},
 {name:'Bike Management', desc:'Bike service and management system with bookings, service tracking and admin workflows.', stack:'React · TypeScript · Node.js · PostgreSQL', links:[['GitHub','https://github.com/mahammadshariaralamsarker']]},
]
export default function App(){
 return <main>
  <nav><a className="logo" href="#top">Shariar<span>.</span></a><div><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div></nav>
  <section className="hero" id="top">
   <p className="eyebrow">Dhaka, Bangladesh · Available for opportunities</p>
   <h1>Mahammad Shariar<br/>Alam Sarker</h1>
   <h2>Senior Web Developer building fast, reliable web products.</h2>
   <p className="lead">About 2 years building full-stack applications with React, Next.js, NestJS and PostgreSQL — from e-commerce and booking platforms to AI-assisted support tools. Currently Senior Web Developer &amp; Instructor at E-Learning and Earning Ltd.</p>
   <div className="cta"><a className="btn" href="#work">View projects</a><a className="btn ghost" href="mailto:mahammadshariaralam@gmail.com">Email me</a></div>
   <div className="stats"><div><strong>2+</strong><span>years experience</span></div><div><strong>4</strong><span>featured projects</span></div><div><strong>12+</strong><span>core technologies</span></div></div>
  </section>
  <section id="work"><p className="eyebrow">Selected work</p><h3>Projects</h3><div className="grid">{projects.map(p=><article key={p.name}><h4>{p.name}</h4><p>{p.desc}</p><p className="stack">{p.stack}</p><div className="links">{p.links.map(([t,u])=><a key={t} href={u} target="_blank" rel="noreferrer">{t} ↗</a>)}</div></article>)}</div></section>
  <section id="experience"><p className="eyebrow">Career</p><h3>Experience</h3>
   <div className="job"><div><h4>Senior Web Developer &amp; Instructor</h4><p>E-Learning and Earning Ltd.</p></div><span>2026 — Present</span></div>
   <div className="job"><div><h4>Backend Developer</h4><p>Softvence, Betopia Group · 14 months</p></div><span>2025 — 2026</span></div>
   <div className="job"><div><h4>BSc in Computer Science &amp; Engineering (final year)</h4><p>Institute of Science and Technology (IST), Dhaka · National University</p></div><span>2021 — Present</span></div>
  </section>
  <section id="skills"><p className="eyebrow">Toolbox</p><h3>Skills</h3><div className="chips">{skills.map(s=><span key={s}>{s}</span>)}</div></section>
  <section id="contact" className="contact"><p className="eyebrow">Contact</p><h3>Let&apos;s build something useful.</h3>
   <p><a href="mailto:mahammadshariaralam@gmail.com">mahammadshariaralam@gmail.com</a></p>
   <p><a href="tel:+8801856512495">01856512495</a></p>
   <p><a href="https://shariaralam.me" target="_blank" rel="noreferrer">shariaralam.me</a> · <a href="https://github.com/mahammadshariaralamsarker" target="_blank" rel="noreferrer">GitHub</a></p>
  </section>
  <footer>© {new Date().getFullYear()} Mahammad Shariar Alam Sarker</footer>
 </main>
}
