'use client';

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const eventData = {
  conferences: [
    { id: 1, title: "Tech Conference 2025", description: "A major tech conference with top speakers." },
    { id: 2, title: "Startup Growth", description: "Conference on how to grow your startup." },
  ],
  pitch: [
    { id: 1, title: "Pitch Day #1", description: "Startups pitch in front of investors." },
    { id: 2, title: "Demo Night", description: "Pitch your MVP to the community." },
  ],
  workshops: [
    { id: 1, title: "React Workshop", description: "Hands-on session to learn React basics." },
    { id: 2, title: "Fundraising 101", description: "How to raise your first round." },
  ],
};

function EventCarousel({ title, events, color, cardColor }) {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? events.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === events.length - 1 ? 0 : prev + 1));
  };

  const current = events[index];

  return (
    <div
      className="relative rounded-xl p-6 shadow text-gray-800"
      style={{ background: color }}
    >
      {/* Titre */}
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">{title}</h2>

      {/* Flèche gauche */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-900"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Carte événement */}
      <div
        className="flex rounded-2xl p-6 shadow w-full"
        style={{ background: cardColor }}
      >
        {/* Image placeholder */}
        <div className="w-24 h-24 bg-white/50 flex items-center justify-center mr-6 rounded">
          <span className="text-gray-700 text-sm">IMG</span>
        </div>

        {/* Texte */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2">{current.title}</h3>
          <p className="mb-3 text-gray-800">{current.description}</p>
          <button className="px-4 py-2 text-sm bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Flèche droite */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-900"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}

export default function EventsPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
      }}
    >
      {/* Header */}
      <section className="text-center py-16 text-gray-800">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Event Calendar</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">intro calendar</p>
      </section>

      {/* Caroussels */}
      <section className="py-16 container mx-auto px-6 space-y-12">
        <EventCarousel
          title="Conferences"
          events={eventData.conferences}
          color="#F49C9C"
          cardColor="#F9B2B2"
        />
        <EventCarousel
          title="Pitch Sessions"
          events={eventData.pitch}
          color="#F6AEAE"
          cardColor="#F9C4C4"
        />
        <EventCarousel
          title="Workshops"
          events={eventData.workshops}
          color="#F8CACF"
          cardColor="#FADADF"
        />
      </section>
    </div>
  );
}
