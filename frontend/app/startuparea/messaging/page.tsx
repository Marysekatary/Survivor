"use client";

import Footer from "@/app/footer/page";

export default function MessagingPage() {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Instant Messaging</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
            Chat with investors, mentorsand other startups.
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
              My profil
            </a>
            <a 
              href="/startuparea/opportunities" 
              className="inline-block bg-pink-200 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-pink-600 transition"
            >
              Opportunities
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}