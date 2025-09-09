'use client';

import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: 'linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)',
        backgroundAttachment: "fixed",
      }}
    >
      <section
        className="text-center py-16 text-gray-800"
        style={{ background: 'linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)' }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">JEB Incubator</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Uniting breakthrough ideas with global capital. We fast-track early-stage startups by providing funding, expertise, and an unparalleled international network.
        </p>
        <Link
          href="/about"
          className="bg-[#F6AEAE] inline-block  text-purple-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
        >
          Learn More
        </Link>
      </section>

      <section
        className="py-16 container mx-auto px-6"
        style={{
          background: 'linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)',
          backgroundAttachment: "fixed",
        }}
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#F49C9C] rounded-xl shadow p-6 hover:shadow-lg transition text-white">
            <h3 className="text-xl font-semibold mb-2">Project 1</h3>
            <p className="mb-4">Description for project 1</p>
            <Link href="/projects" className="underline font-medium hover:text-gray-100">
              Learn more
            </Link>
          </div>

          <div className="bg-[#F6AEAE] rounded-xl shadow p-6 hover:shadow-lg transition text-white">
            <h3 className="text-xl font-semibold mb-2">Project 2</h3>
            <p className="mb-4">Description for project 2</p>
            <Link href="/projects" className="underline font-medium hover:text-gray-100">
              Learn more
            </Link>
          </div>

          <div className="bg-[#F8CACF] rounded-xl shadow p-6 hover:shadow-lg transition text-white">
            <h3 className="text-xl font-semibold mb-2">Project 3</h3>
            <p className="mb-4">Description for project 3</p>
            <Link href="/projects" className="underline font-medium hover:text-gray-100">
              Learn more
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
