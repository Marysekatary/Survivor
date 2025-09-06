"use client";

import { useEffect, useState } from "react";

type Opportunity = {
  id: number | string;
  title: string;
  summary: string;
  date: string;
};

const BASE = process.env.BACKEND_URL;
const ERROR_KEY = "opportunities_if_error";

function newsToFront(n: any): Opportunity {
  const desc = String(n?.description || "");
  const m = desc.match(/\[op_date:(\d{4}-\d{2}-\d{2})\]$/);

  return {
    id: n.id,
    title: n.title || "",
    summary: m ? desc.replace(/\s*\[op_date:\d{4}-\d{2}-\d{2}\]$/, "") : desc,
    date: m ? m[1] : "",
  };
}

function frontToNews(body: { title: string; summary: string; date: string }) {
  const description = body.date ? `${body.summary}\n[op_date:${body.date}]` : body.summary;
  return {
    title: body.title,
    description,
    category: "opportunity",
  };
}

function getAuthHeaders() {
    const t = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

    return t ? { Authorization: `Bearer ${t}` } : {};
}

export default function OpportunitiesPage() {
  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", summary: "", date: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const r = await fetch(`${BASE}/news`, { headers: { ...getAuthHeaders() } });
        if (!r.ok) throw new Error(String(r.status));
        const all = await r.json();
        const opps = (Array.isArray(all) ? all : [])
          .filter((n: any) => (n?.category || "").toLowerCase() === "opportunity")
          .map(newsToFront);
        const drafts = JSON.parse(localStorage.getItem(ERROR_KEY) || "[]");
        setItems([...opps, ...drafts]);
      } catch {
        const drafts = JSON.parse(localStorage.getItem(ERROR_KEY) || "[]");
        setItems(drafts);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanForm = {
      title: form.title.trim(),
      summary: form.summary.trim(),
      date: form.date || "",
    };
    let newOpportunity: Opportunity;
    try {
      const r = await fetch(`${BASE}/news`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify(frontToNews(cleanForm)),
      });
      if (!r.ok) throw new Error(await r.text());
      newOpportunity = newsToFront(await r.json());
    } catch (err) {
      newOpportunity = { id: `draft-${Date.now()}`, ...cleanForm };
      const drafts = JSON.parse(localStorage.getItem(ERROR_KEY) || "[]");
      localStorage.setItem(ERROR_KEY, JSON.stringify([...drafts, newOpportunity]));
      console.warn("POST /news indisponible, enregistré en local", err);
    }

    setItems((prev) => [...prev, newOpportunity]);
    setForm({ title: "", summary: "", date: "" });
    setShowForm(false);
  }

  async function handleDelete(op: Opportunity) {
    if (String(op.id).startsWith("draft-")) {
      const updatedDrafts = JSON.parse(localStorage.getItem(ERROR_KEY) || "[]").filter(
        (d: Opportunity) => d.id !== op.id
      );
      localStorage.setItem(ERROR_KEY, JSON.stringify(updatedDrafts));
    } else {
      try {
        const r = await fetch(`${BASE}/news/${op.id}`, {
          method: "DELETE",
          headers: { ...getAuthHeaders() },
        });
        if (!r.ok) {
          const msg = await r.text();
          alert("Suppression impossible: " + msg);
          return;
        }
      } catch (e) {
        alert("Backend injoignable pour la suppression.");
        return;
      }
    }
    setItems((prev) => prev.filter((i) => i.id !== op.id));
  }

  const filtered = items.filter((o) => {
    const q = search.toLowerCase();
    return (o.title || "").toLowerCase().includes(q) || (o.summary || "").toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="text-center py-16 text-gray-800"
        style={{ background: "linear-gradient(to right, #c7d2fe, #E4BEF8, #F8CACF)" }}
      >
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Opportunities</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            Calls for projects, fundings, contests & contacts.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/startuparea/dashboard"
              className="inline-block bg-white text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
              Dashboard
            </a>
            <a
              href="/startuparea/profile"
              className="inline-block bg-purple-600 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-700 transition"
            >
              My profile
            </a>
            <a
              href="/startuparea/messaging"
              className="inline-block bg-pink-500 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-600 transition"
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
            placeholder="Rechercher une opportunité…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-purple-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-purple-700 transition sm:ml-3"
          >
            {showForm ? "Close" : "Add"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-8 bg-white rounded-xl shadow p-6 grid gap-4">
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
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 transition"> Cancel</button>
              <button type="submit" className="bg-purple-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-purple-700 transition"> Save </button>
            </div>
          </form>
        )}
        {(
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {filtered.map((op) => (
              <article key={op.id} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="font-semibold text-xl">{op.title}</h3>
                  <button onClick={() => handleDelete(op)} className="rounded-md p-2 hover:bg-gray-100 transition" title="Delete" aria-label="Delete">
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
        )}
      </section>
    </div>
  );
}
