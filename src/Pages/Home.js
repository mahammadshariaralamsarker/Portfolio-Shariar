import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import TechLogos from "../Components/TechLogos";
import { personalDetails, socialMediaUrl, projectDetails, contactDetails } from "../Details";

function Home() {
  const { name, tagline, img } = personalDetails;
  const heroRef = useRef();
  const imgRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "Power3.easeOut" } });
    tl.from(heroRef.current.children, {
      y: 28, opacity: 0, duration: 0.8, stagger: 0.1,
    }).from(imgRef.current, { y: 28, opacity: 0, duration: 0.8 }, "-=0.5");
  }, []);

  const skills = [
    ["react", "React"], ["nextdotjs", "Next.js"], ["typescript", "TypeScript"],
    ["nestjs", "NestJS"], ["postgresql", "PostgreSQL"], ["mongodb", "MongoDB"],
    ["docker", "Docker"], ["wordpress", "WordPress"], ["shopify", "Shopify"], ["n8n", "n8n AI Automation"],
  ];
  const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "10+", label: "Projects Built" },
    { value: "3", label: "Roles: Frontend · Backend · Instructor" },
  ];
  const [selected, setSelected] = useState(null);
  const featured = ["SupportOS", "ShebaCare", "Medi Mart"].map((t) => projectDetails.find((p) => p.title === t)).filter(Boolean);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-32 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl" />

      <section className="container mx-auto max-width section relative md:flex justify-between items-center gap-12 px-4 pt-10 md:pt-16 pb-16">
        <div ref={heroRef} className="md:w-3/5">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700">
            <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
            Available for new opportunities · Dhaka, Bangladesh
          </p>
          <h1 className="mb-3 text-xl md:text-2xl font-semibold text-dark-heading">
            Hi, 👋 My name is
          </h1>
          <h1 className="text-4xl bg-clip-text bg-gradient text-transparent md:text-6xl xl:text-6xl xl:leading-tight font-extrabold mb-5">
            Shariar Alam
          </h1>
          <h2 className="text-lg text-content md:text-2xl xl:leading-relaxed font-medium max-w-2xl">
            {tagline}
          </h2>
          <p className="mt-4 text-content max-w-2xl leading-relaxed">
            Senior Web Developer at E-Learning and Earning Ltd. Frontend: React,
            Next.js, TypeScript, Redux, Tailwind CSS. Backend: Node.js, Express,
            NestJS, PostgreSQL, MongoDB, Prisma, TypeORM, Redis, JWT and role-based
            access. I have built many WordPress websites and Shopify stores, now
            building a Shopify app, plus n8n AI automation, AI chatbots, dashboards,
            booking systems and Docker deployment — from database to production.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="rounded-full bg-gradient px-7 py-3.5 font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:shadow-xl">
              View Projects →
            </Link>
            <Link to="/contact" className="rounded-full border-2 border-gray-900 px-7 py-3.5 font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white">
              Contact Me
            </Link>
            <a href={socialMediaUrl.github} target="_blank" rel="noreferrer" className="rounded-full border-2 border-gray-300 px-7 py-3.5 font-semibold text-dark-heading transition hover:border-gray-500">
              GitHub
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <a href={`https://wa.me/880${contactDetails.whatsapp.slice(1)}`} target="_blank" rel="noreferrer" className="text-teal-700 hover:underline">WhatsApp: {contactDetails.whatsapp}</a>
            <a href={`tel:${contactDetails.phone}`} className="text-gray-900 hover:underline">Secondary: {contactDetails.phone}</a>
            <a href={`mailto:${contactDetails.email}`} className="text-teal-700 hover:underline">{contactDetails.email}</a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {skills.map(([slug, skill]) => (
              <span key={skill} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:ring-teal-300 hover:text-teal-700">
                <img src={`https://cdn.simpleicons.org/${slug}`} alt="" className="h-4 w-4" loading="lazy" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-0 flex justify-center">
          <div ref={imgRef} className="relative">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient opacity-30 blur-xl" />
            <img
              className="relative h-80 w-72 md:h-[28rem] md:w-96 rounded-[2rem] object-cover object-top bg-white shadow-2xl ring-1 ring-black/5"
              src={img}
              alt={name}
            />
            <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-3 shadow-xl ring-1 ring-gray-100">
              <p className="text-sm font-bold text-gray-900">Full-Stack Developer</p>
              <p className="text-xs text-gray-800">MERN · PERN · Shopify App · AI Automation</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-width relative px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-4xl font-extrabold bg-clip-text bg-gradient text-transparent">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-gray-800">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-width relative px-4 pb-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-900 to-teal-900 text-white shadow-2xl">
          <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal-600/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-teal-500/25 blur-3xl" />
          <div className="relative grid items-center gap-10 px-6 py-10 md:px-12 md:py-14 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-teal-300 ring-1 ring-white/15">
                <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
                Currently Building · In Development
              </p>
              <h2 className="mt-5 text-3xl md:text-5xl font-extrabold leading-tight">
                SupportOS — AI support for online shops
              </h2>
              <p className="mt-4 text-gray-300 leading-relaxed md:text-lg">
                COD order confirmation, fake-order detection, Messenger &amp; WhatsApp
                inbox, and AI replies with human approval for risky actions. Separate
                Admin and Shop panels — heading to the Shopify App Store first, then
                Bangladeshi small shops.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-gray-200 sm:grid-cols-2">
                {["COD order confirmation before dispatch", "Fake-order & risky-order detection", "Messenger & WhatsApp inbox in one place", "AI replies with human approval", "Separate Admin & Shop panels", "Per-shop Facebook Page connection"].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-200/40 text-xs font-bold text-teal-300">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "Gemini AI"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-gray-200 ring-1 ring-white/10">{t}</span>
                ))}
              </div>
              <Link to="/projects" className="mt-7 inline-block rounded-full bg-gradient px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                See the project →
              </Link>
            </div>
            <div className="relative animate-floaty">
              <div className="absolute -inset-3 rounded-[2rem] bg-teal-500/25 blur-2xl" />
              <img
                src={projectDetails.find((p) => p.title === "SupportOS")?.image}
                alt="SupportOS dashboard"
                className="relative w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/20"
              />
              <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-2.5 text-gray-900 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-700">Status</p>
                <p className="text-sm font-extrabold">Facebook connect &amp; AI reply built</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-width relative px-4 pb-16">
        <div className="animate-fade-up">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">AI Automation</p>
          <h2 className="mt-1 text-3xl md:text-4xl font-extrabold text-dark-heading">I build AI automation that does real work</h2>
          <p className="mt-3 text-content text-lg max-w-3xl">
            At my current job and in my own projects, I build n8n automations and
            AI chatbots connected to real APIs — booking assistants, Messenger and
            WhatsApp replies, RAG document bots, and AI email assistants that save
            hours of manual work every week.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ["n8n Workflows", "Multi-step automations connecting APIs, sheets, email and chat — with error handling and retries."],
            ["AI Chatbots", "Messenger, WhatsApp and website bots that answer customers and hand off to a human when needed."],
            ["RAG Document Bots", "Chat with your own documents — embeddings, vector search and grounded answers."],
            ["Booking & Email AI", "API-connected booking assistants and AI email triage that reply, schedule and follow up."],
          ].map(([title, desc], i) => (
            <div key={title} className="animate-fade-up rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1.5 hover:shadow-xl hover:ring-teal-200" style={{ animationDelay: `${i * 0.08}s` }}>
              <p className="text-lg font-bold text-gray-900">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-800">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["n8n", "Gemini AI", "Claude API", "RAG", "Vector Search", "Webhooks", "Messenger API", "WhatsApp API"].map((t) => (
            <span key={t} className="rounded-full bg-teal-50 px-3.5 py-1.5 text-sm font-semibold text-teal-700 ring-1 ring-teal-100">{t}</span>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-width relative px-4 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Selected Work</p>
            <h2 className="mt-1 text-3xl md:text-4xl font-extrabold text-dark-heading">Featured Projects</h2>
          </div>
          <Link to="/projects" className="hidden sm:inline font-semibold text-teal-700 hover:underline">
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <button key={p.id} onClick={() => setSelected(p)} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1.5 hover:shadow-xl">
              <div className="overflow-hidden">
                <img src={p.image} alt={p.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-gray-900">{p.title}</h3>
                <p className="mt-2 overflow-hidden text-sm leading-6 text-gray-800" style={{ display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical" }}>{p.description}</p>
                <p className="mt-auto pt-4 text-sm font-semibold text-teal-700">View details →</p>
              </div>
            </button>
          ))}
        </div>
      </section>
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/70 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="animate-fade-up max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selected.image} alt={selected.title} className="h-64 w-full object-cover" />
              <button onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-900/80 text-xl font-bold text-white transition hover:bg-gray-900">×</button>
            </div>
            <div className="p-7 md:p-9">
              <h3 className="text-3xl font-extrabold text-gray-900">{selected.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-800">{selected.description}</p>
              <TechLogos techstack={selected.techstack} limit={12} />
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={selected.previewLink} target="_blank" rel="noreferrer" className="rounded-full bg-gradient px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">Live Preview</a>
                <a href={selected.githubLink} target="_blank" rel="noreferrer" className="rounded-full bg-gray-900 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5">View Code</a>
                <button onClick={() => setSelected(null)} className="rounded-full border-2 border-gray-200 px-6 py-3 font-semibold text-gray-900 transition hover:border-gray-400">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Home;
