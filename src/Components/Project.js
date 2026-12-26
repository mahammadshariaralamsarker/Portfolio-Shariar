import React from "react";
import { NavLink } from "react-router-dom";

function Project({ id, title, image, description, techstack }) {
  return (
    <article className="group animate-fade-up overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="overflow-hidden">
        <img className="h-52 w-full object-cover transition duration-500 group-hover:scale-110" src={image} alt={title} loading="lazy" />
      </div>
      <div className="p-6">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          {description.length > 180 ? `${description.slice(0, 180)}...` : description}
        </p>
        {techstack && <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-purple-600">{techstack}</p>}
        <NavLink to={`/project/${id}`} className="mt-5 block w-full rounded-full bg-gradient py-3 text-center font-semibold text-white shadow-md transition hover:opacity-90">
          View Project Details →
        </NavLink>
      </div>
    </article>
  );
}
export default Project;
