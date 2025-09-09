"use client";

import Footer from "@/app/footer/page";

export default function ProfilePage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">User Management</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            Roles & permissions settings.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="/adminarea/dashboard" 
              className="inline-block bg-purple-300 text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-200 transition"
            >
              Global Dashboard
            </a>
            <a 
              href="/adminarea/newsmanagement" 
              className="inline-block bg-purple-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-purple-200 transition"
            >
              News Manangement
            </a>
            <a 
              href="/adminarea/eventsmanagement" 
              className="inline-block bg-pink-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-100 transition"
            >
              Events Management
            </a>
            <a 
              href="/adminarea/projectmanagement" 
              className="inline-block bg-pink-300 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-200 transition"
            >
              Project Management
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}