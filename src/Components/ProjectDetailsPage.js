import React from "react";
import { useParams, Link } from "react-router-dom";
import { projectDetails } from "../Details";

function ProjectDetailsPage() {
  const { id } = useParams();
  const project = projectDetails.find((p) => p.id.toString() === id);
  if (!project) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-xl font-semibold text-red-500">Project not found</p>
      </div>
    );
  }
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24">
      <Link to="/projects" className="font-semibold text-teal-600 hover:underline">← All projects</Link>
      <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-dark-heading">{project.title}</h1>
      <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-teal-600">{project.techstack}</p>
      <img src={project.image} alt={project.title} className="mt-8 max-h-[28rem] w-full rounded-[2rem] object-cover shadow-xl ring-1 ring-gray-100" />
      <div className="mt-8 rounded-[2rem] bg-white p-7 md:p-9 shadow-sm ring-1 ring-gray-100">
        <h2 className="text-2xl font-extrabold text-gray-900">About this project</h2>
        <p className="mt-3 leading-relaxed text-gray-800">{project.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={project.previewLink} target="_blank" rel="noreferrer" className="rounded-full bg-gradient px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">Live Preview</a>
          <a href={project.githubLink} target="_blank" rel="noreferrer" className="rounded-full bg-gray-900 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5">View Code</a>
        </div>
      </div>
    </main>
  );
}
export default ProjectDetailsPage;
