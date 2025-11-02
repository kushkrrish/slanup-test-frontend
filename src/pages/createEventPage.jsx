import { useState } from "react";
import { createEvent } from "../api/event";
import { useNavigate } from "react-router-dom";

export default function CreateEventPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    image: "",
    date: "",
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await createEvent(form);
    navigate(`/event/${res.data._id}`);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Event</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            type={key === "date" ? "datetime-local" : "text"}
            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
            className="border rounded-lg p-2"
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg py-2 mt-2 hover:bg-blue-700"
        >
          Create
        </button>
      </form>
    </div>
  );
}
