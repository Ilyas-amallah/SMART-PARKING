import api from "./axios";

// 📥 GET جميع المدفوعات
export const getPayments = () => api.get("/payments");

// ➕ ADD payment
export const createPayment = (data) => api.post("/payments", data);

// 🔄 UPDATE payment
export const updatePayment = (id, data) =>
  api.patch(`/payments/${id}`, data);

// ❌ DELETE payment
export const deletePayment = (id) =>
  api.delete(`/payments/${id}`);