import api from "./axios";

// 📥 GET جميع parkings
export const getParkings = () => api.get("/parkings");

// 📊 حالة parking واحد
export const getParkingStatus = (id) =>
  api.get(`/parkings/${id}`);

// ➕ ADD parking
export const createParking = (data) =>
  api.post("/parkings", data);

// 🔄 UPDATE parking
export const updateParking = (id, data) =>
  api.patch(`/parkings/${id}`, data);

// ❌ DELETE parking
export const deleteParking = (id) =>
  api.delete(`/parkings/${id}`);