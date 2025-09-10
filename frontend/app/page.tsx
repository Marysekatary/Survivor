'use client';

import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen font-sans"
      style={{
        background: 'linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)',
        backgroundAttachment: "fixed",
      }}
    >
      <section className="text-center py-20 text-gray-800">
        <h1 className="font-montserrat text-5xl md:text-6xl font-bold mb-4">
          Empowering Startups & Innovators
        </h1>
        <p className="font-opensans text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Connecting startups with investors, partners, and opportunities for accelerated growth.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/startups/register"
            className="bg-[#F6AEAE] text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-[#f48b8b] transition"
          >
            Register Your Startup
          </Link>
          <Link
            href="/opportunities"
            className="bg-[#F8CACF] text-purple-700 font-semibold px-6 py-3 rounded-full shadow hover:bg-[#f6bcbc] transition"
          >
            Explore Opportunities
          </Link>
        </div>
      </section>

      <section className="py-12 container mx-auto px-6 text-center">
        <h2 className="font-montserrat text-3xl font-bold mb-3">Who We Are</h2>
        <p className="font-opensans text-lg max-w-xl mx-auto text-gray-700">
          We connect innovative startups with investors, partners, and opportunities for accelerated growth.
        </p>
      </section>

      <section className="py-12 container mx-auto px-6 text-center">
        <h2 className="font-montserrat text-3xl font-bold mb-6">Latest News</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Greentech Solutions", desc: "Secures Series A funding", color: "#F6AEAE" },
            { title: "HealthWave Innovations", desc: "Enters strategic partnership", color: "#F8CACF" },
            { title: "NextWave", desc: "Set to acquire TechSavvy", color: "#F49C9C" },
          ].map((news, i) => (
            <div
              key={i}
              className="rounded-xl shadow p-6 hover:shadow-lg transition text-white"
              style={{ backgroundColor: news.color }}
            >
              <h3 className="font-montserrat text-xl font-semibold mb-2">
                {news.title}
              </h3>
              <p className="font-opensans">{news.desc}</p>
              <Link href="/news" className="underline text-sm hover:text-gray-200">
                Read more
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 container mx-auto px-6 text-center">
        <h2 className="font-montserrat text-3xl font-bold mb-6">Upcoming Events</h2>
        <div className="flex justify-center gap-6">
          <div className="bg-[#F6AEAE] rounded-xl px-6 py-4 shadow text-white font-bold text-xl">
            Dec 15
          </div>
          <div className="bg-[#F8CACF] rounded-xl px-6 py-4 shadow text-purple-700 font-bold text-xl">
            Jan 08
          </div>
        </div>
        <Link
          href="/events"
          className="mt-6 inline-block bg-purple-400 text-white px-5 py-2 rounded-full hover:bg-purple-600 transition"
        >
          Explore All Events
        </Link>
      </section>

      <section className="py-12 container mx-auto px-6 text-center">
        <h2 className="font-montserrat text-3xl font-bold mb-4">Join the Community Now</h2>
        <div className="flex justify-center gap-4">
          <Link
            href="/startups/register"
            className="bg-[#F6AEAE] text-white font-semibold px-5 py-2 rounded-full hover:bg-[#f48b8b] transition"
          >
            List My Startup
          </Link>
          <Link
            href="/startups"
            className="bg-[#F8CACF] text-purple-700 font-semibold px-5 py-2 rounded-full hover:bg-[#f6bcbc] transition"
          >
            Discover Startups
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-base font-opensans">
          <div><span className="font-bold text-purple-800">+128</span><br/>Startups</div>
          <div><span className="font-bold text-purple-800">+50</span><br/>Investors</div>
          <div><span className="font-bold text-purple-800">+10</span><br/>Events</div>
          <div><span className="font-bold text-purple-800">Partners</span><br/>BridgePoint, EuroFund…</div>
        </div>
      </section>
    </div>
  );
}