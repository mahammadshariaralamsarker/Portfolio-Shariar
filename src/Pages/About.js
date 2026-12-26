import React from "react";
import Work from "../Components/Work";
import { personalDetails, workDetails, eduDetails } from "../Details";

function About() {
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-600">About</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">
          Developer, instructor, <span className="bg-clip-text bg-gradient text-transparent">builder.</span>
        </h1>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-gray-100">
            <p className="text-content leading-relaxed text-lg">{personalDetails.about}</p>
            <p className="mt-4 text-content leading-relaxed">
              Right now I am actively building <strong>SupportOS</strong> — AI customer
              support for online shops with COD confirmation, fake-order detection,
              Messenger &amp; WhatsApp inbox, and human approval for risky actions. I also build AI automation at work — n8n workflows and an API-connected Claude booking chatbot — plus RAG document bots and AI email assistants.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-900 via-gray-800 to-cyan-900 p-8 text-white shadow-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300 ring-1 ring-white/15">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Currently
            </p>
            <p className="mt-4 text-2xl font-extrabold">Senior Web Developer</p>
            <p className="text-gray-300">E-Learning and Earning Ltd.</p>
            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div>
                <p className="font-bold text-white">WordPress &amp; Shopify</p>
                <p className="mt-1 leading-relaxed text-gray-400">Built and customized many WordPress websites and Shopify stores for real clients.</p>
              </div>
              <div>
                <p className="font-bold text-white">Shopify App Development</p>
                <p className="mt-1 leading-relaxed text-gray-400">Now building a Shopify app with SupportOS — AI support, COD confirmation and fake-order detection for shops.</p>
              </div>
              <div>
                <p className="font-bold text-white">AI Automation</p>
                <p className="mt-1 leading-relaxed text-gray-400">n8n workflows and API-connected AI chatbots at work.</p>
              </div>
            </div>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-sm uppercase tracking-widest text-gray-400 font-bold">Studying</p>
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
