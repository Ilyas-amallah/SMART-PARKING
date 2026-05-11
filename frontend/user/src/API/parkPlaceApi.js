import api from "./axios";

export const getAllPlaces = () => api.get("/parkingplaces");
export const getAvailablePlaces = () => api.get("/places/available");