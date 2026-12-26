import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { personalDetails, socialMediaUrl } from "../Details";

function Home() {
  const { name, tagline, img } = personalDetails;
  const heroRef = useRef();
  const imgRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "Power3.easeOut" } });
    tl.from(heroRef.current.children, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
    }).from(
      imgRef.current,
      { y: 24, opacity: 0, duration: 0.7 },
      "-=0.4"
    );
  }, []);

  const skills = ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "Docker"];

  return (
    <main className="container mx-auto max-width section md:flex justify-between items-center gap-10 px-4">
      <div ref={heroRef} className="md:w-2/3">
        <p className="mb-4 inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-700">
          Full-Stack Developer · Dhaka, Bangladesh
        </p>
        <h1 className="mb-4 text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Hi, 👋 My Name is
        </h1>
        <h1 className="text-3xl bg-clip-text bg-gradient text-transparent md:text-5xl xl:text-6xl xl:leading-tight font-bold mb-6">
          {name}
        </h1>
        <h2 className="text-lg text-content md:text-2xl xl:leading-relaxed font-medium max-w-2xl">
          {tagline}
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="rounded-full bg-gradient px-6 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="rounded-full border-2 border-blue-500 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Contact Me
          </Link>
          <a
            href={socialMediaUrl.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-2 border-gray-300 px-6 py-3 font-semibold text-dark-heading transition hover:bg-gray-50"
          >
            GitHub
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-10 md:mt-0 flex justify-center">
        <div className="rounded-full bg-gradient p-1.5 shadow-xl">
          <img
            ref={imgRef}
            className="h-72 w-72 md:h-96 md:w-96 rounded-full object-cover object-top bg-white"
            src={img}
            alt={name}
          />
        </div>
      </div>
    </main>
  );
}

export default Home;
