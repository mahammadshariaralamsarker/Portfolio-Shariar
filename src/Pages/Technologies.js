import React from "react";
import { techStackDetails } from "../Details";

function Technologies() {
  const { html, css, js, react, redux, tailwind, bootstrap, nextjs, vscode, git, github, npm, postman, figma } = techStackDetails;
  const stack = [
    [html, "HTML5"], [css, "CSS3"], [js, "JavaScript"], [react, "React"],
    [redux, "Redux"], [nextjs, "Next.js"], [tailwind, "Tailwind CSS"], [bootstrap, "Bootstrap"],
  ];
  const tools = [
    [vscode, "VS Code"], [git, "Git"], [github, "GitHub"], [figma, "Figma"], [npm, "npm"], [postman, "Postman"],
  ];
  const backend = ["Node.js", "Express", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "Prisma", "Docker", "WordPress", "Shopify", "Gemini AI", "REST API"];

  const Card = ({ src, name, i }) => (
    <div className="animate-fade-up rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-2 hover:shadow-xl" style={{ animationDelay: `${i * 0.06}s` }}>
      <img src={src} title={name} alt={name} className="mx-auto h-16 w-16 object-contain" />
      <p className="mt-3 text-sm font-semibold text-slate-700">{name}</p>
    </div>
  );

  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-purple-600">Technologies</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">
          My <span className="bg-clip-text bg-gradient text-transparent">Tech Stack</span>
        </h1>
        <p className="mt-3 text-content text-lg">Frontend, backend, database, deployment — the full product, end to end.</p>
      </section>

      <section className="relative mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {stack.map(([src, name], i) => <Card key={name} src={src} name={name} i={i} />)}
      </section>

      <section className="relative mt-14 animate-fade-up delay-1">
        <h2 className="text-3xl font-extrabold text-dark-heading">Backend &amp; More</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {backend.map((t) => (
            <span key={t} className="rounded-full bg-slate-950 px-5 py-2.5 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-purple-700">{t}</span>
          ))}
        </div>
      </section>

      <section className="relative mt-14 animate-fade-up delay-2">
        <h2 className="text-3xl font-extrabold text-dark-heading">Tools</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5">
          {tools.map(([src, name], i) => <Card key={name} src={src} name={name} i={i} />)}
        </div>
      </section>
    </main>
  );
}
export default Technologies;
