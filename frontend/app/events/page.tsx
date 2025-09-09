"use client";

import { useState, useEffect } from "react";
import { Calendar, dateFnsLocalizer, Event as CalendarEvent } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import "react-big-calendar/lib/css/react-big-calendar.css";

type Event = {
  id: number;
  name: string;
  date: string; // from backend
  location?: string;
  description?: string;
  event_type?: string;
  target_audience?: string;
};

const locales = {
  "en-US": require("date-fns/locale/en-US"),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

export default function EventsPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL as string;

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/events`);
        if (!res.ok) {
          throw new Error("Failed to load events");
        }
        const data: Event[] = await res.json();

        // transformer pour react-big-calendar
        const mapped = data.map((e) => ({
          id: e.id,
          title: e.name,
          start: new Date(e.date),
          end: new Date(e.date), // même jour
          allDay: true,
          resource: e,
        }));

        setEvents(mapped);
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
        background: "linear-gradient(to right, #EED5FB, #F8CACF, #EED5FB)",
      }}
    >
      <h1 className="text-4xl font-bold text-center mb-6">Event Calendar</h1>

      {loading ? (
        <p className="text-center">Loading events...</p>
      ) : (
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
        />
      )}
    </div>
  );
}
