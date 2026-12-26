import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { socialMediaUrl } from "../Details";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
const links = [["/", "Home"], ["/about", "About"], ["/technologies", "Technologies"], ["/projects", "Projects"], ["/contact", "Contact"]];
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { github, facebook, linkdein } = socialMediaUrl;
  const close = () => setIsOpen(false);
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/85 px-5 py-3 backdrop-blur-xl md:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <button onClick={() => setIsOpen(true)} aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-teal-800 ring-1 ring-teal-100 transition active:scale-95 md:hidden">
          <svg width="22" height="16" viewBox="0 0 16 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1.4 1.3H14.6M1.4 6.3H10M1.4 11.3H14.6" /></svg>
        </button>
        <NavLink to="/" onClick={close}><span className="bg-gradient bg-clip-text text-2xl font-extrabold text-transparent">Shariar<span className="text-gray-900">.</span></span></NavLink>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? "rounded-full bg-teal-50 px-4 py-2 font-semibold text-teal-700 ring-1 ring-teal-100" : "rounded-full px-4 py-2 font-medium text-gray-900 transition hover:bg-gray-50 hover:text-teal-700"}>{label}</NavLink>
          ))}
          <a href={github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="ml-3 text-lg text-gray-900 transition hover:text-teal-700"><FontAwesomeIcon icon={faGithub} /></a>
          <a href={facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="ml-4 text-lg text-gray-900 transition hover:text-teal-700"><FontAwesomeIcon icon={faFacebook} /></a>
        </nav>
        <a href={github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-50 text-lg text-gray-900 ring-1 ring-gray-100 md:hidden"><FontAwesomeIcon icon={faGithub} /></a>
      </div>
      <div className={`fixed inset-0 z-[60] md:hidden ${isOpen ? "" : "pointer-events-none"}`}>
        <div onClick={close} className={`absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute left-0 top-0 flex h-full w-72 max-w-[82vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
            <span className="bg-gradient bg-clip-text text-2xl font-extrabold text-transparent">Shariar<span className="text-gray-900">.</span></span>
            <button onClick={close} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-xl font-bold text-gray-900 ring-1 ring-gray-100 active:scale-95">×</button>
          </div>
          <nav className="flex flex-col gap-1 px-4 py-5">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} onClick={close} className={({ isActive }) => isActive ? "rounded-2xl bg-teal-700 px-5 py-3.5 font-semibold text-white shadow-lg shadow-teal-700/20" : "rounded-2xl px-5 py-3.5 font-medium text-gray-900 transition hover:bg-teal-50 hover:text-teal-700"}>{label}</NavLink>
            ))}
          </nav>
          <div className="mt-auto border-t border-gray-100 px-6 py-5">
            <p className="text-sm font-semibold text-gray-900">Full-Stack Developer</p>
            <p className="mt-1 text-sm text-gray-800">React · NestJS · Shopify App</p>
            <div className="mt-4 flex gap-3">
              <a href={github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-lg text-teal-800 ring-1 ring-teal-100"><FontAwesomeIcon icon={faGithub} /></a>
              <a href={facebook} target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-lg text-teal-800 ring-1 ring-teal-100"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href={linkdein} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-50 text-lg text-teal-800 ring-1 ring-teal-100"><FontAwesomeIcon icon={faLinkedin} /></a>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
export default Header;
