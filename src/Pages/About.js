import React from "react";
import Work from "../Components/Work";
import { personalDetails, workDetails, eduDetails } from "../Details";

function About() {
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">About</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">
          Developer, instructor, <span className="bg-clip-text bg-gradient text-transparent">builder.</span>
        </h1>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-gray-100">
            <p className="text-content leading-relaxed text-lg">{personalDetails.about}</p>
            {[
              ["Frontend Development", "React, Next.js, TypeScript, Redux and Tailwind CSS — responsive dashboards, e-commerce interfaces and admin panels."],
              ["Backend Development", "Node.js, Express and NestJS with PostgreSQL, MongoDB, Prisma, TypeORM and Redis — REST APIs, JWT authentication, role-based access and secure business logic."],
              ["WordPress & Shopify", "Built and customized many WordPress websites and Shopify stores for real clients, and now building a Shopify app."],
              ["AI & Automation", "n8n workflows, API-connected AI chatbots, RAG document bots and AI email assistants, with human approval for risky actions."],
              ["Currently Building: SupportOS", "AI customer support for online shops — COD confirmation, fake-order detection, Messenger & WhatsApp inbox, separate Admin and Shop panels."],
              ["Deployment", "Docker, VPS, Vercel, Render and Supabase — from local development to production."],
            ].map(([title, text]) => (
              <div key={title} className="mt-6 border-t border-gray-100 pt-5">
                <h3 className="font-bold text-gray-900">{title}</h3>
                <p className="mt-1 leading-relaxed text-content">{text}</p>
              </div>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-900 to-teal-900 p-8 text-white shadow-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal-300 ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" /> Currently
            </p>
            <p className="mt-4 text-2xl font-extrabold">Senior Web Developer</p>
            <p className="text-gray-300">E-Learning and Earning Ltd.</p>
            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <p className="font-bold text-white">WordPress &amp; Shopify</p>
                <p className="mt-1 leading-relaxed text-gray-200">Built and customized many WordPress websites and Shopify stores for real clients.</p>
              </div>
              <div>
                <p className="font-bold text-white">Shopify App Development</p>
                <p className="mt-1 leading-relaxed text-gray-200">Now building a Shopify app with SupportOS — AI support, COD confirmation and fake-order detection for shops.</p>
              </div>
              <div>
                <p className="font-bold text-white">AI Automation</p>
                <p className="mt-1 leading-relaxed text-gray-200">n8n workflows and API-connected AI chatbots at work.</p>
              </div>
            </div>
            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <p className="font-bold text-white">Core Stack</p>
                <p className="mt-1 leading-relaxed text-gray-200">React · Next.js · TypeScript · NestJS · PostgreSQL · MongoDB · Docker</p>
              </div>
              <div>
                <p className="font-bold text-white">Projects</p>
                <p className="mt-1 leading-relaxed text-gray-200">SupportOS, ShebaCare, Medi Mart, Bike Management and more complete products.</p>
              </div>
              <div>
                <p className="font-bold text-white">Experience</p>
                <p className="mt-1 leading-relaxed text-gray-200">About 2 years building production web applications, dashboards and e-commerce.</p>
              </div>
            </div>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-sm uppercase tracking-widest text-gray-200 font-bold">Studying</p>
              <p className="mt-2 font-semibold">BSc CSE, Final Year</p>
              <p className="text-gray-300">Institute of Science and Technology, Dhaka</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mt-16 animate-fade-up delay-1">
        <h2 className="text-3xl md:text-4xl font-extrabold text-dark-heading">Work Experience</h2>
        <div className="mt-6 rounded-[2rem] bg-white p-6 md:p-8 shadow-sm ring-1 ring-gray-100">
          {React.Children.toArray(workDetails.map(({ Position, Company, Location, Type, Duration }) => (
            <Work position={Position} company={Company} location={Location} type={Type} duration={Duration} />
          )))}
        </div>
      </section>

      <section className="relative mt-16 animate-fade-up delay-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-dark-heading">Education</h2>
        <div className="mt-6 rounded-[2rem] bg-white p-6 md:p-8 shadow-sm ring-1 ring-gray-100">
          {React.Children.toArray(eduDetails.map(({ Position, Company, Location, Type, Duration }) => (
            <Work position={Position} company={Company} location={Location} type={Type} duration={Duration} />
          )))}
        </div>
      </section>
    </main>
  );
}
export default About;
