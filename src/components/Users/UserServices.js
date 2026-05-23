import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export const getUser = () => axios.get(`${API_URL}/${"list"}`);
export const AddUser = (user) => axios.post(`${API_URL}/${"signup-user"}`,user);
export const UpdateUser = (id, user) => axios.put(`${API_URL}/${"forgot-password"}/${id}`, user);