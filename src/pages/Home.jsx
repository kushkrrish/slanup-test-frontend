import { useEffect, useState } from "react";
import { getAllEvents } from "../api/event";
import { getDistanceFromLatLonInKm } from "../utils/geo";
import { Link } from "react-router-dom";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState("");
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ Get user location first
        await new Promise((resolve) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setUserLocation({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
              });
              resolve();
            },
            (err) => {
              console.warn("Location unavailable:", err);
              resolve(); // still continue
            }
          );
        });

        // 2️⃣ Fetch events from backend
        const res = await getAllEvents();
        const eventsData = res.data;
        console.log("Fetched events:", eventsData);

        // 3️⃣ Load cached geocodes
        const cache = JSON.parse(localStorage.getItem("geoCache") || "{}");

        // 4️⃣ Geocode missing ones
        const updatedEvents = await Promise.all(
          eventsData.map(async (event) => {
            if (
              typeof event.location === "object" &&
              event.location.lat &&
              event.location.lon
            ) {
              return event; // already has coordinates
            }

            const locationKey = event.location?.trim()?.toLowerCase();
            if (!locationKey) return event;

            // check cache first
            if (cache[locationKey]) {
              event.location = cache[locationKey];
              return event;
            }

            try {
              console.log("Geocoding:", locationKey);
              const geoRes = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                  event.location
                )}&limit=1`
              );
              const geoData = await geoRes.json();

              if (geoData.length > 0) {
                const coords = {
                  lat: parseFloat(geoData[0].lat),
                  lon: parseFloat(geoData[0].lon),
                };
                event.location = coords;
                cache[locationKey] = coords;
              } else {
                console.warn("No geocode found for:", event.location);
              }
            } catch (geoErr) {
              console.warn("Geocoding failed for:", event.location, geoErr);
            }

            return event;
          })
        );

        // 5️⃣ Save cache
        localStorage.setItem("geoCache", JSON.stringify(cache));
        setEvents(updatedEvents);
      } catch (err) {
        console.error("Error loading events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 6️⃣ Compute distances only when both event & user location exist
  const filtered = events
    .filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))
    .map((e) => {
      if (
        userLocation &&
        e.location &&
        e.location.lat &&
        e.location.lon
      ) {
        e.distance = getDistanceFromLatLonInKm(
          userLocation.lat,
          userLocation.lon,
          e.location.lat,
          e.location.lon
        );
      }
      return e;
    });

  // 7️⃣ UI
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Loading events...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Discover Events</h1>
        <Link
          to="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Create Event
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search events..."
        className="w-full border border-gray-300 rounded-lg p-2 mb-4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((event) => (
          <Link
            to={`/event/${event._id}`}
            key={event._id}
            className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition"
          >
            <img
              src={event.image || "/default.jpg"}
              alt={event.title}
              className="w-full h-40 object-cover rounded-lg"
            />
            <h2 className="text-lg font-semibold mt-3">{event.title}</h2>
            <p className="text-sm text-gray-500">{event.venue}</p>
            {event.distance ? (
              <p className="text-sm text-indigo-600">
                {event.distance.toFixed(1)} km away
              </p>
            ) : (
              <p className="text-sm text-gray-400 italic">Calculating...</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
