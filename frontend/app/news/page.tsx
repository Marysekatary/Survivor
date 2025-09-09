"use client";
import { useState, useEffect } from "react";

type News = {
  id: number;
  title: string;
  description: string;
  news_date: string | null;
  location: string | null;
  category: string | null;
  startup_id: number | null;
};

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/news`);
        if (!res.ok) {
          throw new Error("Failed to load news");
        }
        const data = await res.json();
        setNews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, [BACKEND_URL]);

  const toggleExpand = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-800">
            Stay updated with the latest startup news and announcements.
          </p>
        </div>
      </section>

      <section
        className="w-full flex-1 py-16"
        style={{
          minHeight: "calc(100vh - 128px)",
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <p className="text-center text-gray-600">Loading news...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((article, idx) => {
                const isExpanded = expanded[article.id] || false;
                const shortText =
                  article.description.length > 200
                    ? article.description.slice(0, 200) + "..."
                    : article.description;

                return (
                  <div
                    key={article.id}
                    className={`relative rounded-2xl p-6 shadow-xl transform transition hover:scale-105 hover:shadow-2xl ${
                      boxColors[idx % boxColors.length]
                    } text-white flex flex-col justify-between`}
                  >
                    <div>
                      <h3 className="text-2xl font-bold mb-2">
                        {article.title}
                      </h3>
                      <p className="mb-4">
                        {isExpanded ? article.description : shortText}{" "}
                        {article.description.length > 200 && (
                          <span
                            onClick={() => toggleExpand(article.id)}
                            className="text-sm underline text-white hover:text-gray-200 transition bg-transparent border-none p-0 inline"
                          >
                            {isExpanded ? "Less" : "More"}
                          </span>
                        )}
                      </p>
                      <p className="text-sm mt-4">
                        <strong>Date:</strong>{" "}
                        <span className="bg-white/30 px-2 py-1 rounded-full">
                          {article.news_date || "—"}
                        </span>
                      </p>
                      {article.location && (
                        <p className="text-sm">
                          <strong>Location:</strong> {article.location}
                        </p>
                      )}
                      {article.category && (
                        <p className="text-sm">
                          <strong>Category:</strong> {article.category}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
