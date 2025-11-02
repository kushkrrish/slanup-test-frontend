import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEventById } from "../api/event";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await getEventById(id);
        const data = res.data;

        // ✅ Normalize date: check if it’s valid before converting
        if (data.date) {
          const parsed = new Date(data.date);
          if (!isNaN(parsed)) {
            data.date = parsed;
          } else {
            console.warn("Invalid date format received:", data.date);
            data.date = null;
          }
        }

        setEvent(data);
      } catch (err) {
        console.error("Error fetching event:", err);
        setError("Failed to load event details.");
      }
    }

    fetchEvent();
  }, [id]);

  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  if (!event) return <p className="text-center mt-10">Loading...</p>;

  // ✅ Format date to a readable string
  const formattedDate = event.date
    ? event.date.toLocaleString("en-IN", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Date not available";

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={event.image || "/default.jpg"}
        alt={event.title}
        className="rounded-lg w-full h-80 object-cover"
      />
      <h1 className="text-3xl font-bold mt-4">{event.title}</h1>
      <p className="text-gray-500">{event.location}</p>
      <p className="mt-4">{event.description}</p>
      <p className="mt-4 text-sm text-gray-400">Starts at: {formattedDate}</p>
    </div>
  );
}
