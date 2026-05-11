import api from "./axios";

export const getParkingStatus = () => api.get("/parkings");
export const getAllParkings = () => api.get("/parkings");