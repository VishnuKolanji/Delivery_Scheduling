import axios from "axios";

const API_URL = "http://localhost:8080/api/supplier";
export const getSuppliers = () => axios.get(`${API_URL}/${"list"}`);
export const addSupplier = (supplier) => axios.post(`${API_URL}/${"add-Supplier"}`, supplier);
export const updateSupplier = (id, supplier) => axios.put(`${API_URL}/${"update-Supplier"}/${id}`,supplier);
export const deleteSupplier = (id) => axios.delete(`${API_URL}/${"delete-Supplier"}/${id}`);