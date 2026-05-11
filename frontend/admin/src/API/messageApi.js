import api from "./axios";

// 📥 GET جميع الرسائل
export const getMessages = () => api.get("/messages");

// ➕ ADD message
export const createMessage = (data) => api.post("/messages", data);

// 🔄 UPDATE message
export const updateMessage = (id, data) =>
  api.patch(`/messages/${id}`, data);

// ❌ DELETE message
export const deleteMessage = (id) =>
  api.delete(`/messages/${id}`);