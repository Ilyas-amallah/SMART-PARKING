import api from "./axios";

export const getProfile = () => api.get("/user");
export const updateProfile = (data) => api.put("/user", data);