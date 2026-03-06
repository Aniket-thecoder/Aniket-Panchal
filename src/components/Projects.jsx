import React from "react";
import { FaGithub } from "react-icons/fa";

// Project Data
const projects = [
  {
    title: "Air BNB",
    description:
      "This project is a full stack project majorly focused on backend and tried to give responsive UI and listings. Built using modern web development technologies.",
    image: "/assets/airbnb.png",
    tech: ["ExpressJS", "NodeJS", "MongoDB", "TailwindCSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Spotify Clone",
    description:
      "This frontend Spotify clone focused on making a music player UI with responsive design. Built using modern web technologies.",
    image: "/assets/spotify.png",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "Food Share",
    description:
      "This is a full stack Food Share clone, centered on backend integration and recipe sharing with modern UI and responsive design.",
    image: "/assets/foodshare.png",
    tech: ["ExpressJS", "NodeJS", "MongoDB"],
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website to showcase skills, projects, and contact details. Built using React and TailwindCSS.",
    image: "/assets/portfolio.png",
    tech: ["React", "TailwindCSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "E-Commerce Store",
    description:
      "A full stack e-commerce store with cart, authentication, and payment integration features.",
    image: "/assets/ecommerce.png",
    tech: ["React", "NodeJS", "ExpressJS", "MongoDB"],
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section id="Projects" className="min-h-screen px-6 py-16 text-white">
      <h1 
  className="text-5xl text-center font-bold text-[#9370db]  mb-10" 
  style={{ fontFamily: "Baskerville Old Face" }}
>
  Projects🏆
</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#0d0d25] rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform"
          >
            <img
              src={project.image}
              alt={project.title}
              className="rounded-xl mb-5"
            />
            <h3 className="text-2xl font-semibold text-pink-400 mb-3">
              {project.title}
            </h3>
            <p className="text-gray-300 mb-4">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="bg-purple-700 px-3 py-1 rounded-full text-sm"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.github}
                className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700"
              >
                <FaGithub /> GitHub
              </a>
              <a
                href={project.demo}
                className="bg-pink-600 px-4 py-2 rounded-lg hover:bg-pink-500"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
      <br/>
      <br/>
      <hr className="border-t-2 border-pink-500 w-[90%] mx-auto my-6" />
    </section>
  );
};

export default Projects;
