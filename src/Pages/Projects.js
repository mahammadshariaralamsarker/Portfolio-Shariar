import React from "react";
import Project from "../Components/Project";
import { projectDetails } from "../Details";

function Projects() {
  return (
    <main className="container mx-auto max-width px-4 pt-12 pb-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-pink-400/20 blur-3xl" />
      <section className="relative animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-widest text-purple-600">Projects</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold text-dark-heading">
          Things I have <span className="bg-clip-text bg-gradient text-transparent">built</span>
        </h1>
        <p className="mt-3 text-content text-lg max-w-2xl">
          Real products with auth, roles, payments, dashboards and deployment —
          including SupportOS, the AI shop-support platform I am building now.
        </p>
      </section>
      <section className="relative mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {React.Children.toArray(projectDetails.map(({ id, title, image, description, techstack, previewLink, githubLink }) => (
          <Project id={id} title={title} image={image} description={description} techstack={techstack} previewLink={previewLink} githubLink={githubLink} />
        )))}
      </section>
    </main>
  );
}
export default Projects;
