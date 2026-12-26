import React from "react";
import { Link } from "react-router-dom";
import { socialMediaUrl, contactDetails } from "../Details";
function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-teal-700 via-teal-800 to-cyan-800 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold">Shariar<span className="text-teal-400">.</span></p>
          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            Full-Stack Developer building modern web applications and AI-assisted
            products from Dhaka, Bangladesh.
          </p>
        </div>
        <div>
          <p className="font-bold">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-400">
            <li><Link className="hover:text-teal-300" to="/">Home</Link></li>
            <li><Link className="hover:text-teal-300" to="/about">About</Link></li>
            <li><Link className="hover:text-teal-300" to="/technologies">Technologies</Link></li>
            <li><Link className="hover:text-teal-300" to="/projects">Projects</Link></li>
            <li><Link className="hover:text-teal-300" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Get in touch</p>
          <a href={`mailto:${contactDetails.email}`} className="mt-3 block break-all text-sm text-gray-400 hover:text-teal-300">{contactDetails.email}</a>
          <a href={`https://wa.me/880${contactDetails.whatsapp.slice(1)}`} target="_blank" rel="noreferrer" className="mt-2 block text-sm text-gray-400 hover:text-teal-300">WhatsApp: {contactDetails.whatsapp}</a>
          <a href={`tel:${contactDetails.phone}`} className="mt-2 block text-sm text-gray-400 hover:text-teal-300">Secondary: {contactDetails.phone}</a>
          <div className="mt-4 flex gap-4 text-sm font-semibold">
            <a href={socialMediaUrl.github} target="_blank" rel="noreferrer" className="text-teal-300 hover:underline">GitHub</a>
            <a href={socialMediaUrl.facebook} target="_blank" rel="noreferrer" className="text-teal-300 hover:underline">Facebook</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Mahammad Shariar Alam Sarker · Built with React &amp; Tailwind CSS
      </div>
    </footer>
  );
}
export default Footer;
