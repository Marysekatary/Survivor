"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Startup = {
  id: number;
  name: string | null;
  description: string | null;
  founders: { id: number; name: string }[];
  project_status: string | null;
  needs: string | null;
  website_url: string | null;
  social_media_url: string | null;
};

export default function ProjectsPage() {
  const [view, setView] = useState("startups");
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  useEffect(() => {
    async function fetchStartups() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/startups`);
        if (!res.ok) {
          throw new Error("Failed to load startups");
        }
        const data = await res.json();
        setStartups(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStartups();
  }, [BACKEND_URL]);

  const boxColors = ["bg-[#F49C9C]", "bg-[#F6AEAE]", "bg-[#F8CACF]"];

  return (
    <div className="min-h-screen bg-gray-50">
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
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                view === "startups" ? "text-white" : "text-gray-800"
              }`}
              style={{
                backgroundColor: view === "startups" ? "#F6AEAE" : "#F8CACF",
              }}
            >
              Startups
            </button>
            <button
              onClick={() => setView("projects")}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                view === "projects" ? "text-white" : "text-gray-800"
              }`}
              style={{
                backgroundColor: view === "projects" ? "#F6AEAE" : "#F8CACF",
              }}
            >
              Projects
            </button>
          </div>
        </div>
      </section>

      <section
        className="w-full flex-1 py-16"
        style={{
          minHeight: "calc(100vh - 128px)",
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
          background:
            view === "startups"
              ? "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)"
              : "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <p className="text-center text-gray-600">Loading startups...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {view === "startups" &&
                startups.map((startup, idx) => (
                  <div
                    key={startup.id}
                    className={`relative rounded-2xl p-6 shadow-xl transform transition hover:scale-105 hover:shadow-2xl ${
                      boxColors[idx % boxColors.length]
                    } text-white flex flex-col justify-between`}
                  >
                    <h3 className="text-2xl font-bold mb-2">
                      {startup.name || "Unnamed startup"}
                    </h3>
                    <p className="mb-4">
                      {startup.description || "No description"}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Founders:</strong>{" "}
                      {startup.founders.length > 0
                        ? startup.founders.map((f) => f.name).join(", ")
                        : "—"}
                    </p>
                    <p className="text-sm mb-2">
                      <strong>Status:</strong>{" "}
                      <span className="bg-white/30 px-2 py-1 rounded-full">
                        {startup.project_status || "Unknown"}
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {startup.needs
                        ?.split(",")
                        .map((need, i) => (
                          <span
                            key={i}
                            className="bg-white/30 px-2 py-1 rounded-full text-xs"
                          >
                            {need.trim()}
                          </span>
                        ))}
                    </div>

                    <div className="flex gap-2 mt-4">
                      {startup.website_url && (
                        <Link
                          href={startup.website_url}
                          target="_blank"
                          className="flex-1 text-center px-4 py-2 bg-white text-gray-800 rounded-full shadow hover:bg-gray-100 transition"
                        >
                          Website
                        </Link>
                      )}
                      {startup.social_media_url && (
                        <Link
                          href={startup.social_media_url}
                          target="_blank"
                          className="flex-1 text-center px-4 py-2 bg-white/50 text-gray-100 rounded-full shadow hover:bg-white/70 transition"
                        >
                          Social
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}
                  <div className="flex gap-2 mt-4">
                    <Link
                      href={startup.website}
                      target="_blank"
                      className="bg-[#F6AEAE]flex-1 text-center px-4 py-2  text-gray-800 rounded-full shadow hover:bg-gray-100 transition"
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
                    <span className="bg-white/30 px-2 py-1 rounded-full">
                      {project.status}
                    </span>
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
