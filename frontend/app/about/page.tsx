"use client";

export default function AboutNews() {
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
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            About
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-800">
            Stay updated with the latest startup news and announcements.
          </p>
        </div>
      </section>
      <section
        className="w-full flex-1 py-8" 
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-4xl mx-auto px-8">
          <div
            className="rounded-3xl p-12 shadow-2xl bg-[#F6AEAE] text-white"
            style={{ minHeight: "auto" }}
          >
            <h2 className="text-5xl font-extrabold mb-6">About TechNova</h2>
            <p className="text-xl leading-relaxed max-w-3xl">
              TechNova is a pioneering startup dedicated to advancing the fields of
              artificial intelligence and robotics. Our mission is to revolutionize
              the way technology interacts with the world, providing innovative
              solutions that empower industries and improve lives.
            </p>
            <p className="mt-6 text-lg max-w-3xl">
              Founded by a passionate team of engineers and entrepreneurs, TechNova
              continually pushes the boundaries of innovation, backed by record
              funding and strong community support.
            </p>
          </div>
        </div>
      </section>
      <section
        className="w-full pt-6 pb-16 bg-white" 
        style={{
          background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
        }}
      >
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-4xl font-extrabold mb-6 text-gray-900 text-center">
            Contact Us
          </h2>

          <form className="bg-[#F6AEAE] rounded-3xl p-10 shadow-lg max-w-3xl mx-auto text-white">
            <div className="mb-6">
              <label htmlFor="name" className="block mb-2 font-semibold">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full rounded-md px-4 py-3 text-gray-900"
                placeholder="Your name"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block mb-2 font-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full rounded-md px-4 py-3 text-gray-900"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block mb-2 font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full rounded-md px-4 py-3 text-gray-900"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-white text-[#F6AEAE] font-bold py-3 rounded-full hover:bg-gray-100 transition"
            >
              Send Message
            </button>
          </form>
          <div className="mt-10 text-center text-gray-700">
            <p>Email: contact@technova.com</p>
            <p>Phone: +33 1 23 45 67 89</p>
            <p>Address: 123 Startup Lane, Paris, France</p>
          </div>
        </div>
      </section>
    </div>
  );
}
