import axios from 'axios';

const API_URL = 'http://localhost:8080/api/employees';

export const getEmployees = () => axios.get(`${API_URL}/${"list"}`);
export const addEmployee = (employee) => axios.post(`${API_URL}/${"add-Employee"}`, employee);
export const updateEmployee = (id, employee) => axios.put(`${API_URL}/${"update-Employee"}/${id}`, employee);
export const deleteEmployee = (id) => axios.delete(`${API_URL}/${"delete-Employee"}/${id}`);