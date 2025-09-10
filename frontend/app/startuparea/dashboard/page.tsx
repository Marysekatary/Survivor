"use client";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Footer from "@/app/footer/page";

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-purple-300 rounded-xl shadow p-6 hover:shadow-lg transition">
      <h3 className="mb-2 font-semibold text-xl">{title}</h3>
      {children}
    </div>
  );
}

type Founder = { id: number; name: string };

type Startup = {
  id: number | string | null;
  name: string;
  legal_status: string;
  address: string;
  email: string;
  phone: string;
  created_at: string;
  description: string;
  website_url: string;
  social_media_url: string;
  project_status: string;
  needs: string;
  sector: string;
  maturity: string;
  founders: Founder[];
};

type Stats = {
  views_7d: number;
  news_contacts: number;
  last_update: string | null;
};

type Todo = { id: number; text: string; completed: boolean };

export default function DashboardPage() {
  const [startup, setStartup] = useState<Startup>({
    id: null,
    name: "",
    legal_status: "",
    address: "",
    email: "",
    phone: "",
    created_at: "",
    description: "",
    website_url: "",
    social_media_url: "",
    project_status: "",
    needs: "",
    sector: "",
    maturity: "",
    founders: [],
  });

  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const [keyStats] = useState({
    startups: 128,
    project_views: 5342,
    engagement: 27,
  });

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  function getToken() {
    return Cookies.get("token") || null;
  }

  useEffect(() => {
    (async () => {
      try {
        const token = getToken();
        if (!token) {
          alert("No auth token. Please log in.");
          return;
        }
        const headers = { Authorization: `Bearer ${token}` };

        const startupRes = await fetch(`${BACKEND_URL}/api/startups/me`, { headers });
        if (!startupRes.ok) {
          const msg = await startupRes.text();
          alert(`Failed to load startup profile (${startupRes.status}): ${msg}`);
          return;
        }
        const startupData = await startupRes.json();
        setStartup(startupData);
      } catch {
        alert("Backend unreachable. Please try again later.");
      }
    })();
  }, [BACKEND_URL]);

  function addTodo() {
    if (!newTodo.trim()) return;
    setTodos((t) => [...t, { id: Date.now(), text: newTodo.trim(), completed: false }]);
    setNewTodo("");
  }
  function toggleTodo(id: number) {
    setTodos((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  }
  function deleteTodo(id: number) {
    setTodos((t) => t.filter((x) => x.id !== id));
  }

  function getProjectStatusColor(status: string) {
    switch (status) {
      case "active":
        return "bg-purple-200 text-green-800";
      case "funding":
        return "bg-purple-300 text-blue-800";
      case "development":
        return "bg-pink-200 text-yellow-800";
      case "paused":
      default:
        return "bg-pink-300 text-gray-800";
    }
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(to right, #c7d2fe, #F8CACF, #E4BEF8)",
        backgroundAttachment: "fixed",
      }}
    >
      <section className="text-center py-16 text-gray-800" style={{ background: "transparent" }}>
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Startup Dashboard</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            <span>Profile Overview, Visibility Stats, ...</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/startuparea/profile"
              className="inline-block bg-purple-300 text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
              My profile
            </a>
            <a
              href="/startuparea/opportunities"
              className="inline-block bg-purple-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
            >
              Opportunities
            </a>
            <a
              href="/startuparea/messaging"
              className="inline-block bg-pink-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-600 transition"
            >
              Instant Messaging
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-6">
        <div className="mb-8 bg-purple-200 rounded-xl shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{startup.name || "Unnamed startup"}</h2>
              <p className="text-gray-600">{startup.sector || "No sector"}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getProjectStatusColor(startup.project_status)}`}>
              {startup.project_status || "—"}
            </span>
          </div>

          {startup.description && <p className="text-gray-700 mb-4">{startup.description}</p>}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Created at:</span>
              <span className="ml-2 font-medium">{startup.created_at || "—"}</span>
            </div>
            <div>
              <span className="text-gray-500">Legal Status:</span>
              <span className="ml-2 font-medium">{startup.legal_status || "—"}</span>
            </div>
            <div>
              <span className="text-gray-500">Maturity:</span>
              <span className="ml-2 font-medium">{startup.maturity || "—"}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <Card title="Key Statistics">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-white/70 p-4 text-center">
                  <div className="text-3xl font-extrabold text-gray-900">
                    {keyStats.startups.toLocaleString("en-US")}
                  </div>
                  <div className="text-sm text-gray-700">Startups</div>
                </div>
                <div className="rounded-lg bg-white/70 p-4 text-center">
                  <div className="text-3xl font-extrabold text-gray-900">
                    {keyStats.project_views.toLocaleString("en-US")}
                  </div>
                  <div className="text-sm text-gray-700">Project views (7d)</div>
                </div>
                <div className="rounded-lg bg-white/70 p-4 text-center">
                  <div className="text-3xl font-extrabold text-gray-900">
                    {keyStats.engagement.toLocaleString("en-US")}
                  </div>
                  <div className="text-sm text-gray-700">Engagement rate</div>
                </div>
              </div>
            </Card>
          </div>
          <Card title="To Do">
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  placeholder="New task…"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  onKeyDown={(e) => e.key === "Enter" && addTodo()}
                />
                <button
                  onClick={addTodo}
                  className="bg-purple-400 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  +
                </button>
              </div>

              <ul className="space-y-2 max-h-40 overflow-y-auto">
                {todos.map((todo) => (
                  <li key={todo.id} className="flex items-center gap-2 group">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="rounded focus:ring-purple-500"
                    />
                    <span
                      className={`flex-1 text-sm ${
                        todo.completed ? "line-through text-gray-500" : "text-gray-700"
                      }`}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              {todos.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">No tasks yet</p>
              )}
            </div>
          </Card>
          <Card title="Profile Overview">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Description</span>
                <span className={startup.description ? "text-green-600" : "text-gray-400"}></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Website</span>
                <span className={startup.website_url ? "text-green-600" : "text-gray-400"}></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Defined Needs</span>
                <span className={startup.needs ? "text-green-600" : "text-gray-400"}></span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Founders</span>
                <span className={startup.founders.length > 0 ? "text-green-600" : "text-gray-400"}></span>
              </div>
              <div className="pt-3 border-t">
                <a
                  href="/startuparea/profile"
                  className="block w-full text-center bg-purple-400 text-white py-2 rounded-lg hover:bg-purple-500 transition"
                >
                  Edit profile
                </a>
              </div>
            </div>
          </Card>
          <Card title="Contact & Legal">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-500">Email:</span>
                <p className="font-medium">{startup.email || "—"}</p>
              </div>
              <div>
                <span className="text-gray-500">Phone:</span>
                <p className="font-medium">{startup.phone || "—"}</p>
              </div>
              <div>
                <span className="text-gray-500">Address:</span>
                <p className="font-medium">{startup.address || "—"}</p>
              </div>
              <div>
                <span className="text-gray-500">Legal Status:</span>
                <p className="font-medium">{startup.legal_status || "—"}</p>
              </div>
            </div>
          </Card>
          <Card title="Project">
            <div className="space-y-3">
              <div>
                <span className="text-gray-500 text-sm">Sector:</span>
                <p className="font-medium">{startup.sector || "—"}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Needs:</span>
                <p className="font-medium text-sm">{startup.needs || "—"}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Founders:</span>
                <p className="font-medium text-sm">
                  {startup.founders.length > 0
                    ? startup.founders.map((f) => f.name).join(", ")
                    : "—"}
                </p>
              </div>
            </div>
          </Card>
          <Card title="Online Presence">
            <div className="space-y-3">
              {startup.website_url ? (
                <a
                  href={startup.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition text-sm"
                >
                  Website
                </a>
              ) : (
                <p className="text-gray-500 text-sm">No website</p>
              )}

              {startup.social_media_url ? (
                <a
                  href={startup.social_media_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-pink-50 text-pink-600 px-3 py-2 rounded-lg hover:bg-pink-100 transition text-sm"
                >
                  Social Media
                </a>
              ) : (
                <p className="text-gray-500 text-sm">No social media</p>
              )}
            </div>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}
