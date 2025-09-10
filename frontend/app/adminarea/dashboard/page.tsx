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

type AdminStats = {
  startups_count: number;
  users_count: number;
  news_count: number;
  events_count: number;
};

export default function GlobalDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);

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

        const res = await fetch(`${BACKEND_URL}/api/admin/stats`, { headers });
        if (!res.ok) {
          const msg = await res.text();
          alert(`Failed to load admin stats (${res.status}): ${msg}`);
          return;
        }
        const data = await res.json();
        setStats(data);
      } catch {
        alert("Backend unreachable. Please try again later.");
      }
    })();
  }, [BACKEND_URL]);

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            <span>Overview of startups, users, news and events</span>
          </p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="Startups">
            <p className="text-3xl font-bold">{stats ? stats.startups_count : "…"}</p>
          </Card>
          <Card title="Users">
            <p className="text-3xl font-bold">{stats ? stats.users_count : "…"}</p>
          </Card>
          <Card title="News">
            <p className="text-3xl font-bold">{stats ? stats.news_count : "…"}</p>
          </Card>
          <Card title="Events">
            <p className="text-3xl font-bold">{stats ? stats.events_count : "…"}</p>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}
