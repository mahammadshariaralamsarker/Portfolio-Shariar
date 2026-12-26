import React, { useState } from "react";
import { contactDetails, socialMediaUrl } from "../Details";

function Contact() {
  const { email, phone, whatsapp } = contactDetails;
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const sendWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Shariar, I am ${form.name || "..."}. ${form.subject ? form.subject + " — " : ""}${form.message}`
    );
    window.open(`https://wa.me/880${whatsapp.slice(1)}?text=${text}`, "_blank");
  };
  const sendEmail = () => {
    const subject = encodeURIComponent(form.subject || "Hello Shariar");
    const body = encodeURIComponent(`Hi Shariar,\n\n${form.message}\n\n— ${form.name}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const cards = [
    { label: "WhatsApp", value: whatsapp, sub: "Fastest reply", href: `https://wa.me/880${whatsapp.slice(1)}`, dark: true },
    { label: "Secondary Number", value: phone, sub: "Call anytime", href: `tel:${phone}` },
    { label: "Email", value: email, sub: "For job & project details", href: `mailto:${email}` },
    { label: "Location", value: "Dhaka, Bangladesh", sub: "Remote friendly, worldwide", href: null },
  ];

  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-600">Contact</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading leading-tight">
          Let&apos;s build something <span className="bg-clip-text bg-gradient text-transparent">great together</span>
        </h1>
        <p className="mt-3 text-content text-lg max-w-2xl">
          Have a project, a job opportunity, or a shop that needs smarter support?
          Message me on WhatsApp or send an email — I usually reply within a day.
        </p>
      </section>

      <section className="relative mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
          {cards.map((c, i) => {
            const inner = (
              <>
                <p className={`text-xs font-bold uppercase tracking-widest ${c.dark ? "text-emerald-300" : "text-teal-600"}`}>{c.label}</p>
                <p className={`mt-2 break-all text-lg font-extrabold ${c.dark ? "text-white" : "text-gray-900"}`}>{c.value}</p>
                <p className={`mt-1 text-sm ${c.dark ? "text-gray-400" : "text-gray-500"}`}>{c.sub}</p>
              </>
            );
            const cls = `animate-fade-up rounded-[1.75rem] p-6 transition hover:-translate-y-1.5 ${c.dark ? "bg-gray-900 shadow-xl" : "bg-white shadow-sm ring-1 ring-gray-100 hover:shadow-xl"}`;
            return c.href ? (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls} style={{ animationDelay: `${i * 0.07}s` }}>{inner}</a>
            ) : (
              <div key={c.label} className={cls} style={{ animationDelay: `${i * 0.07}s` }}>{inner}</div>
            );
          })}
          <div className="flex gap-3">
            <a href={socialMediaUrl.github} target="_blank" rel="noreferrer" className="flex-1 rounded-full bg-gradient py-3.5 text-center font-semibold text-white shadow-lg transition hover:-translate-y-0.5">GitHub</a>
            <a href={socialMediaUrl.facebook} target="_blank" rel="noreferrer" className="flex-1 rounded-full border-2 border-gray-900 py-3.5 text-center font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white">Facebook</a>
          </div>
        </div>

        <div className="lg:col-span-3 animate-fade-up delay-1 rounded-[2rem] bg-white p-7 md:p-9 shadow-sm ring-1 ring-gray-100">
          <h2 className="text-2xl font-extrabold text-gray-900">Send a message</h2>
          <p className="mt-1 text-sm text-gray-500">Fill this in, then send it straight to my WhatsApp or email.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3.5 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100" />
            <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject (job / project)" className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3.5 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100" />
          </div>
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message..." rows="6" className="mt-4 w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3.5 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100" />
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={sendWhatsApp} className="rounded-full bg-emerald-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-500">
              Send on WhatsApp
            </button>
            <button onClick={sendEmail} className="rounded-full bg-gradient px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
              Send by Email
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Contact;
