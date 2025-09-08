'use client';

import Link from "next/link";
import { useState } from "react";

export default function ProjectsPage() {
  const [view, setView] = useState("startups"); // "startups" ou "projects"

  const [startups] = useState([
    {
      id: 1,
      name: "TechNova",
      description: "Innovative solutions in AI and robotics.",
      founders: ["Alice Smith", "Bob Johnson"],
      progress: "Series A funded",
      needs: ["Hiring devs", "Investors"],
      website: "https://technova.com",
      social: "https://twitter.com/technova",
    },
    {
      id: 2,
      name: "GreenSpark",
      description: "Sustainable energy projects for cities.",
      founders: ["Emma Lee"],
      progress: "Seed stage",
      needs: ["Marketing support"],
      website: "https://greenspark.com",
      social: "https://linkedin.com/company/greenspark",
    },
    {
      id: 3,
      name: "FoodieApp",
      description: "Connecting local restaurants to food lovers.",
      founders: ["Liam Wong", "Sara Patel"],
      progress: "Beta launched",
      needs: ["UI/UX designer", "Partnerships"],
      website: "https://foodieapp.com",
      social: "https://instagram.com/foodieapp",
    },
  ]);

  const [projects] = useState([
    {
      id: 1,
      name: "AI Research Platform",
      description: "A platform to accelerate AI experiments.",
      owners: ["TechNova"],
      status: "Ongoing",
      link: "https://technova.com/ai-project",
    },
    {
      id: 2,
      name: "Urban Solar Initiative",
      description: "Install solar panels on city buildings.",
      owners: ["GreenSpark"],
      status: "Planning",
      link: "https://greenspark.com/solar-project",
    },
  ]);

  // Palette fixe pour les cases
  const boxColors = ["bg-[#F49C9C]", "bg-[#F6AEAE]", "bg-[#F8CACF]"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header section */}
      <section
        className="text-center py-16 w-full"
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-wide text-gray-800">
            {view === "startups" ? "Startups Catalog" : "Projects Catalog"}
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-800">
            {view === "startups"
              ? "Browse our curated list of startups with vibrant profiles"
              : "Discover ongoing and completed projects from our startups"}
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => setView("startups")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                view === "startups"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-800 shadow hover:bg-gray-100"
              }`}
            >
              Startups
            </button>
            <button
              onClick={() => setView("projects")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                view === "projects"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-800 shadow hover:bg-gray-100"
              }`}
            >
              Projects
            </button>
          </div>
        </div>
      </section>

      {/* Section dynamique */}
      <section
        className="w-full flex-1 py-16"
        style={{
          minHeight: "calc(100vh - 128px)", // pour que ça aille jusqu'en bas
          background: view === "startups"
            ? "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)"
            : "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {view === "startups" &&
              startups.map((startup, idx) => (
                <div
                  key={startup.id}
                  className={`relative rounded-2xl p-6 shadow-xl transform transition hover:scale-105 hover:shadow-2xl ${boxColors[idx]} text-white flex flex-col justify-between`}
                >
                  <h3 className="text-2xl font-bold mb-2">{startup.name}</h3>
                  <p className="mb-4">{startup.description}</p>
                  <p className="text-sm mb-2">
                    <strong>Founders:</strong> {startup.founders.join(", ")}
                  </p>
                  <p className="text-sm mb-2">
                    <strong>Progress:</strong>{" "}
                    <span className="bg-white/30 px-2 py-1 rounded-full">{startup.progress}</span>
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {startup.needs.map((need, i) => (
                      <span
                        key={i}
                        className="bg-white/30 px-2 py-1 rounded-full text-xs"
                      >
                        {need}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Link
                      href={startup.website}
                      target="_blank"
                      className="flex-1 text-center px-4 py-2 bg-white text-gray-800 rounded-full shadow hover:bg-gray-100 transition"
                    >
                      Website
                    </Link>
                    <Link
                      href={startup.social}
                      target="_blank"
                      className="flex-1 text-center px-4 py-2 bg-white/50 text-gray-100 rounded-full shadow hover:bg-white/70 transition"
                    >
                      Social
                    </Link>
                  </div>
                </div>
              ))}

            {view === "projects" &&
              projects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`relative rounded-2xl p-6 shadow-xl transform transition hover:scale-105 hover:shadow-2xl ${boxColors[idx]} text-white flex flex-col justify-between`}
                >
                  <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                  <p className="mb-4">{project.description}</p>
                  <p className="text-sm mb-2">
                    <strong>Owners:</strong> {project.owners.join(", ")}
                  </p>
                  <p className="text-sm mb-2">
                    <strong>Status:</strong>{" "}
                    <span className="bg-white/30 px-2 py-1 rounded-full">{project.status}</span>
                  </p>
                  <Link
                    href={project.link}
                    target="_blank"
                    className="inline-block mt-4 text-center px-4 py-2 bg-white text-gray-800 rounded-full shadow hover:bg-gray-100 transition"
                  >
                    View Project
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
