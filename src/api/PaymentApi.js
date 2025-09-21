import axios from "axios";

const API_URL = "http://localhost:8089/api/payments";

export const getAllPayments = () => axios.get(API_URL);
export const getPaymentById = (id) => axios.get(`${API_URL}/${id}`);
export const createPayment = (payment) => axios.post(API_URL, payment);
export const updatePayment = (id, payment) => axios.put(`${API_URL}/${id}`, payment);
export const deletePayment = (id) => axios.delete(`${API_URL}/${id}`);
export const getPaymentHistory = (id) => axios.get(`${API_URL}/${id}/history`);