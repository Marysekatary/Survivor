"use client";
import Link from "next/link";
import { useState } from "react";

export default function NewsPage() {
  const [news, setNews] = useState([
    {
      id: 1,
      title: "TechNova raises record funding round",
      summary:
        "TechNova has secured €50M in funding to accelerate its growth in AI and robotics.",
      date: "2025-09-05",
      author: "Alice Dupont",
      url: "https://example.com/technova-funding",
      image: "https://example.com/img/technova.jpg",
    },
    {
      id: 2,
      title: "GreenSpark partners with the City of Paris",
      summary:
        "GreenSpark will deploy its sustainable energy solutions across several districts of Paris.",
      date: "2025-08-28",
      author: "Marc Bernard",
      url: "https://example.com/greenspark-paris",
      image: "https://example.com/img/greenspark.jpg",
    },
    {
      id: 3,
      title: "FoodieApp launches new loyalty feature",
      summary:
        "FoodieApp now offers a loyalty system for frequent users, rewarding engagement and partnerships.",
      date: "2025-08-20",
      author: "Claire Martin",
      url: "https://example.com/foodieapp-loyalty",
      image: "https://example.com/img/foodieapp.jpg",
    },
  ]);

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
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
            }}
          >
            News
          </h1>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article, idx) => (
              <div
                key={article.id}
                className={`relative rounded-2xl p-6 shadow-xl transform transition hover:scale-105 hover:shadow-2xl ${boxColors[idx]} text-white flex flex-col justify-between`}
              >
                <div>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-40 object-cover rounded-xl mb-4"
                  />
                  <h3 className="text-2xl font-bold mb-2">{article.title}</h3>
                  <p className="mb-4">{article.summary}</p>
                  <p className="text-sm mb-2">
                    <strong>Author:</strong> {article.author}
                  </p>
                  <p className="text-sm mb-2">
                    <strong>Date:</strong>{" "}
                    <span className="bg-white/30 px-2 py-1 rounded-full">
                      {article.date}
                    </span>
                  </p>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link
                    href={article.url}
                    target="_blank"
                    className="flex-1 text-center px-4 py-2 bg-white text-gray-800 rounded-full shadow hover:bg-gray-100 transition"
                  >
                    Read Article
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
