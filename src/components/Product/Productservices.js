import axios from 'axios';

const API_URL = 'http://localhost:8080/api/product';
export const getProducts = () => axios.get(`${API_URL}/${"list"}`);
export const getProductById = (id) => axios.get(`${API_URL}/${"get"}/${id}`);
export const addProduct = (product) => axios.post(`${API_URL}/${"add"}`, product);
export const updateProduct = (id, product) => axios.put(`${API_URL}/${"update"}/${id}`, product);
export const deleteProduct = (id) => axios.delete(`${API_URL}/${"delete"}/${id}`);
