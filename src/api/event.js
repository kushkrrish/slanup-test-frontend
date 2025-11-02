import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/v1/event",
});

// Get all events
export const getAllEvents = () => API.get("/");

// Get event by ID
export const getEventById = (id) => API.get(`/${id}`);

// Create new event
export const createEvent = (data) => API.post("/create", data);
