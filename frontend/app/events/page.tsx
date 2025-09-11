"use client";

import { useState, useEffect } from "react";

type Event = {
  id: number;
  name: string;
  date: string;
  location?: string;
  description?: string;
  event_type?: string;
  target_audience?: string;
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/events`);
        if (!res.ok) throw new Error("Failed to load events");
        const data: Event[] = await res.json();
        setEvents(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [BACKEND_URL]);

  return (
    <div
      className="min-h-screen p-6"
      style={{
        background: "linear-gradient(to right, #F49C9C, #F6AEAE, #F8CACF)",
      }}
    >
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        Upcoming Events
      </h1>

      {loading ? (
        <p className="text-center text-gray-700">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-700">No events available.</p>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="relative rounded-xl shadow-xl p-6 bg-[#F8CACF]/90 border-l-8 border-[#F49C9C] text-gray-800"
            >
              <h2 className="text-2xl font-bold">{event.name}</h2>
              <p className="text-sm mt-1">
                📅 {new Date(event.date).toLocaleDateString("en-GB")}{" "}
                {event.location && <> | 📍 {event.location}</>}
              </p>
              {event.description && (
                <p className="mt-3 leading-relaxed">{event.description}</p>
              )}
              {event.event_type && (
                <span className="inline-block mt-3 px-3 py-1 text-sm rounded-full bg-[#F49C9C] text-white">
                  {event.event_type}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}