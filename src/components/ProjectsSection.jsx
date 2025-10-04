import React from "react";
import techNotes from "../assets/techNotes.jpeg"

const projects = [
  {
    title: "Tech Notes",
    description:
      "End-to-end ticket management system with user authentication, authorisation, CRUD operations, made using MERN stack.",
    img: techNotes,
    link: "https://www.github.com/sakshamsahore2811/technotes"
  },
  {
    title: "Wordle Solver",
    description:
      "Built a solver for Wordle that boasts 100% accuracy and an average attempts of 3.65 on all 2300 candidate words.",
    img: "/images/wordle.png",
    link: "#"
  },
];

const ProjectsSection = () => {
  return (
    <section className="w-full text-xs my-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-sm font-medium flex items-center gap-2">
          <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
</svg>
</span> Projects
        </h2>
        <a
          href="https://github.com/sakshamsahore2811"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-500 hover:underline"
        >
          Github ↗
        </a>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 bg-white rounded-xl p-4"
          >
            {/* Image */}
            <img
              src={project.img}
              alt={project.title}
              className="w-14 h-14 rounded-lg object-cover"
            />
            {/* Text */}
            <div>
              <h3 className="font-semibold text-sm underline">{project.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{project.description}</p>
            </div>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
