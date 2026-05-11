import api from "./axios";

// جميع البلايص
export const getAllPlaces = () => api.get("/parkingplaces");

// تعديل status
export const updatePlace = (id, data) =>
  api.patch(`/places/${id}`, data);

// إضافة بلاصة
export const createPlace = (data) =>
  api.post("/places", data);

// حذف
export const deletePlace = (id) =>
  api.delete(`/places/${id}`);