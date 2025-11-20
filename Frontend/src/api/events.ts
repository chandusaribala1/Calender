import axios from "axios";

const API = "http://localhost:5000/api/events";

export const getEvents = () => axios.get(API);
export const createEvent = (data: any) => axios.post(API, data);
export const updateEvent = (id: string, data: any) =>
  axios.put(`${API}/${id}`, data);
export const deleteEvent = (id: string) =>
  axios.delete(`${API}/${id}`);
