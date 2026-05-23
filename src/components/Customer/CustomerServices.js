import axios from "axios";

// Use relative path so the dev server proxy can forward requests to backend
const API_URL = "http://localhost:8080/api/customers";

export const getCustomer = () => axios.get(`${API_URL}/${"list"}`);
export const addCustomer = (customer) => axios.post(`${API_URL}/${"add-Customer"}`, customer);
export const updateCustomer = (id, customer) => axios.put(`${API_URL}/${"update-Customer"}/${id}`, customer);
export const deleteCustomer = (id) => axios.delete(`${API_URL}/${"delete-Customer"}/${id}`);