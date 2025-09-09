"use client";

import { useEffect, useState } from "react";
import Footer from "@/app/footer/page";

type Opportunity = {
  id: string;
  title: string;
  summary: string;
  date: string;
};

const BASE = process.env.BACKEND_URL as string;

function newsToFront(n: any): Opportunity {
  return {
    id: `news-${n.id}`,
    title: String(n?.title || ""),
    summary: String(n?.description || ""),
    date: n?.news_date ? String(n.news_date).slice(0, 10) : "",
  };
}

function eventToFront(e: any): Opportunity {
  return {
    id: `event-${e.id}`,
    title: String(e?.name || ""),
    summary: String(e?.description || ""),
    date: e?.date ? String(e.date).slice(0, 10) : "",
  };
}

function frontToNews(body: { title: string; summary: string; date: string }) {
  return {
    title: body.title,
    description: body.summary,
    news_date: body.date || null,
    category: "opportunity",
  };
}

function getAuthHeaders(): HeadersInit {
  const h: Record<string, string> = {};
  try {
    if (typeof window !== "undefined") {
      const t = localStorage.getItem("access_token");
      if (t) h.Authorization = `Bearer ${t}`;
    }
  } catch {
  }
  return h;
}

export default function OpportunitiesPage() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", summary: "", date: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const headers = getAuthHeaders();

        const newsRes = await fetch(`${BASE}/news`, { headers });
        const newsJson = newsRes.ok ? await newsRes.json() : [];

        const eventsRes = await fetch(`${BASE}/events`, { headers });
        const eventsJson = eventsRes.ok ? await eventsRes.json() : [];

        const newsOpps = (Array.isArray(newsJson) ? newsJson : [])
          .filter((n: any) => (n?.category || "").toLowerCase() === "opportunity")
          .map(newsToFront);

        const eventOpps = (Array.isArray(eventsJson) ? eventsJson : []).map(eventToFront);

        setItems([...newsOpps, ...eventOpps]);
      } catch {
        alert("Erreur de chargement des opportunités.");
        setItems([]);
      }
    })();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const clean = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      date: form.date || "",
    };
    try {
      const r = await fetch(`${BASE}/news`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify(frontToNews(clean)),
      });
      if (!r.ok) {
        const msg = await r.text();
        alert("Erreur d'enregistrement : " + msg);
        return;
      }
      const created = newsToFront(await r.json());
      setItems((prev) => [...prev, created]);
      setForm({ title: "", summary: "", date: "" });
      setShowForm(false);
    } catch {
      alert("Backend injoignable pour l'ajout.");
    }
  }

  async function handleDelete(op: Opportunity) {
    const [kind, Id] = String(op.id).split("-", 2);
    const url =
      kind === "news" ? `${BASE}/news/${Id}` :
      kind === "event" ? `${BASE}/events/${Id}` : "";

    if (!url)
      return;

    try {
      const r = await fetch(url, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      if (!r.ok) {
        const msg = await r.text();
        alert("Suppression impossible: " + msg);
        return;
      }
      setItems((prev) => prev.filter((i) => i.id !== op.id));
    } catch {
      alert("Backend injoignable pour la suppression.");
    }
  }

  const filtered = items.filter((o) => {
    const q = search.toLowerCase();
    return o.title.toLowerCase().includes(q) || o.summary.toLowerCase().includes(q);
  });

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Opportunities</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            Calls for projects, fundings, contests & contacts.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/startuparea/dashboard"
              className="inline-block bg-purple-300 text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
              Dashboard
            </a>
            <a
              href="/startuparea/profile"
              className="inline-block bg-purple-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
            >
              My profile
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

      <section className="container mx-auto px-6 py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            placeholder="Search for opportunity"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-black-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="!bg-purple-400 !text-white font-semibold px-6 py-2 rounded-lg hover:!bg-purple-500 transition sm:ml-3"
          >
            {showForm ? "Close" : "Add"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-8 bg-pink-200 rounded-xl shadow p-6 grid gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border px-4 py-2 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full border px-4 py-2 rounded-lg min-h-28"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full border px-4 py-2 rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="!bg-purple-400 !text-white font-medium py-2 px-4 rounded-lg hover:!bg-purple-500 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="!bg-purple-400 !text-white font-semibold py-2 px-6 rounded-lg hover:!bg-purple-500 transition"
              >
                Save
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filtered.map((op) => (
            <article key={op.id} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <div className="mb-2 flex items-start justify-between">
                <h3 className="font-semibold text-xl">{op.title}</h3>
                <button
                  onClick={() => handleDelete(op)}
                  className="rounded-md p-2 hover:bg-gray-100 transition"
                  title="Delete"
                  aria-label="Delete"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>

              <p className="text-gray-600 mb-3 whitespace-pre-wrap">{op.summary}</p>

              <div className="flex flex-wrap gap-3 text-sm mb-4">
                {op.date && (
                  <span className="inline-block rounded-md bg-gray-100 px-2 py-1 text-gray-700">
                    Date: {op.date}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
