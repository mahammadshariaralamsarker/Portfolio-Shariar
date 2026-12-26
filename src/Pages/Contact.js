import React from "react";
import { contactDetails, socialMediaUrl } from "../Details";

function Contact() {
  const { email, phone, whatsapp } = contactDetails;
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
      <section className="relative mx-auto max-w-3xl text-center animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-600">Contact</p>
        <h1 className="mt-2 text-4xl md:text-6xl font-extrabold text-dark-heading leading-tight">
          Let&apos;s build something <span className="bg-clip-text bg-gradient text-transparent">great</span>
        </h1>
        <p className="mt-4 text-content text-lg">
          Have a project, a job opportunity, or a shop that needs smarter support?
          My inbox is open.
        </p>
        <div className="mt-10 grid sm:grid-cols-3 gap-5 text-left">
          <a href={`mailto:${email}`} className="rounded-[1.75rem] bg-white p-7 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1.5 hover:shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Email</p>
            <p className="mt-2 break-all font-bold text-gray-900">{email}</p>
          </a>
          <a href={`https://wa.me/880${whatsapp.slice(1)}`} target="_blank" rel="noreferrer" className="rounded-[1.75rem] bg-gray-900 p-7 text-white shadow-xl transition hover:-translate-y-1.5">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">WhatsApp</p>
            <p className="mt-2 font-bold">{whatsapp}</p>
          </a>
          <a href={`tel:${phone}`} className="rounded-[1.75rem] bg-white p-7 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1.5 hover:shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Secondary Number</p>
            <p className="mt-2 font-bold text-gray-900">{phone}</p>
          </a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={socialMediaUrl.github} target="_blank" rel="noreferrer" className="rounded-full bg-gradient px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">GitHub</a>
          <a href={socialMediaUrl.facebook} target="_blank" rel="noreferrer" className="rounded-full border-2 border-gray-900 px-7 py-3.5 font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white">Facebook</a>
        </div>
        <p className="mt-8 text-sm text-gray-400">Dhaka, Bangladesh · Usually replies within a day</p>
      </section>
    </main>
  );
}
export default Contact;
