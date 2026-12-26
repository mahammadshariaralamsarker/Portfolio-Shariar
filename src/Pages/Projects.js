import React, { useMemo, useState } from "react";
import Project from "../Components/Project";
import { projectDetails } from "../Details";
const filters = ["All", "Full-Stack", "AI", "E-commerce"];
const categories = { "SupportOS": ["AI", "Full-Stack"], "ShebaCare": ["Full-Stack"], "Medi Mart": ["E-commerce", "Full-Stack"], "Bike Management": ["Full-Stack"], "E-Ticket": ["Full-Stack"], "Global Academia": ["Full-Stack"] };
function Projects() {
  const [filter, setFilter] = useState("Full-Stack");
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    let items = [...projectDetails];
    if (filter !== "All") items = items.filter((p) => (categories[p.title] || []).includes(filter));
    if (sort === "az") items.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") items.sort((a, b) => b.title.localeCompare(a.title));
    return items;
  }, [filter, sort]);
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-teal-200/40 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Projects</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">Things I have <span className="bg-clip-text bg-gradient text-transparent">built</span></h1>
        <p className="mt-3 text-content text-lg max-w-2xl">Real products with auth, roles, payments, dashboards and deployment — including SupportOS, the AI shop-support platform I am building now.</p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? "rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-md" : "rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-200 transition hover:ring-teal-300"}>{f}</button>
          ))}
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort projects" className="ml-auto rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-200">
            <option value="featured">Sort: Featured</option>
            <option value="az">Sort: A to Z</option>
            <option value="za">Sort: Z to A</option>
          </select>
        </div>
      </section>
      <section className="relative mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {list.map(({ id, title, image, description, techstack, previewLink, githubLink }) => (
          <Project key={id} id={id} title={title} image={image} description={description} techstack={techstack} previewLink={previewLink} githubLink={githubLink} />
        ))}
      </section>
      {list.length === 0 && <p className="mt-10 text-center font-semibold text-gray-900">No projects in this category yet.</p>}
    </main>
  );
}
export default Projects;
