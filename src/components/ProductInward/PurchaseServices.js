import axios from "axios";

const API_URL = "http://localhost:8080/api/purchase";

export const getPurchase = () => axios.get(`${API_URL}/${"list"}`);
export const addPurchase = (purchase) => axios.post(`${API_URL}/${"create-purchase"}`,purchase);
export const updatePurchase = (id, purchase) => axios.put(`${API_URL}/${"edit-purchase"}/${id}`,purchase);
export const deletePurchase = (id) => axios.delete(`${API_URL}/${"delete-purchase"}/${id}`);