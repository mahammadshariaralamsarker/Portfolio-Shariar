import React from "react";
import { techStackDetails } from "../Details";

const logo = (slug) => `https://cdn.simpleicons.org/${slug}`;

function Technologies() {
  const { html, css, js, react, redux, tailwind, bootstrap, nextjs, vscode, git, github, npm, postman, figma } = techStackDetails;

  const categories = [
    {
      title: "Frontend",
      desc: "Interfaces users love — fast, responsive, animated.",
      items: [
        [html, "HTML5"], [css, "CSS3"], [js, "JavaScript"], [logo("typescript"), "TypeScript"],
        [react, "React"], [nextjs, "Next.js"], [redux, "Redux"], [tailwind, "Tailwind CSS"], [bootstrap, "Bootstrap"],
      ],
    },
    {
      title: "Backend",
      desc: "APIs, auth, roles, payments and business logic.",
      items: [
        [logo("nodedotjs"), "Node.js"], [logo("express"), "Express"], [logo("nestjs"), "NestJS"],
        [logo("postgresql"), "PostgreSQL"], [logo("mongodb"), "MongoDB"], [logo("prisma"), "Prisma"],
        [logo("redis"), "Redis"], [logo("docker"), "Docker"],
      ],
    },
    {
      title: "CMS, Commerce, AI & Automation",
      desc: "Shops, content sites and AI-assisted products.",
      items: [
        [logo("wordpress"), "WordPress"], [logo("woocommerce"), "WooCommerce"],
        [logo("shopify"), "Shopify"], [logo("googlegemini"), "Gemini AI"],
        [logo("n8n"), "n8n"], [logo("anthropic"), "Claude AI"],
      ],
    },
    {
      title: "Tools",
      desc: "Daily workflow — code, version control, testing, design.",
      items: [
        [vscode, "VS Code"], [git, "Git"], [github, "GitHub"],
        [figma, "Figma"], [npm, "npm"], [postman, "Postman"],
      ],
    },
  ];

  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-0 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="pointer-events-none absolute top-96 -right-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-600">Technologies</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">
          My <span className="bg-clip-text bg-gradient text-transparent">Tech Stack</span>
        </h1>
        <p className="mt-3 text-content text-lg max-w-2xl">
          Frontend, backend, database, deployment — the full product, end to end.
        </p>
      </section>

      {categories.map((cat, ci) => (
        <section key={cat.title} className="relative mt-14 animate-fade-up" style={{ animationDelay: `${ci * 0.1}s` }}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-3xl font-extrabold text-dark-heading">{cat.title}</h2>
            <p className="text-sm text-gray-500">{cat.desc}</p>
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {cat.items.map(([src, name], i) => (
              <div
                key={name}
                className="group animate-fade-up rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:ring-teal-200"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <img
                  src={src}
                  title={name}
                  alt={`${name} logo`}
                  loading="lazy"
                  className="mx-auto h-16 w-16 object-contain transition duration-300 group-hover:scale-110"
                />
                <p className="mt-3 text-sm font-semibold text-gray-700">{name}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
export default Technologies;
