"use client";

import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

type Founder = {
  id: number;
  name: string;
};

type Startup = {
  id: number;
  name: string | null;
  description: string | null;
  founders: Founder[];
  project_status: string | null;
  needs: string | null;
  website_url: string | null;
};

type Project = {
  id: number;
  name: string;
  description: string;
  status: string;
  link: string | null;
  startup_id: number;
};

export default function ProjectsPage() {
  const [view, setView] = useState<"startups" | "projects">("startups");
  const [startups, setStartups] = useState<Startup[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  const [startupForm, setStartupForm] = useState({
    name: "",
    description: "",
    website_url: "",
  });
  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    status: "",
    link: "",
  });

  const [searchTerm, setSearchTerm] = useState("");

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  useEffect(() => {
    async function fetchData() {
      try {
        const [resStartups, resProjects] = await Promise.all([
          fetch(`${BACKEND_URL}/api/startups/`),
          fetch(`${BACKEND_URL}/api/projects/`),
        ]);
        if (resStartups.ok) setStartups(await resStartups.json());
        if (resProjects.ok) setProjects(await resProjects.json());
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
  }, [BACKEND_URL]);

  async function deleteStartup(id: number) {
    const res = await fetch(`${BACKEND_URL}/api/startups/${id}`, {
      method: "DELETE",
    });
    if (res.ok) setStartups((prev) => prev.filter((s) => s.id !== id));
  }
  async function deleteProject(id: number) {
    const res = await fetch(`${BACKEND_URL}/api/projects/${id}`, {
      method: "DELETE",
    });
    if (res.ok) setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleSubmitStartup(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${BACKEND_URL}/api/startups/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(startupForm),
    });
    if (res.ok) {
      const newStartup = await res.json();
      setStartups((prev) => [...prev, newStartup]);
      setStartupForm({ name: "", description: "", website_url: "" });
    }
  }

  async function handleSubmitProject(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`${BACKEND_URL}/api/projects/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...projectForm, startup_id: 1 }),
    });
    if (res.ok) {
      const newProject = await res.json();
      setProjects((prev) => [...prev, newProject]);
      setProjectForm({ name: "", description: "", status: "", link: "" });
    }
  }

  function exportCSV() {
    const data = view === "startups" ? startups : projects;
    if (data.length === 0) return;
    const rows = data.map((item: any) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      ...(view === "startups"
        ? { founders: item.founders.map((f: any) => f.name).join(", ") }
        : { status: item.status }),
    }));
    const csv = [
      Object.keys(rows[0] || {}).join(","),
      ...rows.map((row) => Object.values(row).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${view}.csv`;
    link.click();
  }

  async function exportPDF() {
    const input = document.getElementById("export-section");
    if (!input) return;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${view}.pdf`);
  }

  const filteredStartups = startups.filter(
    (s) =>
      s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.founders.some((f) =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.status && p.status.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const boxColors = ["bg-[#F49C9C]", "bg-[#F6AEAE]", "bg-[#F8CACF]"];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section
        className="text-center py-16"
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <h1 className="text-5xl font-extrabold mb-4 text-gray-800">
          {view === "startups" ? "Startups Catalog" : "Projects Catalog"}
        </h1>
        <div className="mt-6 flex justify-center gap-4">
          <span
            onClick={() => setView("startups")}
            className={`cursor-pointer px-6 py-2 rounded-full font-semibold ${
              view === "startups"
                ? "bg-[#F6AEAE] text-white"
                : "bg-transparent text-gray-800"
            }`}
          >
            Startups
          </span>
          <span
            onClick={() => setView("projects")}
            className={`cursor-pointer px-6 py-2 rounded-full font-semibold ${
              view === "projects"
                ? "bg-[#F6AEAE] text-white"
                : "bg-transparent text-gray-800"
            }`}
          >
            Projects
          </span>
        </div>
        <div className="mt-6 max-w-md mx-auto">
          <input
            type="text"
            placeholder={`Search ${view}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-transparent border shadow-lg focus:ring focus:ring-purple-300 placeholder-gray-600"
          />
        </div>
      </section>

      {/* List */}
      <section
        id="export-section"
        className="py-16"
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          {loading ? (
            <p className="text-center text-gray-600">Loading...</p>
          ) : view === "startups" ? (
            filteredStartups.length === 0 ? (
              <p className="text-center text-gray-600">No startups found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredStartups.map((s, idx) => (
                  <div
                    key={s.id}
                    className={`rounded-2xl p-6 shadow-xl ${
                      boxColors[idx % boxColors.length]
                    } text-white`}
                  >
                    <h3 className="text-2xl font-bold">{s.name}</h3>
                    <p>{s.description}</p>
                    <p className="text-sm mt-2">
                      <strong>Founders:</strong>{" "}
                      {s.founders.length > 0
                        ? s.founders.map((f) => f.name).join(", ")
                        : "—"}
                    </p>
                    <p className="text-sm mt-1">
                      <strong>Status:</strong>{" "}
                      <span className="bg-white/30 px-2 py-1 rounded-full">
                        {s.project_status || "Unknown"}
                      </span>
                    </p>
                    {s.website_url && (
                      <span className="text-sm block mt-2">🌐 Website</span>
                    )}
                    <span className="text-sm block">📱 Social</span>

                    {role === "admin" && (
                      <button
                        onClick={() => deleteStartup(s.id)}
                        className="mt-4 px-4 py-2 rounded-full text-sm text-white transition"
                        style={{
                          background:
                            "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )
          ) : filteredProjects.length === 0 ? (
            <p className="text-center text-gray-600">No projects found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((p, idx) => (
                <div
                  key={p.id}
                  className={`rounded-2xl p-6 shadow-xl ${
                    boxColors[idx % boxColors.length]
                  } text-white`}
                >
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p>{p.description}</p>
                  <p className="text-sm mt-2">
                    <strong>Status:</strong>{" "}
                    <span className="bg-white/30 px-2 py-1 rounded-full">
                      {p.status}
                    </span>
                  </p>
                  {p.link && <span className="text-sm block mt-2">🔗 Project Link</span>}

                  {role === "admin" && (
                    <button
                      onClick={() => deleteProject(p.id)}
                      className="mt-4 px-4 py-2 rounded-full text-sm text-white transition"
                      style={{
                        background:
                          "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
                      }}
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        className="py-16 text-center"
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="flex justify-center gap-4">
          <button
            onClick={exportCSV}
            className="px-6 py-2 text-white rounded-full font-semibold shadow-md transition"
            style={{
              background: "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
            }}
          >
            Export CSV
          </button>
          <button
            onClick={exportPDF}
            className="px-6 py-2 text-white rounded-full font-semibold shadow-md transition"
            style={{
              background: "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
            }}
          >
            Export PDF
          </button>
        </div>
      </section>

      <section
        className="py-16"
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          {view === "startups" ? (
            <form
              onSubmit={handleSubmitStartup}
              className="space-y-4 bg-[#F6AEAE]/80 backdrop-blur-md rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800">➕ Create Startup</h2>
              <input
                type="text"
                placeholder="Name"
                value={startupForm.name}
                onChange={(e) =>
                  setStartupForm({ ...startupForm, name: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <textarea
                placeholder="Description"
                value={startupForm.description}
                onChange={(e) =>
                  setStartupForm({ ...startupForm, description: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <input
                type="text"
                placeholder="Website URL"
                value={startupForm.website_url}
                onChange={(e) =>
                  setStartupForm({ ...startupForm, website_url: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-full text-white font-semibold transition"
                style={{
                  background:
                    "linear-gradient(to right,  #F8CACF, #F8CACF, #F8CACF)",
                }}
              >
                Create Startup
              </button>
            </form>
          ) : (
            <form
              onSubmit={handleSubmitProject}
              className="space-y-4 bg-[#F49C9C]/80 backdrop-blur-md rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-800">➕ Create Project</h2>
              <input
                type="text"
                placeholder="Name"
                value={projectForm.name}
                onChange={(e) =>
                  setProjectForm({ ...projectForm, name: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <textarea
                placeholder="Description"
                value={projectForm.description}
                onChange={(e) =>
                  setProjectForm({
                    ...projectForm,
                    description: e.target.value,
                  })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <input
                type="text"
                placeholder="Status"
                value={projectForm.status}
                onChange={(e) =>
                  setProjectForm({ ...projectForm, status: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <input
                type="text"
                placeholder="Link"
                value={projectForm.link}
                onChange={(e) =>
                  setProjectForm({ ...projectForm, link: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg border focus:ring"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-full text-white font-semibold transition"
                style={{
                  background:
                    "linear-gradient(to right, #F8CACF, #F8CACF, #F8CACF)",
                }}
              >
                Create Project
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}