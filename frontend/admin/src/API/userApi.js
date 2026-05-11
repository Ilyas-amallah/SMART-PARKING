import api from "./axios";

// 📥 GET جميع المستخدمين
export const getUsers = () => api.get("/users");

// ➕ ADD user
export const createUser = (data) => api.post("/users", data);

// 🔄 UPDATE user
export const updateUser = (id, data) =>
  api.patch(`/users/${id}`, data);

// ❌ DELETE user
export const deleteUser = (id) =>
  api.delete(`/users/${id}`);