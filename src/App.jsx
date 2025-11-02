import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EventPage from "./pages/EventPage";
import CreateEventPage from "./pages/createEventPage";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:id" element={<EventPage />} />
        <Route path="/create" element={<CreateEventPage />} />
      </Routes>
    </BrowserRouter>
  );
}
